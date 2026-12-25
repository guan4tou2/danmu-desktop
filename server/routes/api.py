import html
import json
import re
import uuid
import zlib

from flask import Blueprint, current_app, make_response, request, send_from_directory, session
from werkzeug.exceptions import HTTPException

from .. import state
from ..services import danmu_style, fingerprint_tracker
from ..services import history as history_service
from ..services import messaging, moderation_bans, poll_voter, stage
from ..services import themes as theme_svc
from ..services import viewer_images
from ..services.blacklist import contains_keyword, matched_keyword
from ..services.effects import load_all as load_all_effects
from ..services.effects import render_effects
from ..services.emoji import emoji_service
from ..services.filter_engine import filter_engine
from ..services.fonts import build_font_payload, list_available_fonts
from ..services.ip import get_client_ip as _extract_client_ip
from ..services.layout import get_all_modes, get_layout_config, get_layout_css
from ..services.plugin_manager import plugin_manager
from ..services.poll import poll_service
from ..services.security import (
    enforce_fire_rate_limits,
    enforce_invalid_token_limit,
    enforce_public_body_limit,
    fire_token_state,
    limit_public_body,
    precheck_fire_limits,
    rate_limit,
    require_csrf,
    verify_captcha,
    verify_font_token,
)
from ..services.settings import get_options
from ..services.sound import sound_service
from ..services.stickers import sticker_service
from ..services.validation import BlacklistCheckSchema, FireRequestSchema, validate_request
from ..services.webhook import webhook_service
from ..services.ws_state import get_ws_client_count
from ..utils import json_response as _json_response
from ..utils import sanitize_log_string

api_bp = Blueprint("api", __name__)


def _internal_plain_error_response():
    return make_response("An internal error has occurred.", 500)


def _internal_json_error_response():
    return _json_response({"error": "An internal error has occurred"}, 500)


def _log_and_internal_error(log_prefix, exc, as_json=False):
    current_app.logger.error("%s: %s", log_prefix, sanitize_log_string(str(exc)))
    if as_json:
        return _internal_json_error_response()
    return _internal_plain_error_response()


def _parse_and_validate(schema, invalid_json_as_plain=False):
    raw_data = request.get_json(silent=True)
    if raw_data is None:
        if invalid_json_as_plain:
            return None, make_response("Invalid JSON", 400)
        return None, _json_response({"error": "Invalid JSON"}, 400)

    validated_data, errors = validate_request(schema, raw_data)
    if errors:
        return None, _json_response(
            {"error": "Validation failed", "details": errors},
            400,
        )

    return validated_data, None


def _resolve_danmu_style(data):
    """將使用者傳入的樣式欄位與管理員設定合併，回傳完整樣式的 data dict。

    管理員設定格式：[enabled, min, max, default_value]
    - enabled=True  → 允許使用者自訂，優先使用使用者傳入值
    - enabled=False → 強制使用管理員預設值
    """
    # --- Sticker resolution (runs first, before all other processing) ---
    is_sticker = False
    if not data.get("isImage"):
        sticker_filename = sticker_service.resolve(data.get("text", ""))
        if sticker_filename:
            base = request.host_url.rstrip("/")
            data["text"] = f"{base}/static/stickers/{sticker_filename}"
            data["isImage"] = True
            is_sticker = True

    options = get_options()

    def _pick(user_val, setting):
        """選出最終值：使用者值（若允許且有提供）或管理員預設。"""
        allow_custom, default = setting[0], setting[3]
        return user_val if (user_val is not None and allow_custom) else default

    # font 欄位（web UI 送字串）→ 轉成 fontInfo dict 再走原有解析邏輯
    if data.get("font"):
        if not (data.get("fontInfo") and data["fontInfo"].get("name")):
            data["fontInfo"] = {"name": data["font"]}
    data.pop("font", None)

    # 2026-11-03（字型 P1）：觀眾提交的字型名稱必須通過伺服器端驗證——
    # 可用清單＋允許清單交叉核對（is_allowed_font）。以前任何字串都照單全收，
    # 既繞過管理員允許清單，也讓特定名字把引號帶進 overlay 的 @font-face 樣式表。
    # 2026-11-14：顏色與字型（含使用中主題的覆寫）統一由 danmu_style.resolve 解析，
    # 所有送上大螢幕的路徑共用同一份優先序。
    # `FireRequestSchema.fontInfo` has `load_default=None`, so the key can be
    # present-but-None (dict.get's fallback doesn't fire for present keys).
    font_info = data.get("fontInfo") or {}
    style = danmu_style.resolve(
        data.pop("color", None), font_info.get("name"), audience=True, options=options
    )
    data["fontInfo"] = build_font_payload(style.font)
    # color：設定存 "#FFFFFF"，overlay 期望不含 # 的大寫 hex
    data["color"] = danmu_style.overlay_color(style.color)

    data["opacity"] = _pick(data.pop("opacity", None), options.get("Opacity", [True, 20, 100, 100]))
    data["size"] = _pick(data.pop("size", None), options.get("FontSize", [True, 16, 64, 32]))
    data["speed"] = _pick(data.pop("speed", None), options.get("Speed", [True, 0.5, 3.0, 1.0]))

    # Apply active theme defaults for textStyles
    active_theme = theme_svc.get_active()
    theme_styles = active_theme.get("styles", {})

    # Apply theme textStyles as defaults
    text_styles = data.get("textStyles") or {}
    if theme_styles.get("textStroke") is not None:
        text_styles.setdefault("textStroke", theme_styles["textStroke"])
    if theme_styles.get("strokeWidth") is not None:
        text_styles.setdefault("strokeWidth", theme_styles["strokeWidth"])
    if theme_styles.get("strokeColor"):
        text_styles.setdefault("strokeColor", theme_styles["strokeColor"])
    if theme_styles.get("textShadow") is not None:
        text_styles.setdefault("textShadow", theme_styles["textShadow"])
    if theme_styles.get("shadowBlur") is not None:
        text_styles.setdefault("shadowBlur", theme_styles["shadowBlur"])
    if text_styles:
        data["textStyles"] = text_styles

    # Layout mode
    layout_setting = options.get("Layout", [True, "", "", "scroll"])
    layout_input = data.pop("layout", None)
    # 後台的「位置」允許清單（slot 1）：有填就只收清單內的；空＝全部允許。
    layout_allow = layout_setting[1] if isinstance(layout_setting[1], list) else []
    if layout_allow and layout_input not in layout_allow:
        layout_input = None
    layout_mode = (
        layout_input if (layout_input and layout_setting[0]) else (layout_setting[3] or "scroll")
    )
    data["layout"] = layout_mode
    layout_config = get_layout_config(layout_mode)
    data["layoutConfig"] = layout_config
    layout_css = get_layout_css(layout_mode)
    if layout_css:
        data["layoutCss"] = layout_css

    # Nickname：沒有後台開關（D26 決定不做），有填就帶上。
    nickname = data.pop("nickname", None)
    if nickname:
        data["nickname"] = nickname

    # effects：解析 .dme 特效，產生可注入 overlay 的 CSS（若 Effects 設定關閉則略過）
    effects_setting = options.get("Effects", [True, "", "", ""])
    effects_enabled = effects_setting[0] is not False
    effects_input = data.pop("effects", []) or []

    # Apply theme effects preset if user didn't select any effects
    theme_effects = active_theme.get("effects_preset", [])
    if theme_effects and not effects_input:
        effects_input = theme_effects

    if effects_input and effects_enabled:
        resolved = render_effects(effects_input)
        data["effectCss"] = (
            resolved  # {keyframes, animation, styleId, animationComposition} 或 None
        )
    else:
        data["effectCss"] = None

    # Emoji parsing
    text = data.get("text", "")
    if not data.get("isImage") and ":" in text:
        emoji_result = emoji_service.parse(text)
        if emoji_result.get("emojis"):
            data["emojis"] = emoji_result["emojis"]

    # Sound matching (skipped for sticker danmu — text is now a URL)
    if not is_sticker:
        sound_match = sound_service.match(text, effects_input if effects_input else None)
        if sound_match:
            data["sound"] = sound_match

    return data


def _record_history_if_enabled(
    data, fingerprint, client_ip, *, blocked_by=None, status=None, is_poll=False
):
    """Record one danmu into history.

    ``blocked_by`` 有值時代表這則**沒有上大螢幕**——擋它的規則名寫進紀錄。
    設計稿 10 · G2 的場次詳情要列出「被擋下 23」並在那幾列標出是哪條規則擋
    的；在這之前被擋的彈幕直接消失，主持人事後完全查不到自己擋掉了什麼。
    """
    if not blocked_by:
        # 控制台的「訊息」數：這一場收下了幾則。被規則或封鎖擋掉的不算。
        from ..services import session_service

        session_service.note_message()

    if not history_service.danmu_history:
        return

    history_payload = dict(data)
    history_payload["clientIp"] = client_ip
    history_payload["is_poll"] = is_poll
    history_payload["fingerprint"] = fingerprint
    if status:
        history_payload["status"] = data.get("_delivery_status") or status
    if blocked_by:
        history_payload["status"] = "blocked"
        history_payload["blockedBy"] = blocked_by
    history_service.danmu_history.add(history_payload)
    # A limiter callback or resume worker may forward between copying the
    # payload and adding the record. Reconcile after add; later callbacks
    # will find the record themselves.
    delivered = data.get("_delivery_status")
    if not blocked_by and delivered and delivered != history_payload.get("status"):
        history_service.danmu_history.update_status(data["message_id"], delivered)


# NOTE: /fire is a public endpoint (no session auth required) — CSRF protection
# is intentionally omitted. Abuse protection instead layered as: per-IP rate
# limit, per-fingerprint rate limit, global rate limit, and optional captcha.
# Clients with a valid `X-Fire-Token` header bypass the public ceiling and use
# the admin lane (also rate-limited, but more generously). Do NOT add
# @require_csrf or @rate_limit decorators — all checks run inline so the admin
# token can bypass them before limits are charged.
def _viewer_block_error(reason: str) -> str:
    """What /fire tells the viewer when a filter rule blocks the message.

    ``reason`` quotes the rule ("Regex match: '...'", or the viewer's own
    fingerprint), which told the viewer exactly what to rephrase around. Only
    a frequency rule's reason is passed on: it says to slow down and reveals
    no pattern. The rule itself stays in the history record for the host.
    """
    if reason.startswith("Rate limit exceeded:"):
        return reason
    return "Content contains blocked keywords"


@api_bp.route("/fire", methods=["POST"])
def fire():
    """發送彈幕"""
    if get_ws_client_count() <= 0:
        return _json_response(
            {"error": "No overlay connected. Please start the Electron overlay first."},
            503,
        )

    # Before the body is read: refuse IPs the admin denied or whose bucket is
    # already empty (peek only — the buckets are still charged further down,
    # at the same points as before), then bound the body size. The token
    # state comes from a header, so it is known without parsing anything.
    token_state = fire_token_state()
    precheck_fire_limits(token_state)
    enforce_public_body_limit()
    if stage.stopped() or stage.rehearsing:
        return _json_response({"status": "dropped", "reason": "stopped"}, 409)
    return stage.submit_once(_submit, token_state)


def _submit(token_state):
    generation = stage.generation
    try:
        data, error_response = _parse_and_validate(
            FireRequestSchema,
            invalid_json_as_plain=True,
        )
        if error_response:
            return error_response
        if not isinstance(data, dict):
            return _internal_plain_error_response()

        # 指紋**不 pop**：admin 的訊息流要靠它才畫得出「封鎖此人」。
        # 「不讓公開 overlay 看到指紋」收口在 ws_queue.enqueue_message，
        # 那是所有送往 overlay 的 payload 的唯一出口（見那邊的註解）。
        fingerprint = data.get("fingerprint")
        captcha_token = data.pop("captcha_token", None)
        text_content = data.get("text", "")
        # 觀眾頁的「觀眾」欄要寫得出名字（設計稿 15 · AU1）。暱稱本來就跟著
        # 彈幕送上大螢幕，這裡只是順手記給 fingerprint_tracker。
        nickname = str(data.get("nickname") or "").strip()
        client_ip = _extract_client_ip()
        user_agent = request.headers.get("User-Agent", "")

        from ..services import fire_sources

        admin_client = token_state == "valid"
        if token_state == "invalid":
            # A token was sent but is wrong, revoked or disabled. Refuse
            # instead of silently downgrading to the public lane, so revoking
            # really stops an extension and it can tell why. Throttled on its
            # own bucket: charging the viewers' per-IP / global buckets here
            # (before captcha) let junk tokens lock out a whole venue.
            enforce_invalid_token_limit()
            return _json_response({"error": "Invalid fire token"}, 401)

        # Integration (Slido / Discord / OBS / bookmarklet) is only believed
        # with a valid token and a known name: X-Fire-Source and the UA are
        # caller-controlled. It labels the admin feed / history (never the
        # overlay) and lights the Extensions catalog dots via fire_sources,
        # which also feeds the Fire Token page's IP list.
        explicit_source = request.headers.get("X-Fire-Source", "")
        integration = fire_sources.trusted_integration(
            fire_sources.detect(user_agent, explicit_source), admin_client
        )
        fire_sources.record(integration or "web", fingerprint, client_ip, user_agent)
        if integration:
            data["integration"] = integration

        # Captcha gate (public only; admin lane skips).
        if not admin_client:
            header_captcha = request.headers.get("X-Captcha-Token")
            if not verify_captcha(captcha_token or header_captcha):
                return _json_response({"error": "Captcha verification failed"}, 400)

        # Rate-limit chain. Aborts 429 internally; flask converts to response.
        enforce_fire_rate_limits(fingerprint, admin_client)

        with stage.lock:
            if generation != stage.generation or stage.stopped() or stage.rehearsing:
                return _json_response({"status": "dropped", "reason": "stopped"}, 409)
            return _dispatch(
                data, fingerprint, client_ip, nickname, text_content, integration, user_agent
            )
    except HTTPException:
        raise
    except Exception as exc:
        return _log_and_internal_error("Send Error", exc)


def _dispatch(data, fingerprint, client_ip, nickname, text_content, integration, user_agent):
    try:
        # Moderation bans — admin-issued, optionally time-bound. Checked before
        # the filter engine because a banned sender's message should never reach
        # the overlay regardless of content. moderation_bans keeps its own state
        # map, so this is a dict lookup rather than a scan.
        # 暱稱封鎖也要在這裡擋：後台可以建立 nick 封鎖，之前這裡只查裝置與 IP，
        # 存得進去卻擋不了人。
        ban_targets = (("fingerprint", fingerprint), ("ip", client_ip), ("nick", nickname))
        if any(t and moderation_bans.is_banned(k, t) for k, t in ban_targets):
            fingerprint_tracker.record(
                fingerprint, client_ip, user_agent, blocked=True, nickname=nickname
            )
            _record_history_if_enabled(data, fingerprint, client_ip, blocked_by="ban")
            return _json_response({"error": "You are currently banned"}, 403)

        # 投票不走內容過濾（2026-09-08 拍板）。
        #
        # 投票是用「把選項代號當成一則彈幕送出」實作的，所以在此之前，選項代號
        # 會跟一般訊息一樣被過濾引擎與黑名單掃過——場中實測踩到：一條
        # `keyword: a → block` 的規則讓「選項 A」完全投不出去，而觀眾只看到
        # 內部訊息「Keyword match: 'a'」。過濾規則存在的目的是擋內容，不是
        # 擋票；選項代號是主持人自己出的題，不是觀眾寫的字。
        #
        # **封鎖與限流仍然適用**（在這行之前）：被停權的人不該能投票，
        # 也不該能靠洗票刷排行。這裡只跳過「內容」那一段。
        #
        # 整合來源（Slido 等）的訊息不是觀眾在這裡投票：Slido 上有人問「A」
        # 不該變成一票，所以它們不進投票判定，內容過濾照常套用。
        is_poll_vote = (
            integration is None
            and poll_service.state == "active"
            and text_content.strip().upper() in poll_service.get_option_keys()
        )

        # 投票跳過內容過濾，但後台「永久封鎖」建立的指紋規則照樣擋票（2026-12-24 拍板）。
        # 回應跟同一個人的一般訊息被這條規則擋下時一樣（#264：不告訴觀眾是怎麼被擋的）。
        vote_block_rule = (
            filter_engine.fingerprint_block_rule(fingerprint) if is_poll_vote else None
        )
        if vote_block_rule:
            fingerprint_tracker.record(
                fingerprint, client_ip, user_agent, blocked=True, nickname=nickname
            )
            _record_history_if_enabled(data, fingerprint, client_ip, blocked_by=vote_block_rule)
            return _json_response({"error": _viewer_block_error("Fingerprint blocked")}, 400)

        # Filter engine check (replaces simple blacklist check)
        filter_result = filter_engine.check(text_content, fingerprint)
        if filter_result.action == "block" and not is_poll_vote:
            fingerprint_tracker.record(
                fingerprint, client_ip, user_agent, blocked=True, nickname=nickname
            )
            _record_history_if_enabled(
                data,
                fingerprint,
                client_ip,
                blocked_by=filter_result.rule_id or filter_result.reason or "filter",
            )
            return _json_response(
                {"error": _viewer_block_error(filter_result.reason)},
                400,
            )
        if filter_result.action == "replace" and not is_poll_vote:
            data["text"] = filter_result.text
            text_content = filter_result.text
        # 2026-05-18 design v4-r3: `review` action holds the message in
        # the moderation queue for human approve/reject. Respond 202 so
        # the viewer knows the message was accepted but isn't visible yet.
        if filter_result.action == "review" and not is_poll_vote:
            try:
                from ..services.mod_queue import mod_queue

                rule_name = (filter_result.reason or "review")[:60]
                receipt = uuid.uuid4().hex
                qid = mod_queue.enqueue(
                    text_content,
                    fingerprint=fingerprint or "",
                    nickname=str(data.get("nickname") or "")[:64],
                    rule_name=rule_name,
                    pattern=rule_name,
                    integration=integration or "",
                    meta={
                        "message_id": receipt,
                        "question": stage.questions_enabled
                        and request.headers.get("X-Question") == "1",
                    },
                )
                try:
                    mod_queue.start_reaper()
                except Exception:
                    current_app.logger.warning("Review cleanup could not start", exc_info=True)
                return _json_response(
                    {
                        "status": "queued_for_review",
                        "queue_id": qid,
                        **({"receipt": receipt} if request.headers.get("X-Submission-Id") else {}),
                    },
                    202,
                )
            except Exception:
                current_app.logger.exception("Review queue unavailable")
                return _json_response({"error": "Review queue unavailable"}, 503)

        # Fallback: also check legacy blacklist（同樣不套用在投票上）
        blocked_keyword = None if is_poll_vote else matched_keyword(text_content)
        if blocked_keyword:
            fingerprint_tracker.record(
                fingerprint, client_ip, user_agent, blocked=True, nickname=nickname
            )
            _record_history_if_enabled(data, fingerprint, client_ip, blocked_by=blocked_keyword)
            return _json_response({"error": "Content contains blocked keywords"}, 400)

        # 外部圖片政策（services/viewer_images.py）。判斷一律在這裡做：新版
        # 顯示端只認 isImage，舊版顯示端仍會用正則把圖片網址文字轉成圖片，
        # 所以不在允許範圍的圖片網址必須在這裡擋下，不能原樣轉送。貼圖是
        # 之後 _resolve_danmu_style 才由伺服器自己產生的，不經過這一段。
        image_verdict, _image_reason = viewer_images.classify(
            data.get("text", ""), bool(data.get("isImage"))
        )
        if image_verdict == viewer_images.INVALID:
            return _json_response({"error": "Invalid image url"}, 400)
        if image_verdict == viewer_images.BLOCKED:
            return _json_response(
                {"error": "This image link isn't allowed", "reason": "image_not_allowed"},
                400,
            )
        data["isImage"] = image_verdict == viewer_images.IMAGE

        # Plugin system: on_fire hook
        plugin_ctx = dict(data)
        plugin_ctx["fingerprint"] = fingerprint
        plugin_result = plugin_manager.emit("on_fire", plugin_ctx)
        if plugin_result is None:
            # Plugin blocked the message (StopPropagation)
            return _json_response({"status": "OK", "blocked_by_plugin": True}, 200)
        # Merge plugin modifications back
        if isinstance(plugin_result, dict):
            fingerprint = plugin_result.pop("fingerprint", fingerprint)
            data.update(plugin_result)
            text_content = data.get("text", text_content)

        poll_vote_meta = None
        new_voter_token = None

        # Check if text is a poll vote (viewers only — see is_poll_vote above)
        if integration is None and poll_service.state == "active":
            text_upper = text_content.strip().upper()
            option_keys = poll_service.get_option_keys()
            if text_upper in option_keys:
                # 去重認伺服器發的 cookie，不認觀眾端自報的指紋（審查 B4）。
                voter_id, new_voter_token = poll_voter.voter_identity()
                accepted = poll_service.vote(
                    text_upper,
                    voter_id,
                    ip=client_ip,
                    ip_cap=poll_voter.votes_per_ip_cap(),
                )
                question_text = ""
                try:
                    question_text = poll_service.get_status().get("question", "")
                except Exception:
                    question_text = ""
                poll_vote_meta = {
                    "accepted": bool(accepted),
                    "key": text_upper,
                    "question": question_text,
                }

        data = _resolve_danmu_style(data)

        # 2026-09-08：用**打字**投票的那些人，票還是會以彈幕的樣子飛過大螢幕
        # ——幾百人同時投就是一整片單字母，真正的留言全被蓋掉。
        # 不藏起來（看得到大家在投票本身就是氣氛的一部分），改成調暗。
        # 一次按下即投票走 `POST /poll/vote`，那條路根本不產生彈幕。
        if poll_vote_meta is not None:
            try:
                from ..services import display_layer

                dl = display_layer.get_state()
                if dl.get("dim_poll_votes"):
                    dim = int(dl.get("poll_vote_opacity", 25))
                    current = data.get("opacity")
                    # 取較小值：主持人把全站透明度調更低時，不要反而被我們調亮。
                    data["opacity"] = min(int(current), dim) if current is not None else dim
            except Exception:  # 調暗失敗不該擋住彈幕
                current_app.logger.warning("poll-vote dimming failed", exc_info=True)

        data["message_id"] = uuid.uuid4().hex
        if stage.questions_enabled and request.headers.get("X-Question") == "1":
            data["_question"] = True
        forward_result = messaging.forward_to_ws_server(data)
        status = forward_result.get("status")
        accepted = status in ("sent", "queued")

        if accepted:
            fingerprint_tracker.record(fingerprint, client_ip, user_agent, nickname=nickname)
            _record_history_if_enabled(
                data,
                fingerprint,
                client_ip,
                status="forwarded" if status == "sent" else "queued",
                is_poll=bool(poll_vote_meta and poll_vote_meta["accepted"]),
            )

            # Webhook: emit on_danmu event (fire-and-forget)
            try:
                webhook_service.emit(
                    "on_danmu",
                    {
                        "text": text_content,
                        "color": data.get("color", ""),
                        "nickname": data.get("nickname", ""),
                        # No viewer IP: this goes to an outside service, and
                        # the host's own records already keep it.
                    },
                )
            except Exception:
                pass  # webhook failure should never block danmu

            response_payload = dict(forward_result)
            if request.headers.get("X-Submission-Id"):
                response_payload["receipt"] = (
                    forward_result.get("merged_into") or data["message_id"]
                )
            if poll_vote_meta is not None:
                response_payload["poll_vote"] = poll_vote_meta
            return poll_voter.attach_cookie(_json_response(response_payload, 200), new_voter_token)
        if status == "rejected":
            return _json_response(forward_result, 429)
        if status == "dropped" and forward_result.get("reason") == "full":
            return _json_response(forward_result, 429)
        return _json_response(forward_result, 503)
    except HTTPException:
        # Rate-limit aborts (429) and similar must propagate verbatim.
        raise
    except Exception as exc:
        return _log_and_internal_error("Send Error", exc)


@api_bp.route("/user_fonts/<filename>")
def serve_user_font(filename):
    token = request.args.get("token")
    if not token or not verify_font_token(token, filename):
        return make_response("Forbidden", 403)
    return send_from_directory(state.USER_FONTS_DIR, filename)


def settings_version(options=None) -> str:
    """Short fingerprint of what GET /get_settings returns (now, or for ``options``)."""
    if options is None:
        options = get_options()
    body = json.dumps(options, sort_keys=True, ensure_ascii=False, default=str)
    return format(zlib.crc32(body.encode("utf-8")), "08x")


@api_bp.route("/get_settings", methods=["GET"])
def get_settings():
    # 版本跟內容出自同一份快照：觀眾頁記下這個版本，之後 /session/public-state
    # 的版本相同就不再抓。用 /session/public-state 那一刻的版本配這裡的內容，
    # 中間若剛好有人改設定，兩邊會對不上。
    options = get_options()
    response = _json_response(options, 200)
    response.headers["X-Settings-Version"] = settings_version(options)
    return response


@api_bp.route("/display-layer", methods=["GET"])
def public_display_layer():
    """顯示層排版設定 — 公開讀取（2026-08-19 設計稿 07 · R1）。

    需要公開是因為消費者是 overlay：OBS browser source 與 Electron 顯示視窗
    都沒有 admin session。內容是四個排版數字（行數／避免重疊／顯示範圍上緣
    與高度），不含任何識別資訊或憑證，和 /get_settings 同等級。
    寫入端仍是 /admin/display-layer（require_login + CSRF）。
    """
    from ..services import display_layer

    return _json_response(display_layer.get_state(), 200)


def _sanitize_poll_for_viewer(status):
    """Strip vote totals/percentages from poll status before sending to
    the public viewer endpoint.

    The polestar (2026-05-05) is that viewers must NOT see vote counts
    or percentages. The viewer DOM already drops these fields, but
    anyone reading the network response in DevTools could read them.
    This sanitizer removes them at the wire boundary so the privacy
    guarantee doesn't depend on client cooperation. Admin polling
    (which DOES need totals) goes through a separate authenticated
    `/admin/poll/state` route, not this one.
    """
    if not isinstance(status, dict):
        return status
    if status.get("state") in (None, "idle"):
        # Idle / no poll — nothing to leak. Return the bare state so
        # the viewer renderer can still distinguish "no poll" from
        # "fetch failed".
        return {"state": status.get("state") or "idle"}

    def _opts(opts):
        if not isinstance(opts, list):
            return []
        return [{"key": o.get("key"), "text": o.get("text")} for o in opts if isinstance(o, dict)]

    def _question(q):
        if not isinstance(q, dict):
            return {}
        return {
            "id": q.get("id"),
            "text": q.get("text"),
            "image_url": q.get("image_url"),
            "time_limit_seconds": q.get("time_limit_seconds"),
            "order": q.get("order", 0),
            "options": _opts(q.get("options")),
        }

    questions = status.get("questions") or []
    return {
        "state": status.get("state"),
        "active": status.get("active"),
        "current_index": status.get("current_index"),
        "started_at": status.get("started_at"),
        "question_started_at": status.get("question_started_at"),
        "ended_at": status.get("ended_at"),
        "voting_closed": bool(status.get("voting_closed")),
        "question_count": status.get("question_count"),
        "questions": [_question(q) for q in questions],
        # Legacy single-question compat fields the normalizer still reads.
        "question": status.get("question"),
        "options": _opts(status.get("options")),
    }


@api_bp.route("/poll/public-status", methods=["GET"])
def poll_public_status():
    """Public viewer polling endpoint replacing the legacy `poll_update`
    WS push (Phase 2 of WS removal).

    Returns a viewer-safe shape: question text + option key/text only,
    no vote counts, percentages, total_votes, or duplicate_attempts.
    Admin polling that needs the full counts must go through the
    authenticated admin route.
    """
    return _json_response(_sanitize_poll_for_viewer(poll_service.get_status()), 200)


@api_bp.route("/poll/vote", methods=["POST"])
@rate_limit("fire", "FIRE_RATE_LIMIT", "FIRE_RATE_WINDOW")
@limit_public_body
def poll_vote():
    """一次按下即投票 —— 觀眾點選項就送出，不再要求他再按一次「發送」。

    2026-09-08 新增。在這之前投票是「把選項代號當彈幕送出」實作的，帶來三個
    問題：(1) 觀眾要點兩次（點選項只是把字母填進輸入框、切回彈幕分頁）；
    (2) 幾百人同時投時大螢幕被一整片 A / B / C / D 洗版；(3) 那些字母會走
    完整的彈幕管線，於是過濾規則、限流、字數檢查都在管一件不是留言的事。

    這條路**完全不產生彈幕**。打字投票的舊路徑（`/fire` 的字母攔截）保留，
    習慣打字的人不受影響；那些票會被調暗（見 display_layer.dim_poll_votes）。

    **不回傳票數**——`viewer never sees counts or percentages` 是 v5 鎖定的
    產品決策（priority reset 2026-05-05），`/poll/public-status` 也是照這條
    過濾過的。這裡只回「收下了沒有」。
    """
    data = request.get_json(silent=True) or {}
    if not isinstance(data, dict):
        # A JSON array or string used to reach data.get() and return 500.
        return _json_response({"error": "Body must be a JSON object"}, 400)
    key = str(data.get("key") or "").strip().upper()
    if not key:
        return _json_response({"error": "key is required"}, 400)

    if stage.stopped() or stage.rehearsing or poll_service.state != "active":
        return _json_response({"error": "No active poll", "accepted": False}, 409)

    if key not in poll_service.get_option_keys():
        return _json_response({"error": "Unknown option", "accepted": False}, 400)

    if poll_service.time_is_up():
        return _json_response({"error": "Voting closed", "accepted": False, "closed": True}, 409)

    fingerprint = str(data.get("fingerprint") or "").strip()
    # 有期限的封鎖記在 moderation_bans，永久封鎖是指紋規則；兩種都擋票（2026-12-24 拍板）。
    if fingerprint and (
        moderation_bans.is_banned("fingerprint", fingerprint)
        or filter_engine.fingerprint_blocked(fingerprint)
    ):
        return _json_response({"error": "Fingerprint blocked", "accepted": False}, 403)

    # 去重認伺服器發的 cookie：觀眾端自報的指紋換一個字串就是新的投票者（審查 B4）。
    voter_id, new_token = poll_voter.voter_identity()
    accepted = poll_service.vote(
        key, voter_id, ip=_extract_client_ip(), ip_cap=poll_voter.votes_per_ip_cap()
    )
    # 上面檢查完到真的投下去之間剛好過了截止：照樣回「時間到」，不是「投過了」。
    if not accepted and poll_service.time_is_up():
        return _json_response({"error": "Voting closed", "accepted": False, "closed": True}, 409)
    # 重複投票回 200。key 只是本次請求的選項，前端只能在 accepted 時更新標記。
    return poll_voter.attach_cookie(
        _json_response({"accepted": bool(accepted), "key": key}, 200), new_token
    )


@api_bp.route("/session/public-state", methods=["GET"])
def session_public_state():
    """Public viewer polling endpoint replacing the legacy
    `session_ended` WS push (Phase 2 of WS removal).

    Returns the lightweight session state (status / name / started_at
    / viewer_end_behavior). Viewer polls this every ~5 s and triggers
    the configured close behavior when status transitions from live to idle.

    **`poll_active`（2026-09-08 新增）**：設計稿 05 · V6 要求投票分段控制
    「有投票時才浮出」，所以觀眾頁必須知道現在有沒有投票。但要是為此讓每支
    手機每 2 秒多打一次 `/poll/public-status`，等於把觀眾端的輪詢量從 2 支
    變 3 支——中型活動幾百支手機，那是白付的頻寬。這裡多回一個布林，觀眾頁
    只在它為真時才去抓完整的投票內容。
    """
    from ..services import session_service

    state = dict(session_service.get_state())
    state["poll_active"] = poll_service.state == "active"
    from ..services import broadcast

    state["display"] = broadcast.get_public_state()
    # 觀眾圖片設定：觀眾頁的預覽才知道哪些圖片網址送出後會被擋（計畫
    # §5.2(f)）。放這裡而不是 /get_settings：後者是設定備份的來源，多一個
    # 非選項的鍵會讓還原失敗。內容就是後台的三個欄位，試送一次也問得出來。
    from ..services import viewer_images

    img = viewer_images.get_state()
    state["viewer_images"] = {
        "enabled": bool(img.get("enabled")),
        "hosts": list(img.get("hosts") or []),
        "extensions": list(img.get("extensions") or []),
    }
    # 設定的版本：觀眾頁每 2 秒問一次這裡，版本變了才去抓 /get_settings。
    # 原本兩支都每 2 秒打，而設定一場活動才改幾次。
    state["settings_version"] = settings_version()
    return _json_response(state, 200)


@api_bp.route("/fonts", methods=["GET"])
def public_fonts():
    return _json_response(list_available_fonts(), 200)


@api_bp.route("/api/fonts", methods=["GET"])
def public_fonts_alias():
    """Backward compatibility for older clients requesting /api/fonts"""
    return public_fonts()


@api_bp.route("/themes", methods=["GET"])
def list_themes():
    """列出所有可用的主題"""
    themes_list = theme_svc.load_all()
    active = theme_svc.get_active_name()
    return _json_response({"themes": themes_list, "active": active})


@api_bp.route("/effects", methods=["GET"])
def list_effects():
    """列出所有可用的 .dme 特效（含參數定義）"""
    effects = load_all_effects()
    return _json_response({"effects": effects})


@api_bp.route("/effects/reload", methods=["POST"])
@rate_limit("admin", "ADMIN_RATE_LIMIT", "ADMIN_RATE_WINDOW")
@require_csrf
def reload_effects():
    """強制重新掃描 effects/ 目錄（熱插拔手動觸發）"""
    if not session.get("logged_in"):
        return _json_response({"error": "Unauthorized"}, 401)
    effects = load_all_effects(force=True)
    return _json_response({"message": "Reloaded", "count": len(effects)})


@api_bp.route("/layouts", methods=["GET"])
def list_layouts():
    """列出所有可用的佈局模式"""
    return _json_response({"layouts": get_all_modes()})


@api_bp.route("/emojis", methods=["GET"])
def list_emojis():
    """列出所有可用的表情包"""
    return _json_response({"emojis": emoji_service.list_emojis()})


@api_bp.route("/overlay_status", methods=["GET"])
def overlay_status():
    """Return current Electron overlay connection count."""
    from ..services import broadcast

    return _json_response(broadcast.get_public_state())


@api_bp.route("/stickers", methods=["GET"])
@rate_limit("api", "API_RATE_LIMIT", "API_RATE_WINDOW")
def list_stickers():
    """列出所有可用的貼圖"""
    return _json_response({"stickers": sticker_service.list_stickers()})


@api_bp.route("/avatar/<letter>/<color>")
def generate_avatar(letter, color):
    """Generate a simple SVG avatar with a letter and background color."""
    letter = letter[:1].upper() if letter else "?"
    color = color[:6] if color else "7c3aed"
    # Validate inputs to prevent SVG injection
    if not re.match(r"^[A-Za-z0-9?]$", letter):
        letter = "?"
    if not re.match(r"^[0-9a-fA-F]{1,6}$", color):
        color = "7c3aed"
    safe_letter = html.escape(letter)
    svg = (
        f'<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48">'
        f'<rect width="48" height="48" rx="24" fill="#{color}"/>'
        f'<text x="24" y="32" text-anchor="middle" fill="white" '
        f'font-family="sans-serif" font-size="24" font-weight="bold">{safe_letter}</text>'
        f"</svg>"
    )
    resp = make_response(svg)
    resp.headers["Content-Type"] = "image/svg+xml"
    resp.headers["Cache-Control"] = "public, max-age=86400"
    resp.headers["Content-Security-Policy"] = "default-src 'none'"
    resp.headers["X-Content-Type-Options"] = "nosniff"
    return resp


@api_bp.route("/check_blacklist", methods=["POST"])
@rate_limit("api", "API_RATE_LIMIT", "API_RATE_WINDOW")
@limit_public_body
def check_blacklist():
    """檢查內容是否在黑名單中"""
    try:
        data, error_response = _parse_and_validate(BlacklistCheckSchema)
        if error_response:
            return error_response
        if not isinstance(data, dict):
            return _internal_json_error_response()

        text_content = data.get("text", "")

        if contains_keyword(text_content):
            return _json_response(
                {"blocked": True, "message": "Content contains blocked keywords"},
                200,
            )

        return _json_response(
            {"blocked": False, "message": "Content is allowed"},
            200,
        )
    except HTTPException:
        # 413 from the body cap must reach the client as-is, not as a 500.
        raise
    except Exception as exc:
        return _log_and_internal_error("Error checking blacklist", exc, as_json=True)


# The Slido extension's status heartbeat. Same credential as its /fire
# calls (X-Fire-Token), so only an extension the operator configured can
# write the status line shown on the Extensions page.
@api_bp.route("/integrations/slido/status", methods=["POST"])
@rate_limit("slido_status", "API_RATE_LIMIT", "API_RATE_WINDOW")
@limit_public_body
def slido_status_report():
    from ..services import slido_status

    token_state = fire_token_state()
    if token_state != "valid":
        if token_state == "invalid":
            # Lets the admin card say "token rejected" instead of falling
            # back to "waiting" — the extension can no longer report itself.
            slido_status.note_rejected()
        return _json_response({"error": "Fire token required"}, 401)
    try:
        report = slido_status.record(request.get_json(silent=True))
    except ValueError:
        return _json_response({"error": "Invalid status report"}, 400)
    return _json_response({"status": "OK", "state": report["state"]}, 200)


@api_bp.route("/fire/receipt/<message_id>")
@rate_limit("fire_receipt", "API_RATE_LIMIT", "API_RATE_WINDOW")
def fire_receipt(message_id):
    from ..services import delivery_tracking

    return _json_response(delivery_tracking.snapshot(message_id) or {"status": "unknown"})


@api_bp.route("/questions", methods=["GET", "POST"])
@rate_limit("questions", "API_RATE_LIMIT", "API_RATE_WINDOW")
@limit_public_body
def audience_questions():
    if request.method == "GET":
        return _json_response(
            {
                "questions": (
                    stage.board()
                    if stage.questions_enabled and not stage.stopped() and not stage.rehearsing
                    else []
                )
            }
        )
    payload = request.get_json(silent=True)
    if not isinstance(payload, dict) or not isinstance(payload.get("id"), str):
        return _json_response({"error": "Invalid question"}, 400)
    voter = str(payload.get("fingerprint") or _extract_client_ip() or "")[:128]
    if (
        moderation_bans.is_banned("fingerprint", voter)
        or moderation_bans.is_banned("ip", _extract_client_ip())
        or filter_engine.fingerprint_blocked(voter)
    ):
        return _json_response({"accepted": False}, 403)
    return _json_response({"accepted": stage.vote(payload["id"], voter)})
