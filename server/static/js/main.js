document.addEventListener("DOMContentLoaded", () => {
  // Viewer v2 background is a static dark navy gradient (see viewer-v2.css).
  // VANTA.NET animation was removed to match the handoff design — the viewer
  // page is a calm launcher, not a screensaver.

  // --- Element selectors ---
  const elements = {
    danmuText: document.getElementById("danmuText"),
    charCount: document.getElementById("charCount"),
    previewText: document.getElementById("previewText"),
    btnSend: document.getElementById("btnSend"),
    btnSendText: document.getElementById("btnSendText"),
    btnSendIcon: document.getElementById("btnSendIcon"),
    btnSendSpinner: document.getElementById("btnSendSpinner"),

    // Controls (consistent camelCase IDs)
    colorControl: document.getElementById("colorControl"),
    colorInput: document.getElementById("colorInput"),
    colorValue: document.getElementById("colorValue"),
    colorGradientPreview: document.getElementById("colorGradientPreview"),
    opacityControl: document.getElementById("opacityControl"),
    opacityRange: document.getElementById("opacityRange"),
    opacityValue: document.getElementById("opacityValue"),
    fontSizeControl: document.getElementById("fontSizeControl"),
    sizeInput: document.getElementById("sizeInput"),
    sizeValue: document.getElementById("sizeValue"),
    speedControl: document.getElementById("speedControl"),
    speedRange: document.getElementById("speedRange"),
    speedValue: document.getElementById("speedValue"),

    // User font selection
    userFontSelectControl: document.getElementById("userFontSelectControl"),
    userFontSelect: document.getElementById("userFontSelect"),

    // Effect UI
    effectButtons: document.getElementById("effectButtons"),
    // 2026-05-17 design v3-r10: per-effect parameter cards re-introduced.
    // effectsCount / effectsTotal stay null (no "X / 8" counter — chip
    // pressed-state already conveys selection).
    effectParamsPanel: document.getElementById("effectParamsPanel"),
    effectsCount: null,
    effectsTotal: null,

    // 2026-05-17 design v3-r10: inline sendbar status banner (replaces
    // generic toast for sent / blocked + 3s post-fire cooldown).
    sendStatusBanner: document.getElementById("sendStatusBanner"),
    sendbarHint: null, // resolved at runtime after i18n boots

    // Toast container
    toastContainer: document.getElementById("toast-container"),

    // Blacklist Warning Modal Elements
    blacklistWarningModal: document.getElementById("blacklistWarningModal"),
    blacklistWarningMessage: document.getElementById("blacklistWarningMessage"),
    blacklistWarningOkBtn: document.getElementById("blacklistWarningOkBtn"),

    // Connection status
    connectionStatus: document.getElementById("connectionStatus"),
    connectionLabel: document.getElementById("connectionLabel"),
    overlayStatus: document.getElementById("overlayStatus"),
    overlayLabel: document.getElementById("overlayLabel"),

    // Send bar pill — border turns cyan when text is present
    sendbarPill: document.getElementById("sendbarPill"),
    sendbar: document.querySelector(".viewer-sendbar"),
    sendbarStatusRow: document.getElementById("sendbarStatusRow"),

    // Poll card (shown above the send bar while a poll runs)
    viewerFirePane: document.getElementById("viewerFirePane"),
    viewerPollPane: document.getElementById("viewerPollPane"),
    pollStateLabel: document.querySelector("[data-vpoll-state-label]"),
    pollQuestion: document.querySelector("[data-vpoll-question]"),
    pollMeta: document.querySelector("[data-vpoll-meta]"),
    pollOptions: document.querySelector("[data-vpoll-options]"),
  };

  // 投票卡只在有進行中的投票時出現（`viewer-style-sheet.js` 的 refreshPollCard
  // 看面板內容決定），沒有投票時首屏只有彈幕。
  // 「這一刻有沒有進行中的投票」。由 /session/public-state 的 poll_active
  // 維護（見 _pollViewerState），決定要不要花第三支請求去抓投票內容。
  let _pollMaybeLive = false;

  // --- Helper utilities ---
  const scheduleIdleTask = (cb, timeout = 500) => {
    if ("requestIdleCallback" in window) {
      return window.requestIdleCallback(cb, { timeout });
    }
    return setTimeout(cb, timeout);
  };

  // --- State management ---
  let currentSettings = {};
  // Design v3-r10 viewer-send state. Declared up-front so `_renderSendButton`,
  // `_refreshSendButtonGate`, and the early input listener (which fires
  // before script parsing reaches the cooldown/banner section) can read
  // them without hitting a TDZ ReferenceError.
  // 伺服器在首次繪製時就標好了大螢幕有沒有連上（body.viewer-screen-off）。
  let _overlayOnline = !document.body.classList.contains("viewer-screen-off");
  let _lastOverlayCount = _overlayOnline ? 1 : 0;
  let _displayState = null;
  let _sendPending = false;
  let _draftRevision = 0;
  let _cooldownEnd = 0;
  let _cooldownTimer = null;
  // 冷卻總長，給送出鍵的環形進度換算比例用（設計稿 05 · V5）。
  let _cooldownTotalMs = 0;
  let _cooldownThrottled = false; // 這次冷卻是不是被限流（429）造成的
  let _bannerTimer = null;
  // selectedEffects: { [name]: {params} } — multi-select effect state
  let _viewerImagePolicy = null;  // /session/public-state 的 viewer_images
  let _effectDefs = [];         // Effect definitions loaded from /effects API
  const selectedEffects = {};   // name -> {params}
  let autoDismissTimer = null;
  let fontRefreshTimer = null;
  let blacklistModalRestoreFocusEl = null;
  const FONT_REFRESH_BUFFER_SECONDS = 60;
  let fontsCache = [];
  let emojiCache = []; // [{name, url, filename}] — populated by /emojis fetch
  // Which option this viewer voted for, and on which question. Survives the
  // 2s poll re-render; cleared implicitly when the poll advances (the index
  // no longer matches) — see the re-apply block in the poll pane renderer.
  let _viewerVotedKey = "";
  let _viewerVotedQuestionRef = "";

  // Identity of the question a vote belongs to. Prefers the server's
  // per-question id (`q_xxxxxxxx`, regenerated on every poll create) because
  // an index alone cannot tell two polls apart — reset and start a new one
  // and it is `currentIndex === 0` again, which would resurrect the previous
  // poll's marker on an option this viewer never picked. Legacy payloads
  // without an id fall back to index + question text.
  function _pollQuestionRef(poll) {
    if (!poll) return "";
    if (poll.questionId) return "id:" + poll.questionId;
    return "idx:" + poll.currentIndex + "|" + poll.question;
  }
  let _viewerPollState = {
    state: "idle",
    question: "",
    options: [],
    totalVotes: 0,
    // Multi-Q metadata (design v4 brief P1 #1, 2026-05-18).
    questionImage: null,
    questionDurationS: null,
    currentIndex: -1,
    questionCount: 0,
    mode: "manual",
  };
  const FONT_CACHE_STORAGE_KEY = "danmu-fonts-cache";
  const clientFingerprint = getOrCreateFingerprint();
  let pendingDraft, latestReceipt;
  const board = document.querySelector(".stage-questions");
  const ask = document.getElementById("stage-ask");
  const liked = new Set();
  let questionRequest = 0;
  async function updateQuestions() {
    const current = ++questionRequest;
    if (!board?.open || board.hidden || document.hidden) return;
    const list = board.querySelector(".stage-list");
    try {
      const r = await fetch("/questions");
      if (!r.ok) throw new Error();
      const {questions} = await r.json();
      if (current !== questionRequest || !board.open || board.hidden) return;
      window.StageBoard.render(list, questions, {liked, act: async id => {
        try {
          const result = await fetch("/questions", {method:"POST",headers:{"Content-Type":"application/json"},
            body: JSON.stringify({id,fingerprint:clientFingerprint})});
          if (!result.ok || !(await result.json()).accepted) throw new Error();
          liked.add(id);
          updateQuestions();
        } catch (_) { showToast(ServerI18n.t("stageFailed"), false); }
      }});
    } catch (_) {
      if (current !== questionRequest) return;
      list._snapshot = ""; list.textContent = ServerI18n.t("stageFailed");
    }
  }
  board?.addEventListener("toggle", updateQuestions);
  async function confirmReceipt(receipt, revision) {
    latestReceipt = receipt;
    // A full screen can queue a message for 60 s before its 30 s ACK window.
    const delays = [500, 1500, 4000, 9000, 16000];
    let queued = false;
    for (let i = 0; i < delays.length || (queued && i < delays.length + 6); i++) {
      const delay = delays[i] ?? 10000;
      await new Promise(resolve => setTimeout(resolve,delay));
      if (revision !== _draftRevision || latestReceipt !== receipt || _sendPending) return;
      try {
        const response = await fetch("/fire/receipt/" + encodeURIComponent(receipt));
        if (!response.ok) continue;
        const {status} = await response.json();
        if (latestReceipt !== receipt || revision !== _draftRevision || _sendPending) return;
        if (status === "queued") queued = true;
        if (status === "expired") {
          _showBanner("blocked", ServerI18n.t("deliveryStatus_expired"));
          return;
        }
        if (status === "rendered" || status === "unconfirmed" || status === "merged") {
          _showBanner(status === "rendered" ? "sent" : "queued",ServerI18n.t("deliveryStatus_"+status));
          return;
        }
      } catch (_) { /* a later probe can still confirm */ }
    }
  }

  // 使用中主題的字型／預設顏色覆寫有效時，伺服器把它寫在頁面上
  // （data-theme-default-*，與 /fire 同一份解析）——那才是「觀眾沒選時」
  // 實際用的值。沒有這個屬性時照舊讀設定列的全域預設。主題改了要重新
  // 整理頁面才會換（/get_settings 不帶主題資訊）。
  function getDefaultFontName() {
    const themed = elements.userFontSelect && elements.userFontSelect.dataset.themeDefaultFont;
    if (themed) return String(themed);
    const configured = currentSettings && currentSettings.FontFamily && currentSettings.FontFamily[3];
    return configured ? String(configured) : "NotoSansTC";
  }

  function getOrCreateFingerprint() {
    try {
      const storage = window.localStorage;
      if (!storage) {
        return generateFallbackFingerprint();
      }
      let fp = storage.getItem("danmuFingerprint");
      if (!fp) {
        fp = generateFallbackFingerprint();
        storage.setItem("danmuFingerprint", fp);
      }
      return fp;
    } catch (error) {
      console.warn("Unable to access localStorage for fingerprint:", error);
      return generateFallbackFingerprint();
    }
  }

  function generateFallbackFingerprint() {
    if (window.crypto && crypto.randomUUID) {
      return crypto.randomUUID();
    }
    return (
      "fp-" +
      Math.random().toString(36).substring(2, 10) +
      Date.now().toString(36)
    );
  }

  function loadFontsFromCache() {
    try {
      if (!window.localStorage) return null;
      const raw = window.localStorage.getItem(FONT_CACHE_STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed.expiresAt || parsed.expiresAt < Date.now()) {
        return null;
      }
      return parsed;
    } catch (error) {
      console.warn("Unable to parse font cache:", error);
      return null;
    }
  }

  function persistFontCache(fonts, tokenTTL) {
    try {
      if (!window.localStorage) return;
      const ttlSeconds = Math.max(tokenTTL || 0, FONT_REFRESH_BUFFER_SECONDS);
      window.localStorage.setItem(
        FONT_CACHE_STORAGE_KEY,
        JSON.stringify({
          fonts,
          tokenTTL,
          expiresAt: Date.now() + ttlSeconds * 1000,
        })
      );
    } catch (error) {
      console.warn("Unable to persist font cache:", error);
    }
  }

  // --- Functions ---

  function scheduleFontRefresh(ttlSeconds) {
    if (fontRefreshTimer) {
      clearTimeout(fontRefreshTimer);
    }
    if (!ttlSeconds || Number.isNaN(ttlSeconds)) {
      return;
    }
    const delay = Math.max(
      (ttlSeconds - FONT_REFRESH_BUFFER_SECONDS) * 1000,
      60 * 1000
    );
    fontRefreshTimer = setTimeout(() => {
      scheduleIdleTask(() => {
        const allowChoice =
          currentSettings &&
          currentSettings.FontFamily &&
          currentSettings.FontFamily[0];
        if (allowChoice) {
          populateUserFontDropdown(false, true);
        } else {
          refreshFontCache(true)
            .then(() => updatePreview())
            .catch((error) => {
              console.error("Error refreshing font cache:", error);
            });
        }
      });
    }, delay);
  }

  async function refreshFontCache(forceNetwork = false) {
    if (!forceNetwork) {
      const cached = loadFontsFromCache();
      if (cached) {
        fontsCache = cached.fonts || [];
        scheduleFontRefresh(cached.tokenTTL || 0);
        return fontsCache;
      }
    }
    const response = await fetch("/fonts", { cache: "no-store" });
    if (!response.ok) {
      throw new Error("Failed to fetch font list");
    }
    const payload = await response.json();
    fontsCache = payload.fonts || [];
    persistFontCache(fontsCache, payload.tokenTTL || 0);
    scheduleFontRefresh(payload.tokenTTL || 0);
    return fontsCache;
  }

  function escapeCSSString(str) {
    return str.replace(/[\\"'();\n\r]/g, "\\$&");
  }

  function ensureFontFaceLoaded(fontName, fontUrl) {
    if (!fontUrl) return;
    const safeName = fontName.replace(/\s+/g, "-");
    const styleId = `font-style-preview-${safeName}`;
    if (!document.getElementById(styleId)) {
      const escapedFontName = escapeCSSString(fontName);
      const escapedFontUrl = escapeCSSString(fontUrl);
      const fontFaceRule = `@font-face { font-family: "${escapedFontName}"; src: url("${escapedFontUrl}"); }`;
      const styleSheet = document.createElement("style");
      styleSheet.id = styleId;
      styleSheet.type = "text/css";
      styleSheet.innerText = fontFaceRule;
      document.head.appendChild(styleSheet);
    }
  }

  async function checkTextAgainstBlacklist(text) {
    try {
      const response = await fetch("/check_blacklist", {
        method: "POST",
        credentials: "same-origin",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text: text }),
      });
      if (response.ok) {
        const result = await response.json();
        return result.blocked;
      } else {
        console.error("Failed to check blacklist:", response.statusText);
        return false;
      }
    } catch (error) {
      console.error("Error checking blacklist:", error);
      return false;
    }
  }

  function showBlacklistWarningModal(message) {
    if (elements.blacklistWarningModal && elements.blacklistWarningMessage) {
      blacklistModalRestoreFocusEl =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;

      elements.blacklistWarningMessage.textContent = message;
      elements.blacklistWarningModal.style.display = "flex";
      elements.blacklistWarningModal.setAttribute("aria-modal", "true");

      if (autoDismissTimer) {
        clearTimeout(autoDismissTimer);
      }
      autoDismissTimer = setTimeout(hideBlacklistWarningModal, 5000);

      setTimeout(() => {
        elements.blacklistWarningModal.classList.add("visible");
        elements.blacklistWarningModal.classList.add("flashing");
        const okBtn = elements.blacklistWarningOkBtn;
        if (okBtn) okBtn.focus();
      }, 20);
    }
  }

  function getBlacklistModalFocusableElements() {
    if (!elements.blacklistWarningModal) return [];
    return Array.from(
      elements.blacklistWarningModal.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      )
    ).filter(
      (el) =>
        !el.hasAttribute("disabled") &&
        el.getAttribute("aria-hidden") !== "true"
    );
  }

  function handleBlacklistModalKeydown(event) {
    if (!elements.blacklistWarningModal) return;
    if (event.key === "Escape") {
      event.preventDefault();
      hideBlacklistWarningModal();
      return;
    }
    if (event.key !== "Tab") return;

    const focusable = getBlacklistModalFocusableElements();
    if (focusable.length === 0) {
      event.preventDefault();
      return;
    }

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const active = document.activeElement;

    if (event.shiftKey && active === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function hideBlacklistWarningModal() {
    if (autoDismissTimer) {
      clearTimeout(autoDismissTimer);
      autoDismissTimer = null;
    }
    if (elements.blacklistWarningModal) {
      elements.blacklistWarningModal.classList.remove("visible");
      elements.blacklistWarningModal.classList.remove("flashing");
      setTimeout(() => {
        elements.blacklistWarningModal.style.display = "none";
      }, 300);
    }
    if (blacklistModalRestoreFocusEl) {
      blacklistModalRestoreFocusEl.focus();
      blacklistModalRestoreFocusEl = null;
    }
  }

  // Bind blacklist modal OK button via addEventListener (no inline onclick)
  if (elements.blacklistWarningOkBtn) {
    elements.blacklistWarningOkBtn.addEventListener("click", hideBlacklistWarningModal);
  }
  if (elements.blacklistWarningModal) {
    elements.blacklistWarningModal.addEventListener(
      "keydown",
      handleBlacklistModalKeydown
    );
  }

  // 預覽要不要把文字畫成圖片：照後台的觀眾圖片設定（/get_settings 的
  // ViewerImages），跟伺服器 services/viewer_images.evaluate_url 同一套規則的
  // 子集——關閉、非 https、帶帳密、主機不在清單、副檔名不在清單都只預覽成文字。
  // 判斷的最後裁決仍在伺服器，這裡只是讓預覽不要秀一張送不出去的圖。
  // 政策來自 /session/public-state 的 viewer_images；第一輪輪詢前一律當文字。
  const _IMG_EXT = { png: [".png"], jpg: [".jpg", ".jpeg"], gif: [".gif"], webp: [".webp"] };
  const _isLanHost = (host) => {
    if (host === "home.arpa" || host.endsWith(".local") || host.endsWith(".home.arpa")) return true;
    const m = /^(\d+)\.(\d+)\.(\d+)\.(\d+)$/.exec(host);
    if (!m) return false;
    const [a, b] = [Number(m[1]), Number(m[2])];
    return a === 10 || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168);
  };
  const parseSafeImageUrl = (raw) => {
    // 送出前會 trim，預覽也照 trim 後的字判斷。
    const url = String(raw || "").trim();
    if (!url || !/^https?:\/\//i.test(url)) return null;
    const policy = _viewerImagePolicy;
    if (!policy || !policy.enabled) return null;
    // 跟伺服器一樣：控制字元、空白、反斜線一出現就不放行（瀏覽器會自己
    // 改寫它們，伺服器不會）；授權段有 @ 一律當帶帳密。
    if (/[\x00-\x20\x7f\\\s]/.test(url)) return null;
    const authority = url.replace(/^https?:\/\//i, "").split(/[/?#]/)[0];
    if (authority.indexOf("@") !== -1) return null;
    try {
      const parsed = new URL(url);
      if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return null;
      const rawHost = authority.replace(/:\d*$/, "").replace(/\.$/, "").toLowerCase();
      const host = parsed.hostname.replace(/\.$/, "").toLowerCase();
      // IPv6、全形字、0x7f 這類會被瀏覽器改寫成別的主機的寫法，伺服器判為格式錯誤。
      if (host.startsWith("[") || host !== rawHost) return null;
      const hosts = Array.isArray(policy.hosts) ? policy.hosts : [];
      const listed = hosts.some((h) => host === h || (!/^\d+(\.\d+){3}$/.test(h) && host.endsWith("." + h)));
      if (hosts.length && !listed) return null;
      // http 只收明確列出的區網圖床（伺服器 viewer_images._http_allowed）。
      if (parsed.protocol === "http:" && !(hosts.length && listed && _isLanHost(host))) return null;
      const path = parsed.pathname.toLowerCase();
      const exts = (policy.extensions || []).flatMap((e) => _IMG_EXT[e] || []);
      if (!exts.some((suffix) => path.endsWith(suffix))) return null;
      return parsed.href;
    } catch (error) {
      return null;
    }
  };

  const isImageUrl = (url) => parseSafeImageUrl(url) != null;

  // Update character count
  const updateCharCount = () => {
    const count = elements.danmuText.value.length;
    elements.charCount.textContent = `${count}/100`;
    elements.charCount.classList.toggle("is-near", count >= 90);
  };

  // Update preview
  const updatePreview = () => {
    const text = elements.danmuText.value;
    const safeImageSrc = parseSafeImageUrl(text);
    const isImage = safeImageSrc != null;

    if (isImage) {
      elements.previewText.textContent = "";
      const img = document.createElement("img");
      img.src = safeImageSrc;
      img.className = "max-h-24 rounded-lg shadow-md";
      img.alt = "Danmu Preview";
      elements.previewText.appendChild(img);
    } else if (text && emojiCache.length > 0 && /:[a-zA-Z0-9_]{1,32}:/.test(text)) {
      // Render :emoji_name: tokens as inline <img> using the cached emoji list.
      // textContent is unsafe for HTML, so we build DOM nodes manually.
      elements.previewText.textContent = "";
      const emojiMap = Object.create(null);
      emojiCache.forEach((e) => { emojiMap[e.name] = e; });
      const re = /:([a-zA-Z0-9_]{1,32}):/g;
      let lastIndex = 0;
      let m;
      while ((m = re.exec(text)) !== null) {
        if (m.index > lastIndex) {
          elements.previewText.appendChild(
            document.createTextNode(text.slice(lastIndex, m.index))
          );
        }
        const entry = emojiMap[m[1]];
        if (entry) {
          const img = document.createElement("img");
          img.src = entry.url;
          img.alt = m[1];
          img.style.cssText = "display:inline-block;height:1em;vertical-align:middle;margin:0 2px;";
          elements.previewText.appendChild(img);
        } else {
          elements.previewText.appendChild(document.createTextNode(m[0]));
        }
        lastIndex = m.index + m[0].length;
      }
      if (lastIndex < text.length) {
        elements.previewText.appendChild(document.createTextNode(text.slice(lastIndex)));
      }
    } else {
      // 空輸入時放一句範例彈幕，不是「預覽」兩個字（設計稿 05 · V1：
      // 預覽區本身已有「預覽」kicker，裡面該是彈幕長什麼樣）。
      elements.previewText.textContent = text || ServerI18n.t("viewerPreviewSample");
    }

    // Apply styles
    if (elements.colorInput) {
      const color = elements.colorInput.value;
      elements.previewText.style.color = color;
      // 預覽只反映觀眾選取的效果。
      if (selectedEffects["glow"]) {
        elements.previewText.style.textShadow = `0 0 12px ${color}, 0 2px 4px rgba(0,0,0,0.6)`;
      } else {
        elements.previewText.style.textShadow = "";
      }
    }

    // 2026-05-17: surface non-glow effects in the preview marquee.
    // Multi-select stacks, so we build a comma-separated CSS animation
    // string. Matching keyframes are defined in viewer-v2.css with the
    // `vp-` prefix. Glow stays inline-style only (text-shadow above).
    // 2026-05-17 design v3-r10: animation durations read CSS custom
    // properties set by _applyEffectParamsToPreview() so per-effect
    // sliders retune the marquee live. Fallback to design-spec defaults.
    const _EFFECT_ANIMATIONS = {
      blink:   "vp-blink var(--vp-blink-duration, 0.333s) step-start infinite",
      shake:   "vp-shake var(--vp-shake-duration, 0.125s) ease-in-out infinite",
      bounce:  "vp-bounce var(--vp-bounce-duration, 0.5s) ease-in-out infinite",
      spin:    "vp-spin var(--vp-spin-duration, 1s) linear infinite",
      rainbow: "vp-rainbow var(--vp-rainbow-duration, 2s) linear infinite",
      wave:    "vp-wave var(--vp-wave-duration, 0.5s) ease-in-out infinite",
      zoom:    "vp-zoom var(--vp-zoom-duration, 1s) ease-in-out infinite",
    };
    const _animList = Object.keys(selectedEffects)
      .map((name) => _EFFECT_ANIMATIONS[name])
      .filter(Boolean);
    elements.previewText.style.animation = _animList.join(", ");
    if (elements.sizeInput) {
      const fontSize = parseFloat(elements.sizeInput.value) || 32;
      elements.previewText.style.fontSize = `${fontSize}px`;
      // Prototype viewer.jsx:130 — @nick scales with main fontSize:
      //   fontSize: max(11, fontSize * 0.42)
      const previewNick = document.getElementById("previewNick");
      if (previewNick) {
        previewNick.style.fontSize = `${Math.max(11, fontSize * 0.42)}px`;
      }
      // Push the size into the marquee row so the panel height tracks
      // the chosen font-size (height = fontSize * 1.4 per design v3-r8).
      const row = document.querySelector(".viewer-preview-row");
      if (row) row.style.setProperty("--viewer-preview-font-size", fontSize + "px");
    }
    if (elements.opacityRange) {
      elements.previewText.style.opacity = elements.opacityRange.value / 100;
    }

    // Apply font if selected
    if (
      currentSettings.FontFamily &&
      currentSettings.FontFamily[0] &&
      elements.userFontSelect &&
      elements.userFontSelect.value
    ) {
      const selectedFontName = elements.userFontSelect.value;
      const fontData = fontsCache.find((f) => f.name === selectedFontName);
      if (fontData) {
        if (fontData.url) {
          ensureFontFaceLoaded(fontData.name, fontData.url);
        }
        elements.previewText.style.fontFamily = `"${fontData.name}"`;
      } else {
        elements.previewText.style.fontFamily = "inherit";
      }
    } else {
      elements.previewText.style.fontFamily = "inherit";
    }
  };

  function _normalizePollState(raw) {
    if (!raw || typeof raw !== "object") {
      return {
        state: "idle", question: "", options: [], totalVotes: 0,
        questionImage: null, questionDurationS: null, currentIndex: -1,
        questionCount: 0, mode: "manual",
      };
    }
    const state = String(raw.state || "idle");
    const list = Array.isArray(raw.questions) ? raw.questions : [];
    const idx = Number.isInteger(raw.current_index) ? raw.current_index : -1;
    const currentQuestion =
      list.length > 0
        ? (idx >= 0 && idx < list.length ? list[idx] : list[0])
        : null;
    const question = String(
      currentQuestion?.text || raw.question || ""
    ).trim();
    const rawOptions = Array.isArray(currentQuestion?.options)
      ? currentQuestion.options
      : Array.isArray(raw.options)
        ? raw.options
        : [];
    const normalizedOptions = rawOptions
      .map((opt) => {
        const key = String(opt?.key || "").trim().toUpperCase();
        if (!key) return null;
        const countNum = Number(opt?.count);
        const count = Number.isFinite(countNum) ? countNum : 0;
        const pctNum = Number(opt?.percentage);
        const percentage = Number.isFinite(pctNum) ? pctNum : 0;
        return {
          key,
          text: String(opt?.text || key),
          count,
          percentage,
        };
      })
      .filter(Boolean);
    let totalVotesNum = Number(currentQuestion?.total_votes);
    if (!Number.isFinite(totalVotesNum)) {
      totalVotesNum = Number(raw.total_votes);
    }
    if (!Number.isFinite(totalVotesNum)) {
      totalVotesNum = normalizedOptions.reduce((acc, item) => acc + item.count, 0);
    }
    // Design v4 brief P1 #1 (2026-05-18) — surface multi-Q metadata:
    // image_url (hero banner), time_limit_seconds (timer bar fallback),
    // current_index / question_count (progress dots), mode (auto-enforce).
    const questionImage = currentQuestion?.image_url || null;
    const questionDurationS = Number.isFinite(Number(currentQuestion?.time_limit_seconds))
      ? Number(currentQuestion.time_limit_seconds)
      : (Number.isFinite(Number(raw.default_duration_s)) ? Number(raw.default_duration_s) : null);
    const questionCount = Number.isInteger(raw.question_count) ? raw.question_count : list.length;
    return {
      state,
      question,
      // Per-question id from the server (`q_xxxxxxxx`, regenerated on every
      // poll create). Used to scope the voted marker to the exact question
      // it belongs to — `currentIndex` alone can't do that, since a fresh
      // poll after a reset also starts at index 0.
      questionId: String(currentQuestion?.id || ""),
      options: normalizedOptions,
      totalVotes: totalVotesNum,
      questionImage,
      questionDurationS,
      questionStartedAt: Number(raw.question_started_at ?? raw.started_at) || 0,
      currentIndex: idx,
      questionCount,
      mode: raw.mode === "auto" ? "auto" : "manual",
      // 倒數已過：伺服器不再收票（2026-12-24 起由伺服器判定）。
      votingClosed: raw.voting_closed === true,
    };
  }

  function _renderPollPane() {
    if (!elements.pollQuestion || !elements.pollMeta || !elements.pollOptions) {
      return;
    }
    const poll = _viewerPollState;
    const active = poll.state === "active";
    if (elements.pollStateLabel) {
      elements.pollStateLabel.textContent = ServerI18n.t(
        active ? (poll.votingClosed ? "pollBuilderTimeUp" : "pollSessionActive")
          : poll.state === "ended" ? "pollStateEnded" : "pollBuilderSessionNotStarted"
      );
    }
    elements.pollQuestion.textContent = poll.question || ServerI18n.t("pollNoActive");
    const closed = active && poll.votingClosed;
    elements.pollMeta.textContent = closed
      ? ServerI18n.t("viewerPollClosed")
      : active ? ServerI18n.t("viewerPollSelectOne") : "";

    elements.pollOptions.innerHTML = "";
    if (active && poll.options.length) {
      poll.options.forEach((opt) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "viewer-poll-option";
        button.dataset.vpollKey = opt.key;
        button.setAttribute("data-vpoll-key", opt.key);
        if (closed) {
          button.disabled = true;
          button.dataset.closed = "1";
        }

        const row = document.createElement("div");
        row.className = "viewer-poll-option-row";

        const key = document.createElement("span");
        key.className = "viewer-poll-option-key";
        key.textContent = opt.key;

        const text = document.createElement("span");
        text.className = "viewer-poll-option-text";
        text.textContent = opt.text;

        row.appendChild(key);
        row.appendChild(text);
        button.appendChild(row);

        // 2026-09-08：點一下就投票。在這之前這裡只是把選項代號填進彈幕輸入框
        // 再切到彈幕分頁，觀眾還要自己按一次「發送」——而且那一票會以彈幕的
        // 樣子飛過大螢幕（幾百人同時投就是一整片單字母）。
        // `POST /poll/vote` 不產生彈幕；打字投票的舊路徑保留給習慣打字的人。
        button.addEventListener("click", () => {
          if (button.disabled) return;
          button.disabled = true;
          _submitPollVote(opt.key).finally(() => {
            button.disabled = _viewerPollState.votingClosed === true;
          });
        });
        elements.pollOptions.appendChild(button);
      });
    }

    // The options list above is rebuilt from scratch on every 2s poll tick, so
    // the voted marker set by _markPollOptionVoted() would vanish about a
    // second after it appeared — the "immediate confirmation" it exists to
    // provide never survived long enough to be read. Re-apply it here.
    //
    // Scoped by question identity, not just index: advancing a multi-Q poll
    // starts clean, and so does a brand-new poll created after a reset (which
    // would otherwise reuse index 0 and show this viewer a vote they never
    // cast). Anything other than an active poll drops the state entirely.
    if (poll.state !== "active") {
      _viewerVotedKey = "";
      _viewerVotedQuestionRef = "";
    } else if (_viewerVotedKey && _viewerVotedQuestionRef === _pollQuestionRef(poll)) {
      _markPollOptionVoted(_viewerVotedKey);
    }

    // Multi-Q hero image (design v4 brief P1 #1, 2026-05-18).
    const imgWrap = document.querySelector("[data-vpoll-image]");
    const imgEl = document.querySelector("[data-vpoll-image-img]");
    if (imgWrap && imgEl) {
      if (poll.questionImage && poll.state === "active") {
        imgEl.src = poll.questionImage;
        imgEl.alt = poll.question || "";
        imgWrap.hidden = false;
      } else {
        imgWrap.hidden = true;
        imgEl.removeAttribute("src");
      }
    }

    // Progress dots — only render if >1 questions in the session.
    const dotsEl = document.querySelector("[data-vpoll-dots]");
    if (dotsEl) {
      if (poll.questionCount > 1 && poll.state !== "idle") {
        dotsEl.hidden = false;
        const cur = poll.currentIndex < 0 ? 0 : poll.currentIndex;
        dotsEl.innerHTML = Array.from({ length: poll.questionCount })
          .map((_, i) => {
            const cls =
              i < cur ? "viewer-poll-dot is-past"
                : i === cur ? "viewer-poll-dot is-current"
                  : "viewer-poll-dot is-future";
            return `<span class="${cls}" aria-hidden="true"></span>`;
          })
          .join("");
      } else {
        dotsEl.hidden = true;
        dotsEl.innerHTML = "";
      }
    }

    // Auto-mode timer bar — restart per question. Pure visual; voting
    // continues to be admin-enforced via advance().
    _refreshPollTimerBar();
  }

  // 2026-07-07 uiux polish B8: mark the voted poll option immediately once
  // the server confirms accepted=true, instead of only reacting via the
  // (separately timed) thank-you card. Never renders a count/percentage —
  // just a border + "已投出" confirmation, per product rule.
  /** 送出一票。不產生彈幕，也不會拿到票數（觀眾永遠看不到票數）。 */
  async function _submitPollVote(key) {
    const questionRef = _pollQuestionRef(_viewerPollState);
    try {
      const resp = await fetch("/poll/vote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key: key, fingerprint: clientFingerprint }),
      });
      const body = await resp.json().catch(() => ({}));
      if (_viewerPollState.state !== "active" || questionRef !== _pollQuestionRef(_viewerPollState)) return;
      if (resp.ok) {
        if (body.accepted === true) _markPollOptionVoted(key);
        else if (window.showToast) showToast(ServerI18n.t("viewerPollAlreadyVoted"), true);
        return;
      }
      if (resp.status === 409 && body.closed === true) {
        _viewerPollState = Object.assign({}, _viewerPollState, { votingClosed: true });
        _renderPollPane();
        if (window.showToast) showToast(ServerI18n.t("viewerPollClosed"), false);
        return;
      }
      if (window.showToast) {
        showToast(
          resp.status === 403
            ? ServerI18n.t("viewerPollVoteBlocked")
            : ServerI18n.t("viewerPollVoteFailed"),
          false,
        );
      }
    } catch (_) {
      if (window.showToast) showToast(ServerI18n.t("viewerPollVoteFailed"), false);
    }
  }

  function _markPollOptionVoted(key) {
    if (!elements.pollOptions || !key) return;
    const btn = elements.pollOptions.querySelector(`[data-vpoll-key="${CSS.escape(String(key))}"]`);
    if (!btn) return;
    // Remember it so the re-render at the end of the poll pane update can put
    // the marker back — the options list is rebuilt on every 2s tick.
    _viewerVotedKey = String(key);
    _viewerVotedQuestionRef = _pollQuestionRef(_viewerPollState);
    elements.pollOptions.querySelectorAll(".viewer-poll-option.is-voted").forEach((el) => {
      el.classList.remove("is-voted");
      el.querySelector(".viewer-poll-option-voted-mark")?.remove();
    });
    btn.classList.add("is-voted");
    const row = btn.querySelector(".viewer-poll-option-row");
    if (row && !row.querySelector(".viewer-poll-option-voted-mark")) {
      const mark = document.createElement("span");
      mark.className = "viewer-poll-option-voted-mark";
      mark.textContent = "✓ " + ServerI18n.t("pollOptionVoted");
      row.appendChild(mark);
    }
  }

  // ── Per-question timer bar (multi-Q auto mode) ───────────────────────────
  let _pollTimerAnimEnd = 0;
  let _pollTimerAnimRAF = 0;
  let _pollTimerKey = ""; // resets on question change

  function _refreshPollTimerBar() {
    const fill = document.querySelector("[data-vpoll-timer-fill]");
    const wrap = document.querySelector("[data-vpoll-timer]");
    if (!fill || !wrap) return;
    const poll = _viewerPollState;
    const dur = poll.questionDurationS;
    if (poll.state !== "active" || !dur || dur <= 0) {
      wrap.hidden = true;
      _pollTimerKey = "";
      cancelAnimationFrame(_pollTimerAnimRAF);
      _pollTimerAnimRAF = 0;
      fill.style.width = "0%";
      return;
    }
    wrap.hidden = false;
    // Reset animation when the question changes.
    const key = `${_pollQuestionRef(poll)}-${poll.questionStartedAt}-${dur}`;
    if (key !== _pollTimerKey) {
      _pollTimerKey = key;
      _pollTimerAnimEnd = (poll.questionStartedAt * 1000 || Date.now()) + dur * 1000;
      cancelAnimationFrame(_pollTimerAnimRAF);
      const tick = () => {
        const remaining = Math.max(0, _pollTimerAnimEnd - Date.now());
        const pct = Math.min(100, (remaining / (dur * 1000)) * 100);
        fill.style.width = `${pct.toFixed(1)}%`;
        if (remaining > 0 && _pollTimerKey === key) {
          _pollTimerAnimRAF = requestAnimationFrame(tick);
        }
      };
      tick();
    }
  }

  function _applyPollState(raw) {
    const next = _normalizePollState(raw);
    // The viewer endpoint omits counts. Preserve focus and scroll on identical polls.
    if (JSON.stringify(next) === JSON.stringify(_viewerPollState)) return;
    _viewerPollState = next;
    if (_viewerPollState.question) {
      window._lastPollQuestion = _viewerPollState.question;
    }
    _renderPollPane();
  }

  async function populateUserFontDropdown(
    forceRefresh = false,
    background = false
  ) {
    if (!elements.userFontSelect) return;

    try {
      const fonts = await refreshFontCache(forceRefresh);
      const currentVal = elements.userFontSelect.value;

      elements.userFontSelect.innerHTML = "";

      const defaultOption = document.createElement("option");
      defaultOption.value = "";
      defaultOption.textContent = getDefaultFontName();
      elements.userFontSelect.appendChild(defaultOption);

      fonts.forEach((font) => {
        const option = document.createElement("option");
        option.value = font.name;
        option.textContent = font.name;
        elements.userFontSelect.appendChild(option);
      });

      if (currentVal) {
        const exists = fonts.some((f) => f.name === currentVal);
        if (exists) {
          elements.userFontSelect.value = currentVal;
        }
      }

      if (!background) {
        console.log("User font dropdown populated with", fonts.length, "fonts");
      }
    } catch (error) {
      console.error("Failed to populate user font dropdown:", error);
      if (!background) {
        showToast(ServerI18n.t("failedToLoadFonts"), false);
      }
    }
  }

  // --- Event Listeners ---

  const updateSendEnabled = () => {
    if (!elements.btnSend) return;
    const hasText = elements.danmuText.value.trim().length > 0;
    elements.sendbarPill?.classList.toggle("is-active", hasText);
    // _refreshSendButtonGate folds in cooldown + overlay-offline state.
    _refreshSendButtonGate();
  };
  elements.danmuText.addEventListener("input", () => {
    _draftRevision++;
    updateCharCount();
    updatePreview();
    updateSendEnabled();
    // B4: clear the transient "message dropped/queued" status row once the
    // viewer starts typing a new attempt — it shouldn't linger past the next
    // input. But only when the overlay is online: while offline,
    // _refreshSendButtonGate() (called above) parks the persistent
    // "overlay offline" explanation in this same row, and blindly clearing it
    // would leave the FIRE button greyed out with no reason shown (F12).
    if (_overlayOnline) _setSendbarStatusRow("");
  });
  updateSendEnabled();

  // Enter to send, Shift+Enter for newline
  // e.isComposing: true during IME composition, skip to avoid accidental send
  elements.danmuText.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey && !e.isComposing) {
      e.preventDefault();
      elements.btnSend.click();
    }
  });

  const colorHexInput = document.getElementById("colorHexInput");
  if (elements.colorInput) {
    elements.colorInput.addEventListener("input", (e) => {
      const color = e.target.value;
      if (colorHexInput) {
        colorHexInput.value = color.toUpperCase();
        colorHexInput.removeAttribute("aria-invalid");
      }
      if (elements.colorValue) {
        elements.colorValue.textContent = color.toUpperCase();
      }
      if (elements.colorGradientPreview) {
        elements.colorGradientPreview.style.backgroundImage = "none";
        elements.colorGradientPreview.style.backgroundColor = color;
      }
      const swatches = document.querySelectorAll(".viewer-swatch-preset");
      let matched = false;
      swatches.forEach((sw) => {
        const c = (sw.getAttribute("data-color") || "").toLowerCase();
        if (c === color.toLowerCase()) {
          sw.classList.add("is-active");
          sw.setAttribute("aria-pressed", "true");
          matched = true;
        } else {
          sw.classList.remove("is-active");
          sw.setAttribute("aria-pressed", "false");
        }
      });
      const customSwatch = document.querySelector(".viewer-swatch--custom");
      if (customSwatch) customSwatch.classList.toggle("is-active", !matched);
      // 2026-07-29：**不要**把彈幕色套到輸入框文字上。
      // 彈幕色是為「深色投影幕」調的（白／天藍／琥珀／綠／黃…），而輸入框
      // 坐在頁面表面（--color-bg-elevated）上：淺色主題選白色 → 1.10:1，
      // 觀眾看不到自己打的字。顏色預覽由 .viewer-preview 那座深色舞台負責，
      // 它本來就長得跟上場後一模一樣；輸入框只管「打得到、看得見」。
      // （移除既有 inline color，避免舊 session 留下的殘值卡住。）
      if (elements.danmuText) {
        elements.danmuText.style.removeProperty("color");
      }
      updatePreview();
    });
    if (colorHexInput) {
      colorHexInput.addEventListener("input", () => {
        const hex = colorHexInput.value.trim().replace(/^#/, "");
        const valid = /^[0-9a-fA-F]{6}$/.test(hex);
        colorHexInput.setAttribute("aria-invalid", String(!valid));
        if (!valid) return;
        elements.colorInput.value = "#" + hex.toLowerCase();
        elements.colorInput.dispatchEvent(new Event("input", { bubbles: true }));
      });
    }
    elements.colorInput.dispatchEvent(new Event("input", { bubbles: true }));
  }

  if (elements.colorControl) {
    elements.colorControl.addEventListener("click", (event) => {
      const btn = event.target.closest(".viewer-swatch-preset");
      if (!btn) return;
      const color = btn.getAttribute("data-color");
      if (!color || !elements.colorInput) return;
      elements.colorInput.value = color;
      elements.colorInput.dispatchEvent(new Event("input", { bubbles: true }));
    });
  }

  function applyColorSettings(settings) {
    if (!elements.colorControl || !elements.colorInput || !settings.Color) return;
    const row = settings.Color;
    const defaults = JSON.parse(elements.colorControl.dataset.defaultColorPresets || "[]");
    const normalize = value => {
      const hex = String(value || "").replace(/^#/, "").toLowerCase();
      return /^[0-9a-f]{6}$/.test(hex) ? "#" + hex : null;
    };
    const configured = Array.isArray(row[1]) ? row[1].map(normalize).filter(Boolean) : [];
    const palette = [...new Set(configured.length ? configured : defaults.map(preset => preset.color))];
    const allowCustom = (settings.ViewerColorPicker || [true])[0] !== false;
    const globalColor = normalize(row[3]) || "#ffffff";
    const themeColor = normalize(elements.colorControl.dataset.themeDefaultColor);
    let chosen = elements.colorInput.value;
    if (!row[0]) chosen = themeColor || globalColor;
    else if (!allowCustom && !palette.includes(chosen)) {
      chosen = [themeColor, globalColor].find(c => c && palette.includes(c)) || palette[0];
    }
    elements.colorControl.hidden = !row[0];
    const presets = elements.colorControl.querySelector("[data-viewer-color-presets]");
    if (presets) {
      presets.replaceChildren(...palette.map(color => {
        const preset = defaults.find(item => item.color === color);
        const button = document.createElement("button");
        button.type = "button";
        button.className = "viewer-swatch-preset";
        button.dataset.color = color;
        const name = preset ? ServerI18n.t(preset.name_key) : color.toUpperCase();
        button.setAttribute("aria-label", preset ? ServerI18n.t(preset.aria_key) : name);
        button.title = name;
        if (preset) {
          button.dataset.i18nAria = preset.aria_key;
          button.dataset.i18nTitle = preset.name_key;
        }
        const dot = document.createElement("span");
        dot.className = "viewer-swatch-dot";
        dot.style.background = color;
        dot.setAttribute("aria-hidden", "true");
        const label = document.createElement("span");
        label.className = "viewer-swatch-name";
        label.textContent = name;
        if (preset) label.dataset.i18n = preset.name_key;
        button.append(dot, label);
        return button;
      }));
    }
    elements.colorControl.querySelectorAll(".viewer-swatch--custom, .viewer-color-code").forEach(control => {
      control.hidden = !allowCustom;
    });
    elements.colorInput.value = chosen;
    elements.colorInput.dispatchEvent(new Event("input", { bubbles: true }));
    document.dispatchEvent(new Event("viewer:style-changed"));
  }

  // Update --progress CSS var so the cyan track fill in viewer-v2.css matches
  // the slider's value (Safari ignores accent-color on the track).
  const _syncRangeProgress = (el) => {
    if (!el) return;
    const min = parseFloat(el.min) || 0;
    const max = parseFloat(el.max) || 100;
    const val = parseFloat(el.value);
    const pct = max > min ? ((val - min) / (max - min)) * 100 : 50;
    el.style.setProperty("--progress", `${pct}%`);
  };

  if (elements.sizeInput) {
    _syncRangeProgress(elements.sizeInput);
    elements.sizeInput.addEventListener("input", (e) => {
      if (elements.sizeValue) {
        // HTML wraps with literal `px` after </span> — write number only.
        elements.sizeValue.textContent = e.target.value;
      }
      _syncRangeProgress(e.target);
      updatePreview();
    });
  }

  // ── Preview marquee speed (design v3-r8) ──────────────────────────────────
  // Use the same traversal duration as the browser/desktop overlays.
  // Fractional 0.1 steps must change both preview and final animation.
  const _previewRow = document.querySelector(".viewer-preview-row");
  const _previewSpeedBadge = document.getElementById("previewSpeedBadge");
  function _applyPreviewSpeed(speed) {
    const v = Number(speed);
    if (!Number.isFinite(v) || v <= 0) return;
    const duration = 20 - ((Math.max(0.5, Math.min(3, v)) - 0.5) * 18) / 2.5;
    if (_previewRow) _previewRow.style.setProperty("--viewer-preview-duration", duration.toFixed(2) + "s");
    if (_previewSpeedBadge) _previewSpeedBadge.textContent = v.toFixed(1) + "x";
  }

  // Init speed display with one decimal to match prototype `1.0x` shape.
  if (elements.speedRange && elements.speedValue) {
    const sv = parseFloat(elements.speedRange.value);
    if (Number.isFinite(sv)) elements.speedValue.textContent = sv.toFixed(1);
    _applyPreviewSpeed(sv);
  }

  if (elements.opacityRange) {
    _syncRangeProgress(elements.opacityRange);
    elements.opacityRange.addEventListener("input", (e) => {
      // HTML wraps with literal `%` after </span> — write number only.
      elements.opacityValue.textContent = e.target.value;
      _syncRangeProgress(e.target);
      updatePreview();
    });
  }

  if (elements.speedRange) {
    _syncRangeProgress(elements.speedRange);
    elements.speedRange.addEventListener("input", (e) => {
      // Match prototype `${speed.toFixed(1)}x` — always show one decimal
      // (e.g. 1.0x not 1x) so the column doesn't shrink when speed lands
      // on an integer.
      const v = parseFloat(e.target.value);
      elements.speedValue.textContent = Number.isFinite(v) ? v.toFixed(1) : e.target.value;
      _syncRangeProgress(e.target);
      _applyPreviewSpeed(v);
    });
  }

  // ── Viewer theme · unified with admin (2026-05-18 polestar unification) ───
  // Two inputs feed the SAME visual outcome:
  //   1. `body[data-viewer-theme-mode]` — admin-supplied default rendered by
  //      the template ("auto" / "force-light" / "force-dark"). Read once at boot.
  //   2. `localStorage['theme-mode']` — audience preference, shared across
  //      viewer tabs. It applies only when admin mode is "auto"; force-* wins.
  //
  // Both apply two attributes so old + new selectors keep working:
  //   - `<html data-theme="dark|light">` — drives shared/tokens.css overrides
  //     (same mechanism as admin). Lets viewer + admin pull from one token set.
  //   - `body.is-dark` — legacy class still referenced by viewer-v2.css.
  const _THEME_KEY = "theme-mode";
  const _adminThemeMode = () => document.body.dataset.viewerThemeMode || "auto";
  const _isViewerThemeForced = () => {
    const mode = _adminThemeMode();
    return mode === "force-dark" || mode === "force-light";
  };

  const _readUnifiedMode = () => {
    try {
      const v = localStorage.getItem(_THEME_KEY);
      if (v === "light" || v === "dark" || v === "auto") return v;
    } catch (_) {}
    return null;
  };

  // Map admin-supplied force-* mode → unified mode for first-paint. Admin
  // force mode wins; audience localStorage is only a preference in auto mode.
  const _resolveMode = () => {
    const adminMode = _adminThemeMode();
    if (adminMode === "force-dark") return "dark";
    if (adminMode === "force-light") return "light";
    const operator = _readUnifiedMode();
    if (operator) return operator;
    return "auto";
  };

  const _applyViewerTheme = (mode) => {
    // Translate force-* (legacy admin) → unified dark/light.
    const unified = mode === "force-dark" ? "dark"
      : mode === "force-light" ? "light"
      : mode === "dark" || mode === "light" || mode === "auto" ? mode
      : "auto";

    const html = document.documentElement;
    if (unified === "auto") {
      html.removeAttribute("data-theme");
    } else {
      html.setAttribute("data-theme", unified);
    }

    // Compute effective dark state so the legacy .is-dark class stays correct
    // (viewer-v2.css still keys off it for scoped token overrides).
    const mql = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
    const sysDark = mql ? mql.matches : false;
    const effDark = unified === "dark" || (unified === "auto" && sysDark);
    document.body.classList.toggle("is-dark", effDark);
  };

  // Initial apply — resolve once (operator override or admin default).
  _applyViewerTheme(_resolveMode());

  if (window.matchMedia) {
    const mql = window.matchMedia("(prefers-color-scheme: dark)");
    const onSysThemeChange = () => {
      // Only auto-apply when the resolved mode is "auto".
      if (_resolveMode() === "auto") _applyViewerTheme("auto");
      // 兩段切換高亮的是「畫面現在的樣子」，所以系統翻面時要重算
      // （_syncThemeChipState 定義在下面，這個 handler 只有事後才跑）。
      if (typeof _syncThemeChipState === "function") _syncThemeChipState();
    };
    if (typeof mql.addEventListener === "function") {
      mql.addEventListener("change", onSysThemeChange);
    } else if (typeof mql.addListener === "function") {
      mql.addListener(onSysThemeChange); // Safari < 14 fallback
    }
  }

  // Cross-tab sync — if admin theme switcher (or another viewer tab) flips
  // the unified storage key, this tab re-applies immediately.
  window.addEventListener("storage", (e) => {
    if (e.key !== _THEME_KEY) return;
    _applyViewerTheme(_resolveMode());
    _syncThemeChipState();
  });

  // Expose for runtime override (e.g. settings refresh via SSE later).
  window.applyViewerTheme = (mode) => {
    if (mode === "force-dark" || mode === "force-light" || mode === "auto") {
      document.body.dataset.viewerThemeMode = mode || "auto";
    }
    _applyViewerTheme(_resolveMode());
    _syncThemeChipState();
    if (typeof window.syncViewerOverrideControlVisibility === "function") {
      window.syncViewerOverrideControlVisibility();
    }
  };

  // ── Desktop theme chip (design v4 brief 0518-v3 #1, 2026-05-18) ──
  // ☼ / ☾ 兩段切換，只在桌面出現（手機跟隨系統，主題收在 ☰ 抽層）。
  // 與 ☰ 抽層、admin 的主題切換共用 `theme-mode` storage key。
  //
  // 2026-09-06 設計稿 05 · D1：桌面留**兩段**，不是三段。原本的 ◐（自動）
  // 是多出來的一格——「跟隨系統」是預設值，不需要一個按鈕來選它；使用者
  // 按 ☼ 或 ☾ 就是在覆寫它。少一格，也讓高亮永遠對應「畫面現在是什麼樣」，
  // 而不是「設定是什麼」（auto 模式下三段版本三格都不亮，那才是難懂的）。
  const _syncThemeChipState = () => {
    const chip = document.getElementById("viewerThemeChip");
    if (!chip) return;
    const forced = _isViewerThemeForced();
    chip.hidden = forced;
    chip.setAttribute("aria-hidden", forced ? "true" : "false");
    if (forced) return;
    // auto 時高亮**解析後**的主題，使用者才看得懂現在是哪一邊
    const mode = _readUnifiedMode() || "auto";
    const resolved = mode === "auto"
      ? (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
      : mode;
    chip.querySelectorAll("[data-theme-choice]").forEach((b) => {
      const on = b.dataset.themeChoice === resolved;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-checked", on ? "true" : "false");
    });
  };

  (function wireDesktopThemeChip() {
    const chip = document.getElementById("viewerThemeChip");
    if (!chip) return;
    chip.addEventListener("click", (e) => {
      if (_isViewerThemeForced()) return;
      const seg = e.target.closest("[data-theme-choice]");
      if (!seg) return;
      const mode = seg.dataset.themeChoice;
      try { localStorage.setItem(_THEME_KEY, mode); } catch (_) {}
      window.applyViewerTheme(mode);
    });
    _syncThemeChipState();
  })();

  // ── Mobile hamburger settings sheet (design v4 brief 0518-4a, 2026-05-18) ─
  // Adds theme + lang user overrides on top of system / admin auto defaults.
  // 2026-05-18 unification: theme uses the same `theme-mode` key as admin
  // (cross-tab + cross-surface sync). Legacy key `viewer.theme.override` is
  // migrated once on boot. Admin force-* mode always wins and hides the
  // corresponding mobile controls.
  (function wireMobileSettingsSheet() {
    const hamb = document.getElementById("viewerHamburger");
    const sheet = document.getElementById("viewerMobileSheet");
    if (!hamb || !sheet) return;

    const THEME_KEY = "theme-mode";              // unified — same as admin
    const THEME_LEGACY = "viewer.theme.override"; // migrated once
    const LANG_KEY = "viewer.lang.override";
    const themeRow = sheet.querySelector("[data-viewer-mobile-theme-row]");
    const langRow = sheet.querySelector("[data-viewer-mobile-lang-row]");

    const safeRead = (k) => { try { return localStorage.getItem(k); } catch (_) { return null; } };
    const safeWrite = (k, v) => { try { localStorage.setItem(k, v); } catch (_) {} };
    const getLangMode = () => document.body.dataset.viewerLangMode || "auto";
    const isLangForced = () => /^force-(zh|en|ja|ko)$/.test(getLangMode());
    const forcedLangValue = () => getLangMode().replace(/^force-/, "");
    const syncOverrideControlVisibility = () => {
      const themeForced = _isViewerThemeForced();
      if (themeRow) {
        themeRow.hidden = themeForced;
        themeRow.setAttribute("aria-hidden", themeForced ? "true" : "false");
      }
      const langForced = isLangForced();
      [langRow, document.getElementById("viewerLangChip")].forEach((row) => {
        if (!row) return;
        row.hidden = langForced;
        row.setAttribute("aria-hidden", langForced ? "true" : "false");
      });
    };
    window.syncViewerOverrideControlVisibility = syncOverrideControlVisibility;

    // One-time migration from legacy storage key (force-* → unified dark/light/auto).
    (function migrate() {
      if (safeRead(THEME_KEY)) return; // already on new key
      const old = safeRead(THEME_LEGACY);
      if (!old) return;
      const unified = old === "force-dark" ? "dark"
        : old === "force-light" ? "light"
        : old === "auto" ? "auto"
        : null;
      if (unified) {
        safeWrite(THEME_KEY, unified);
        try { localStorage.removeItem(THEME_LEGACY); } catch (_) {}
      }
    })();

    let closeTimer = null;
    const dialogControls = () => Array.from(sheet.querySelectorAll(
      'button:not(:disabled), input:not(:disabled), select:not(:disabled), a[href], [tabindex="0"]'
    )).filter((el) => el.getClientRects().length && !el.closest('[hidden]'));
    const open = () => {
      if (closeTimer) clearTimeout(closeTimer);
      sheet.hidden = false;
      hamb.setAttribute("aria-expanded", "true");
      requestAnimationFrame(() => sheet.classList.add("is-open"));
      const controls = dialogControls();
      if (controls.length) controls[0].focus();
    };
    const close = () => {
      sheet.classList.remove("is-open");
      hamb.setAttribute("aria-expanded", "false");
      if (closeTimer) clearTimeout(closeTimer);
      // Return focus immediately; never leave it inside a hidden sheet.
      hamb.focus();
      closeTimer = setTimeout(() => { sheet.hidden = true; closeTimer = null; }, 180);
    };

    // Hamburger + close triggers
    hamb.addEventListener("click", (e) => {
      e.stopPropagation();
      if (sheet.hidden) open(); else close();
    });
    sheet.addEventListener("click", (e) => {
      if (e.target.closest("[data-mobile-sheet-close]")) close();
    });
    document.addEventListener("keydown", (e) => {
      if (sheet.hidden || !sheet.classList.contains("is-open")) return;
      if (e.key === "Escape") { e.preventDefault(); close(); return; }
      if (e.key !== "Tab") return;
      const controls = dialogControls();
      if (!controls.length) { e.preventDefault(); return; }
      const first = controls[0], last = controls[controls.length - 1];
      if (e.shiftKey && (document.activeElement === first || !sheet.contains(document.activeElement))) {
        e.preventDefault(); last.focus();
      } else if (!e.shiftKey && (document.activeElement === last || !sheet.contains(document.activeElement))) {
        e.preventDefault(); first.focus();
      }
    });

    // Theme segment buttons
    const themeBtns = sheet.querySelectorAll("[data-theme-choice]");
    const applyTheme = (mode) => {
      if (_isViewerThemeForced()) {
        window.applyViewerTheme(_adminThemeMode());
        return;
      }
      themeBtns.forEach((b) => {
        const on = b.dataset.themeChoice === mode;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-checked", on ? "true" : "false");
      });
      if (typeof window.applyViewerTheme === "function") window.applyViewerTheme(mode);
    };
    themeBtns.forEach((b) => {
      b.addEventListener("click", () => {
        if (_isViewerThemeForced()) return;
        const mode = b.dataset.themeChoice;
        applyTheme(mode);
        safeWrite(THEME_KEY, mode);
      });
    });

    // Lang segment buttons
    // ☰ 裡的四顆加上桌面頂欄的四顆，一起高亮。
    const langBtns = document.querySelectorAll("[data-lang-choice]");
    const applyLang = (lang) => {
      langBtns.forEach((b) => {
        const on = b.dataset.langChoice === lang;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-checked", on ? "true" : "false");
      });
      if (window.ServerI18n && typeof window.ServerI18n.setLanguage === "function") {
        window.ServerI18n.setLanguage(lang);
      }
    };
    langBtns.forEach((b) => {
      b.addEventListener("click", () => {
        if (isLangForced()) return;
        const lang = b.dataset.langChoice;
        applyLang(lang);
        safeWrite(LANG_KEY, lang);
      });
    });

    // Boot — read saved overrides + sync visual state
    syncOverrideControlVisibility();
    const savedTheme = safeRead(THEME_KEY);
    if (_isViewerThemeForced()) {
      window.applyViewerTheme(_adminThemeMode());
    } else if (savedTheme && ["dark", "light", "auto"].indexOf(savedTheme) !== -1) {
      applyTheme(savedTheme);
    } else {
      // Sync visual state to the current admin-supplied mode (default "auto").
      // Map admin force-* → unified dark/light for visual highlight.
      const adminMode = document.body.dataset.viewerThemeMode || "auto";
      const cur = adminMode === "force-dark" ? "dark"
        : adminMode === "force-light" ? "light"
        : "auto";
      themeBtns.forEach((b) => {
        const on = b.dataset.themeChoice === cur;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-checked", on ? "true" : "false");
      });
    }
    const savedLang = safeRead(LANG_KEY);
    if (isLangForced()) {
      applyLang(forcedLangValue());
    } else if (savedLang) {
      applyLang(savedLang);
    } else {
      // Sync visual to current i18next lang.
      const curLang = (window.i18next && window.i18next.language) || "zh";
      const norm = curLang.split("-")[0];
      langBtns.forEach((b) => {
        const on = b.dataset.langChoice === norm;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-checked", on ? "true" : "false");
      });
    }

    // Cross-tab sync — admin switcher in another tab flips this one's
    // active segment + applies the theme.
    window.addEventListener("storage", (e) => {
      if (e.key !== THEME_KEY) return;
      if (_isViewerThemeForced()) {
        window.applyViewerTheme(_adminThemeMode());
        syncOverrideControlVisibility();
        return;
      }
      const newMode = safeRead(THEME_KEY) || "auto";
      applyTheme(newMode);
    });
  })();

  _renderPollPane();
  window.addEventListener("viewer-poll-state", (event) => {
    _applyPollState(event.detail || {});
  });

  if (elements.userFontSelect) {
    elements.userFontSelect.addEventListener("change", updatePreview);
  }

  // ── Effects System (dynamically loaded from .dme files) ───────────────────

  // 2026-05-17 design v3-r10: per-effect parameter cards.
  // Spec mirrors viewer.jsx in the design bundle — { key, label, value,
  // unit, min, max } per param. step is derived (1 when max > 10, 0.1
  // otherwise) to match the design.
  const EFFECT_PARAM_SPEC = {
    glow:    { params: [
      { key: "brightness", labelKey: "fxParamBrightness",       value: 80,  unit: "%",   min: 20,  max: 100 },
      { key: "spread",     labelKey: "fxParamSpread",       value: 12,  unit: "px",  min: 4,   max: 32 },
    ]},
    blink:   { params: [
      { key: "rate",       labelKey: "fxParamRate",       value: 3,   unit: "Hz",  min: 1,   max: 10 },
      { key: "minOpacity", labelKey: "fxParamMinOpacity", value: 20,  unit: "%",   min: 0,   max: 80 },
    ]},
    bounce:  { params: [
      { key: "height",     labelKey: "fxParamHeight",       value: 16,  unit: "px",  min: 4,   max: 40 },
      { key: "rate",       labelKey: "fxParamRate",       value: 2,   unit: "Hz",  min: 1,   max: 6 },
    ]},
    rainbow: { params: [
      { key: "speed",      labelKey: "fxParamSpeed",       value: 2,   unit: "s",   min: 0.5, max: 8 },
      { key: "saturation", labelKey: "fxParamSaturation",     value: 90,  unit: "%",   min: 30,  max: 100 },
    ]},
    shake:   { params: [
      { key: "strength",   labelKey: "fxParamStrength",       value: 4,   unit: "px",  min: 1,   max: 12 },
      { key: "rate",       labelKey: "fxParamRate",       value: 8,   unit: "Hz",  min: 2,   max: 20 },
    ]},
    spin:    { params: [
      { key: "speed",      labelKey: "fxParamSpeed",       value: 1,   unit: "s", unitKey: "fxUnitPerTurn", min: 0.3, max: 4 },
    ]},
    wave:    { params: [
      { key: "amplitude",  labelKey: "fxParamAmplitude",       value: 8,   unit: "px",  min: 2,   max: 24 },
      { key: "wavelength", labelKey: "fxParamWavelength",       value: 40,  unit: "px",  min: 20,  max: 80 },
    ]},
    zoom:    { params: [
      { key: "maxScale",   labelKey: "fxParamMaxScale",   value: 1.5, unit: "x",   min: 1.1, max: 3 },
      { key: "rate",       labelKey: "fxParamRate",       value: 1,   unit: "Hz",  min: 0.5, max: 4 },
    ]},
  };

  // 內建效果有翻譯；自訂的 .dme 沒有，就用它自己的 label，再不然用名稱。
  const _effectName = (eff) => {
    const key = "effect_" + eff;
    const text = ServerI18n.t(key);
    if (text !== key) return text;
    const def = (_effectDefs || []).find((d) => d.name === eff);
    return (def && def.label) || eff;
  };
  const _paramUnit = (p) => (p.unitKey ? ServerI18n.t(p.unitKey) : p.unit);

  function _refreshParamsPanel() {
    const panel = elements.effectParamsPanel;
    if (!panel) return;
    panel.innerHTML = "";
    const selected = Object.keys(selectedEffects);
    if (selected.length === 0) {
      panel.hidden = true;
      return;
    }
    panel.hidden = false;
    selected.forEach((eff) => {
      const spec = EFFECT_PARAM_SPEC[eff];
      if (!spec) return; // unknown effect — no card
      const card = document.createElement("div");
      card.className = "viewer-effect-params-card";
      card.dataset.effect = eff;

      const heading = document.createElement("div");
      heading.className = "viewer-effect-params-card__title";
      heading.textContent = "● " + _effectName(eff);
      card.appendChild(heading);

      const grid = document.createElement("div");
      grid.className = "viewer-effect-params-card__grid";
      if (spec.params.length === 1) grid.classList.add("is-single");

      spec.params.forEach((p) => {
        const row = document.createElement("div");
        row.className = "viewer-effect-params-card__row";

        const head = document.createElement("div");
        head.className = "viewer-effect-params-card__row-head";
        const lbl = document.createElement("span");
        lbl.className = "viewer-effect-params-card__label";
        lbl.textContent = ServerI18n.t(p.labelKey);
        const valSpan = document.createElement("span");
        valSpan.className = "viewer-effect-params-card__value";
        const currentVal = selectedEffects[eff][p.key] ?? p.value;
        valSpan.textContent = currentVal + _paramUnit(p);
        head.appendChild(lbl);
        head.appendChild(valSpan);
        row.appendChild(head);

        const slider = document.createElement("input");
        slider.type = "range";
        slider.min = p.min;
        slider.max = p.max;
        slider.step = p.max > 10 ? 1 : 0.1;
        slider.value = currentVal;
        slider.className = "viewer-effect-params-card__slider";
        slider.setAttribute("aria-label", _effectName(eff) + " " + ServerI18n.t(p.labelKey));
        slider.addEventListener("input", () => {
          const num = Number(slider.value);
          if (!selectedEffects[eff]) return;
          selectedEffects[eff][p.key] = num;
          valSpan.textContent = num + _paramUnit(p);
          _applyEffectParamsToPreview();
        });
        row.appendChild(slider);
        grid.appendChild(row);
      });

      card.appendChild(grid);
      panel.appendChild(card);
    });
    _applyEffectParamsToPreview();
  }

  function _applyEffectParamsToPreview() {
    // Thread param values into CSS custom properties on the preview text
    // so the marquee animations (vp-* keyframes) reflect them live.
    const txt = elements.previewText;
    if (!txt) return;
    const row = document.querySelector(".viewer-preview-row");
    Object.keys(selectedEffects).forEach((eff) => {
      const p = selectedEffects[eff];
      switch (eff) {
        case "glow":
          // glow stays inline-style — updatePreview() reads it.
          break;
        case "blink":
          if (p.rate)       txt.style.setProperty("--vp-blink-duration", (1 / p.rate) + "s");
          if (p.minOpacity != null) txt.style.setProperty("--vp-blink-min", (p.minOpacity / 100));
          break;
        case "bounce":
          if (p.height)     txt.style.setProperty("--vp-bounce-height", `-${p.height}px`);
          if (p.rate)       txt.style.setProperty("--vp-bounce-duration", (1 / p.rate) + "s");
          break;
        case "rainbow":
          if (p.speed)      txt.style.setProperty("--vp-rainbow-duration", p.speed + "s");
          if (p.saturation != null) txt.style.setProperty("--vp-rainbow-sat", (p.saturation / 100));
          break;
        case "shake":
          if (p.strength)   txt.style.setProperty("--vp-shake-strength", p.strength + "px");
          if (p.rate)       txt.style.setProperty("--vp-shake-duration", (1 / p.rate) + "s");
          break;
        case "spin":
          if (p.speed)      txt.style.setProperty("--vp-spin-duration", p.speed + "s");
          break;
        case "wave":
          if (p.amplitude)  txt.style.setProperty("--vp-wave-amplitude", p.amplitude + "px");
          // wavelength affects horizontal stepping — left as token for now
          if (p.wavelength) txt.style.setProperty("--vp-wave-length", p.wavelength + "px");
          break;
        case "zoom":
          if (p.maxScale)   txt.style.setProperty("--vp-zoom-max", String(p.maxScale));
          if (p.rate)       txt.style.setProperty("--vp-zoom-duration", (1 / p.rate) + "s");
          break;
      }
    });
    // Re-run updatePreview so glow textShadow tracks color + selection.
    updatePreview();
  }

  function _buildEffectButtons(effects) {
    if (!elements.effectButtons) return;
    elements.effectButtons.innerHTML = "";
    if (elements.effectsTotal) {
      elements.effectsTotal.textContent = String(effects.length);
    }

    effects.forEach((eff) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.dataset.effectName = eff.name;
      btn.className = "effect-btn viewer-chip";
      btn.title = eff.description || "";
      var label = _effectName(eff.name);
      // 設計稿 05 · V2：效果是純文字 pill，選中＝主色填滿。
      // 原本前綴的 ○/● 小圓點是多餘的第二套狀態指示，移除。
      btn.textContent = label;
      btn.setAttribute("aria-pressed", "false");
      btn.addEventListener("click", () => {
        if (selectedEffects[eff.name]) {
          delete selectedEffects[eff.name];
          btn.classList.remove("effect-btn--active", "is-active");
          btn.setAttribute("aria-pressed", "false");
        } else {
          const defaults = {};
          for (const [k, v] of Object.entries(eff.params || {})) defaults[k] = v.default;
          // Overlay design v3-r10 param defaults for the 8 named effects
          // so the rendered card matches the design canvas.
          const spec = EFFECT_PARAM_SPEC[eff.name];
          if (spec) {
            spec.params.forEach((p) => { defaults[p.key] = p.value; });
          }
          selectedEffects[eff.name] = defaults;
          btn.classList.add("effect-btn--active", "is-active");
          btn.setAttribute("aria-pressed", "true");
        }
        _refreshParamsPanel();
        updatePreview();
      });
      elements.effectButtons.appendChild(btn);
    });

    if (effects.length === 0) {
      elements.effectButtons.innerHTML = `<span class="viewer-field-label">${ServerI18n.t("noEffectsAvailable")}</span>`;
    }
  }

  async function loadEffects() {
    try {
      const res = await fetch("/effects");
      if (!res.ok) return;
      const data = await res.json();
      _effectDefs = data.effects || [];
      _buildEffectButtons(_effectDefs);
    } catch (e) {
      console.warn("[Effects] Failed to load effects:", e.message);
      if (elements.effectButtons) {
        elements.effectButtons.innerHTML = `<span class="text-xs text-slate-400">${ServerI18n.t("failedToLoad")}</span>`;
      }
    }
  }

  loadEffects();

  // 切換語言後，由程式寫進畫面的字（不是 data-i18n 屬性）要重畫一次，
  // 不然要等下一輪輪詢，效果按鈕與參數卡則永遠不會換。
  document.addEventListener("i18n:changed", () => {
    if (elements.effectButtons) {
      elements.effectButtons.querySelectorAll("[data-effect-name]").forEach((btn) => {
        btn.textContent = _effectName(btn.dataset.effectName);
      });
    }
    _refreshParamsPanel();
    _renderPollPane();
    if (_displayState) updateDisplayState(_displayState);
    else updateOverlayUI(_lastOverlayCount);
    _refreshSendButtonGate();
  });

  // Theme selector removed from viewer — per design brief, theme packs are
  // admin-only. Active theme is applied server-side; viewer just fires text.

  // --- Send Button Loading State ---

  function _renderSendButton() {
    if (!elements.btnSend) return;
    const onCooldown = _cooldownEnd > Date.now();
    const input = elements.danmuText;
    elements.btnSend.disabled = _sendPending || onCooldown || !_overlayOnline || _displayState?.stopped || _displayState?.rehearsal || input.disabled || !input.value.trim();
    elements.btnSend.setAttribute("aria-busy", String(_sendPending));
    if (!onCooldown && elements.btnSendText) {
      elements.btnSendText.textContent = ServerI18n.t(_sendPending ? "sending" : "fireDanmu");
    }
    if (elements.btnSendIcon) elements.btnSendIcon.classList.toggle("hidden", _sendPending || onCooldown);
    if (elements.btnSendSpinner) elements.btnSendSpinner.classList.toggle("hidden", !_sendPending);
  }

  // Refresh readiness and its explanation after input, cooldown or overlay changes.
  function _refreshSendButtonGate() {
    if (!elements.btnSend) return;
    _renderSendButton();
    if (!_overlayOnline) {
      elements.btnSend.dataset.state = "offline";
      // 設計稿 05 · V4：大螢幕未開時不再出紅色警語橫幅。畫面上只留
      // 一顆灰狀態 chip、一張說明卡，以及送出列下方的一行說明——
      // 三處狀態收成一處是這一輪的重點。送出鍵維持箭頭、轉灰即可。
      _setSendbarHint(ServerI18n.t("viewerOfflineHint"), "offline");
      _setSendbarStatusRow("");
      return;
    }
    if (elements.btnSend.dataset.state === "offline") delete elements.btnSend.dataset.state;
    if (_cooldownEnd <= Date.now()) {
      // 暫停時上面的說明卡已經講了「會排隊」，送出列下方不再重複一次。
      _setSendbarHint(ServerI18n.t("sendbarHint"), "");
      _setSendbarStatusRow("");
    }
  }

  // ── Design v3-r10: sendbar inline status + 3s post-fire cooldown ────
  // Replaces the generic toast for "sent / blocked / cooldown" while
  // keeping the toast as fallback for rare states (network error, queue).
  // State vars (_cooldownEnd / _cooldownTimer / _bannerTimer)
  // are declared above so the gate refresh doesn't TDZ.

  function _resolveSendbarHint() {
    if (!elements.sendbarHint) {
      elements.sendbarHint = document.querySelector(".viewer-sendbar-meta > [data-i18n='sendbarHint']");
    }
    return elements.sendbarHint;
  }

  function _setSendbarHint(text, state) {
    const hint = _resolveSendbarHint();
    if (!hint) return;
    hint.textContent = text;
    hint.dataset.state = state || "";
  }

  // Persistent status row above the sendbar pill (2026-07-07 uiux polish
  // B2/B4). Unlike _showBanner (auto-clears) or the FIRE button label
  // (limited width — long copy squeezes the input), this row exists so
  // status copy never crowds out the input's placeholder and stays
  // visible until the caller explicitly clears it.
  function _setSendbarStatusRow(text) {
    if (!elements.sendbarStatusRow) return;
    if (!text) {
      elements.sendbarStatusRow.hidden = true;
      elements.sendbarStatusRow.textContent = "";
      return;
    }
    elements.sendbarStatusRow.hidden = false;
    elements.sendbarStatusRow.textContent = text;
  }

  function _clearBanner() {
    if (!elements.sendStatusBanner) return;
    elements.sendStatusBanner.hidden = true;
    elements.sendStatusBanner.classList.remove("is-sent", "is-blocked", "is-queued");
    elements.sendStatusBanner.textContent = "";
  }

  function _showBanner(kind, msg) {
    if (!elements.sendStatusBanner) {
      showToast(msg, kind === "sent");
      return;
    }
    if (_bannerTimer) { clearTimeout(_bannerTimer); _bannerTimer = null; }
    elements.sendStatusBanner.hidden = false;
    elements.sendStatusBanner.classList.remove("is-sent", "is-blocked", "is-queued");
    elements.sendStatusBanner.classList.add(kind === "queued" ? "is-queued" : kind === "sent" ? "is-sent" : "is-blocked");
    elements.sendStatusBanner.textContent = msg;
    _bannerTimer = setTimeout(_clearBanner, kind === "sent" ? 1800 : 2400);
  }

  function _tickCooldown() {
    const left = (_cooldownEnd - Date.now()) / 1000;
    if (left <= 0) {
      _cooldownEnd = 0;
      if (_cooldownTimer) { clearInterval(_cooldownTimer); _cooldownTimer = null; }
      // 每次取當下語言的字：開機時記下的那句在切換語言後就不對了。
      if (elements.danmuText) elements.danmuText.placeholder = ServerI18n.t("placeholder");
      if (elements.btnSendText) elements.btnSendText.textContent = ServerI18n.t("fireDanmu");
      if (elements.btnSendIcon) elements.btnSendIcon.classList.remove("hidden");
      if (elements.btnSend) elements.btnSend.classList.remove("is-cooldown");
      _setSendbarHint(ServerI18n.t("sendbarHint"), "");
      _refreshSendButtonGate();
      return;
    }
    const fmt = left.toFixed(1);
    // 設計稿 05 · V5：送出鍵在冷卻時整顆變成倒數（整數秒 ＋ 環形進度），
    // 不是把 "3.0s" 塞進原本的文字槽。
    if (elements.btnSend) {
      elements.btnSend.classList.add("is-cooldown");
      const cd = elements.btnSend.querySelector("[data-cooldown-count]");
      if (cd) cd.textContent = String(Math.ceil(left));
      const total = _cooldownTotalMs > 0 ? _cooldownTotalMs : 3000;
      elements.btnSend.style.setProperty(
        "--viewer-cooldown-progress",
        String(Math.max(0, Math.min(1, (left * 1000) / total))),
      );
    }
    if (elements.btnSendText) elements.btnSendText.textContent = `${fmt}s`;
    if (elements.btnSendIcon) elements.btnSendIcon.classList.add("hidden");
    if (elements.danmuText) elements.danmuText.placeholder = ServerI18n.t("placeholderCooldown").replace("{n}", fmt);
    // 「送太快了」只在真的被限流時才說。送出成功後的例行冷卻沿用呼叫端已經
    // 放上去的提示：原本這裡每 0.1 秒都把它蓋成「送太快了」，於是觀眾剛看到
    // 「已送上螢幕」就被告知自己送太快。
    if (_cooldownThrottled) _setSendbarHint(ServerI18n.t("hintCooldown"), "cooldown");
    if (elements.btnSend) elements.btnSend.disabled = true;
  }

  // throttled：這次冷卻是伺服器限流（429）造成的，不是送出成功後的例行間隔。
  function _startCooldown(ms, throttled) {
    _cooldownThrottled = !!throttled;
    _cooldownTotalMs = Math.max(0, ms);
    _cooldownEnd = Date.now() + Math.max(0, ms);
    if (_cooldownTimer) clearInterval(_cooldownTimer);
    _cooldownTimer = setInterval(_tickCooldown, 100);
    _tickCooldown();
  }

  // Admin-configurable. Falls back to 3s mock if setting not provided
  // (older server / first boot before /get_settings returns).
  function _resolveCooldownMs() {
    try {
      const setting = currentSettings && currentSettings.ViewerFireCooldownSec;
      if (Array.isArray(setting) && setting[0]) {
        const sec = parseFloat(setting[1]);
        if (Number.isFinite(sec) && sec >= 0) return Math.round(sec * 1000);
      }
    } catch (_) {}
    return 3000;
  }

  // Send Danmu
  elements.btnSend.addEventListener("click", async () => {
    if (_sendPending) return;
    const text = elements.danmuText.value.trim();
    if (!text) {
      showToast(ServerI18n.t("pleaseEnterText"), false);
      return;
    }

    const submittedRevision = _draftRevision;
    _clearBanner();
    _sendPending = true;
    _renderSendButton();

    try {
      // Check blacklist first
      const isBlocked = await checkTextAgainstBlacklist(text);
      if (isBlocked) {
        showBlacklistWarningModal(ServerI18n.t("blacklistBlocked"));
        // Design v3-r10: surface blocked status in the sendbar banner too,
        // so the user gets visible feedback even when the modal is dismissed.
        _showBanner("blocked", ServerI18n.t("bannerBlocked"));
        _setSendbarHint(ServerI18n.t("hintBlocked"), "blocked");
        return;
      }

      // Nickname from localStorage
      const nicknameInput = document.getElementById("nicknameInput");
      const nickname = nicknameInput ? nicknameInput.value.trim() : null;
      if (nicknameInput && nickname) {
        try { localStorage.setItem("danmu_nickname", nickname); } catch (_) { }
      }

      // Layout mode
      // 位置那組收起來（鎖住，或允許清單裡觀眾頁能選的不到兩種）時不送，
      // 讓伺服器用後台的預設——預設可能是觀眾頁沒有按鈕的 float／rise。
      const layoutSelect = document.getElementById("layoutSelect");
      const layoutGroup = document.getElementById("layoutControl");
      const layout = layoutSelect && !(layoutGroup && layoutGroup.hidden) ? layoutSelect.value : null;

      const payload = {
        text: text,
        color: elements.colorInput ? elements.colorInput.value : null,
        size: elements.sizeInput ? parseInt(elements.sizeInput.value) : null,
        speed: elements.speedRange ? parseFloat(elements.speedRange.value) : null,
        opacity: elements.opacityRange
          ? parseInt(elements.opacityRange.value)
          : null,
        font:
          elements.userFontSelect && elements.userFontSelect.value
            ? elements.userFontSelect.value
            : null,
        effects: Object.entries(selectedEffects).map(([name, params]) => ({ name, params })),
        fingerprint: clientFingerprint,
        nickname: nickname || undefined,
        layout: layout || undefined,
      };

      const body = JSON.stringify(payload);
      const question = !!ask?.checked && !board?.hidden;
      if (!pendingDraft || pendingDraft.body !== body || pendingDraft.question !== question) {
        const bytes = crypto.getRandomValues(new Uint8Array(16));
        pendingDraft = {body, question, id:Array.from(bytes,b=>b.toString(16).padStart(2,"0")).join("")};
      }
      const response = await fetch("/fire", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Submission-Id": pendingDraft.id,
          ...(question ? {"X-Question":"1"} : {}),
        },
        body,
      });
      let responseData = {};
      try {
        responseData = await response.json();
      } catch (_) {
        responseData = {};
      }

      if (response.ok) {
        const status = (responseData && responseData.status) || "sent";
        const accepted = status === "sent" || status === "queued";
        if (accepted || status === "queued_for_review") pendingDraft = null;

        // Typing stays available during the request. Clear and dismiss the
        // mobile keyboard only if the viewer is still on the submitted draft.
        if ((accepted || status === "queued_for_review") && _draftRevision === submittedRevision) {
          elements.danmuText.value = "";
          elements.danmuText.dispatchEvent(new Event("input", { bubbles: true }));
          if (window.matchMedia && window.matchMedia("(pointer: coarse)").matches) {
            elements.danmuText.blur();
          }
        }
        if (accepted) {
          // Design v3-r10: inline banner + admin-configurable cooldown
          // (ViewerFireCooldownSec, default 3s) after successful fire.
          const feedbackKey = status === "queued"
            ? (responseData?.reason === "broadcast_standby" ? "broadcastStandbyQueued" : "onscreenFullQueued")
            : "bannerSent";
          _showBanner(status === "queued" ? "queued" : "sent", ServerI18n.t(feedbackKey));
          if (responseData.receipt && !elements.danmuText.value) confirmReceipt(responseData.receipt, _draftRevision);
          if (ask) ask.checked = false;
          updateQuestions();
          if (status === "sent") {
            document.dispatchEvent(new CustomEvent("viewer-sent", {
              detail: { text: payload.text, color: payload.color },
            }));
          }
          // 詳細原因留在橫幅，字數旁只保留簡短狀態，避免送出列突然增高。
          _setSendbarHint(ServerI18n.t(status === "queued" ? "deliveryStatus_queued" : "sendbarHint"),
            status === "queued" ? "queued" : "");
          _startCooldown(_resolveCooldownMs());
          try {
            if (window.ViewerStates && document.body.dataset.viewerState === "ratelimit") {
              window.ViewerStates.hide();
            }
          } catch (_) {}
        } else if (status === "queued_for_review") {
          // 用 role=status 提示待審，送出列會立刻開始冷卻倒數。
          _showBanner("queued", ServerI18n.t("viewerQueuedForReview"));
          if (responseData.receipt && !elements.danmuText.value) confirmReceipt(responseData.receipt, _draftRevision);
          if (ask) ask.checked = false;
          _startCooldown(_resolveCooldownMs());
        }

        // Server-driven thank-you: only show when /fire explicitly confirms
        // this message was accepted as a poll vote.
        try {
          const vote = responseData && responseData.poll_vote;
          if (vote && vote.accepted === true) {
            // 2026-07-07 uiux polish B8: immediate selected-state feedback
            // on the option itself (border + ✓ + "已投出"), instead of
            // waiting for the thank-you card. Product rule stays intact —
            // never render vote counts/percentages here, just confirmation.
            _markPollOptionVoted(vote.key);
            if (window.ViewerStates) {
              window.ViewerStates.showThankYou({
                question: vote.question || window._lastPollQuestion || ServerI18n.t("viewerActivePoll"),
                choice: vote.key || "",
                fp: clientFingerprint,
              });
            }
          }
        } catch (_) { }
      } else {
        if (response.status === 429) {
          const retryAfterHeader = response.headers.get("Retry-After");
          const retryAfter = Number.parseInt(retryAfterHeader || "0", 10);
          // Design v3-r10: amber cooldown banner first; full-screen
          // ViewerStates only when server says retryAfter > 3s (long wait).
          if (Number.isFinite(retryAfter) && retryAfter > 0 && retryAfter <= 3) {
            _startCooldown(retryAfter * 1000, true);
          } else if (window.ViewerStates && typeof window.ViewerStates.showRateLimited === "function") {
            window.ViewerStates.showRateLimited({
              retryAfter: Number.isFinite(retryAfter) ? retryAfter : 0,
            });
          } else {
            showToast(ServerI18n.t("hintCooldown"), false);
          }
          return;
        }
        let message = ServerI18n.t("failedToSend");
        try {
          const data = responseData || {};
          if (data.status === "dropped" && data.reason === "full") {
            message = ServerI18n.t("onscreenFullDropped");
            // 2026-07-07 uiux polish B4: persistent sendbar status row
            // instead of a one-shot toast — stays until next input attempt
            // so the viewer doesn't miss why the message never appeared.
            _setSendbarStatusRow(message);
            return;
          } else if (data.status === "rejected" && data.reason === "queue_full") {
            message = ServerI18n.t("queueFullTryLater");
            _setSendbarStatusRow(message);
            return;
          } else if (data.reason === "image_not_allowed") {
            // 外部圖片沒開放，或網站／格式不在允許範圍（伺服器判斷）。
            message = ServerI18n.t("viewerImageNotAllowed");
          } else {
            message = (typeof data.error === "string" ? data.error : data.error?.message) || message;
          }
          // P3 ViewerBanned: 403 with banned/blocked reason → show banned
          // state instead of just a toast.
          if (response.status === 403 && window.ViewerStates) {
            const lower = String(message).toLowerCase();
            if (lower.indexOf("ban") !== -1 || lower.indexOf("block") !== -1
                || message.indexOf("禁言") !== -1 || message.indexOf("封鎖") !== -1) {
              window.ViewerStates.showBanned({
                fp: clientFingerprint,
                reason: message,
              });
              return;
            }
          }
        } catch (_) { }
        _showBanner("blocked", message);
      }
    } catch (error) {
      console.error("Error:", error);
      _showBanner("blocked", ServerI18n.t(pendingDraft ? "stageRetry" : "networkError"));
    } finally {
      _sendPending = false;
      _renderSendButton();
    }
  });

  // --- Connection Status UI ---
  // Dot lives inside a viewer-conn-chip; target it by the state-bearing class,
  // not by `.connection-dot` (the base class was dropped in the 2-col hero).
  function _resetDotState(dot) {
    if (!dot) return;
    dot.classList.remove(
      "connection-dot--connected",
      "connection-dot--connecting",
      "connection-dot--disconnected",
      "connection-dot--failed",
      "connection-dot--live",
    );
  }

  function updateConnectionUI(state) {
    if (!elements.connectionStatus) return;
    const dot = elements.connectionStatus.querySelector("[class*='connection-dot--']") ||
                elements.connectionStatus.querySelector(".viewer-conn-chip-dot") ||
                elements.connectionStatus.querySelector(".connection-dot");
    if (!dot || !elements.connectionLabel) return;

    _resetDotState(dot);
    switch (state) {
      case "connected":
        dot.classList.add("connection-dot--connected");
        elements.connectionLabel.textContent = ServerI18n.t("connected");
        break;
      case "connecting":
        dot.classList.add("connection-dot--connecting");
        elements.connectionLabel.textContent = ServerI18n.t("connecting");
        break;
      case "disconnected":
        dot.classList.add("connection-dot--disconnected");
        elements.connectionLabel.textContent = ServerI18n.t("disconnected");
        break;
    }
    // 2026-05-18 design v4-r5: pop the offline banner when the WS drops
    // mid-session. It auto-clears once we transition back to "connected".
    _syncOfflineBanner(state);
  }

  // ── Offline banner (design v4-r5 ErrorViewerOffline) ────────────────
  // Mounted lazily when state !== "connected" for the first time.
  // After 60 s continuously offline, escalates to the extended-offline
  // modal card (design v4-r6 ViewerExtendedOffline) — bigger card with
  // queued message preview + force-reconnect CTA.
  let _offlineBackoff = 5;
  let _offlineRetryAt = 0;
  let _offlineTimer = null;
  let _offlineBannerEl = null;
  let _offlineSince = 0;
  let _extendedOfflineEl = null;

  function _ensureOfflineBanner() {
    if (_offlineBannerEl && document.body.contains(_offlineBannerEl)) return _offlineBannerEl;
    const el = document.createElement("div");
    el.className = "admin-offline-banner";
    el.innerHTML = `
      <div class="admin-offline-banner__head">
        <span class="admin-offline-banner__dot"></span>
        <span class="admin-offline-banner__title">${ServerI18n.t("offlineBannerTitle")}</span>
      </div>
      <div class="admin-offline-banner__meta" data-offline-meta></div>
      <div class="admin-offline-banner__progress"><div class="admin-offline-banner__progress-fill" data-offline-fill></div></div>`;
    document.body.appendChild(el);
    _offlineBannerEl = el;
    return el;
  }

  function _removeOfflineBanner() {
    if (_offlineBannerEl && _offlineBannerEl.parentNode) {
      _offlineBannerEl.parentNode.removeChild(_offlineBannerEl);
    }
    _offlineBannerEl = null;
    _removeExtendedOffline();
    _offlineSince = 0;
    if (_offlineTimer) { clearInterval(_offlineTimer); _offlineTimer = null; }
  }

  function _removeExtendedOffline() {
    if (_extendedOfflineEl && _extendedOfflineEl.parentNode) {
      _extendedOfflineEl.parentNode.removeChild(_extendedOfflineEl);
    }
    _extendedOfflineEl = null;
  }

  function _fmtOfflineDuration(ms) {
    const s = Math.floor(ms / 1000);
    const m = Math.floor(s / 60);
    const r = s % 60;
    if (m === 0) return ServerI18n.t("durSeconds", { s });
    return ServerI18n.t("durMinSec", { m, s: String(r).padStart(2, "0") });
  }

  function _ensureExtendedOffline() {
    if (_extendedOfflineEl && document.body.contains(_extendedOfflineEl)) return _extendedOfflineEl;
    const el = document.createElement("div");
    el.className = "admin-eoff";
    el.innerHTML = `
      <div class="admin-eoff__card">
        <div class="admin-eoff__icon" aria-hidden="true"><svg viewBox="0 0 256 256" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"><path d="M48 40 208 216M25.94 98.49a152 152 0 0 1 49.6-29.82M230.06 98.49A151.6 151.6 0 0 0 106 59.2M60.4 132.43a104 104 0 0 1 49.9-24.53M195.6 132.43a103.8 103.8 0 0 0-28.94-17.91M94.4 166.37a56 56 0 0 1 67.2 0"/><circle cx="128" cy="200" r="4"/></svg></div>
        <div class="admin-eoff__title">${ServerI18n.t("eoffTitle")}</div>
        <div class="admin-eoff__sub" data-eoff-sub></div>
        <div class="admin-eoff__desc">${ServerI18n.t("eoffDesc")}</div>
        <div class="admin-eoff__queue" data-eoff-queue hidden>
          <div class="admin-eoff__queue-label" data-eoff-queue-label></div>
          <div class="admin-eoff__queue-text" data-eoff-queue-text></div>
          <div class="admin-eoff__queue-foot">${ServerI18n.t("eoffDraftFoot")}</div>
        </div>
        <button type="button" class="admin-eoff__retry" data-eoff-retry>${ServerI18n.t("eoffRetry")}</button>
        <a class="admin-eoff__home" href="/">${ServerI18n.t("eoffHome")}</a>
      </div>`;
    document.body.appendChild(el);
    _extendedOfflineEl = el;
    el.querySelector("[data-eoff-retry]")?.addEventListener("click", () => {
      // Re-trigger WS reconnect by jiggling backoff to 0.
      _offlineBackoff = 0;
      _offlineRetryAt = Date.now();
      try { if (typeof connectWebSocket === "function") connectWebSocket(); } catch (_) {}
    });
    return el;
  }

  // 2026-07-07 uiux polish B3: brief "reconnected" confirmation once the
  // offline banner clears. Only fires when we were actually showing the
  // offline banner (i.e. a real disconnect happened, not on first load).
  let _reconnectedToastEl = null;
  let _reconnectedToastTimer = null;

  function _showReconnectedToast() {
    if (_reconnectedToastTimer) { clearTimeout(_reconnectedToastTimer); _reconnectedToastTimer = null; }
    if (!_reconnectedToastEl || !document.body.contains(_reconnectedToastEl)) {
      const el = document.createElement("div");
      el.className = "viewer-reconnected-toast";
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      el.textContent = ServerI18n.t("viewerReconnected");
      document.body.appendChild(el);
      _reconnectedToastEl = el;
    }
    _reconnectedToastTimer = setTimeout(() => {
      if (_reconnectedToastEl && _reconnectedToastEl.parentNode) {
        _reconnectedToastEl.parentNode.removeChild(_reconnectedToastEl);
      }
      _reconnectedToastEl = null;
      _reconnectedToastTimer = null;
    }, 2000);
  }

  function _syncOfflineBanner(state) {
    if (state === "connected") {
      const wasOffline = !!(_offlineBannerEl && document.body.contains(_offlineBannerEl));
      _removeOfflineBanner();
      _offlineBackoff = 5;
      if (wasOffline) _showReconnectedToast();
      return;
    }
    if (state !== "disconnected") return;
    if (!_offlineSince) _offlineSince = Date.now();
    const el = _ensureOfflineBanner();
    _offlineRetryAt = Date.now() + _offlineBackoff * 1000;
    if (_offlineTimer) clearInterval(_offlineTimer);
    _offlineTimer = setInterval(() => {
      if (!_offlineBannerEl || !document.body.contains(_offlineBannerEl)) {
        clearInterval(_offlineTimer); _offlineTimer = null; return;
      }
      const meta = el.querySelector("[data-offline-meta]");
      const fill = el.querySelector("[data-offline-fill]");
      const left = Math.max(0, (_offlineRetryAt - Date.now()) / 1000);
      const total = _offlineBackoff;
      const pct = Math.min(100, ((total - left) / total) * 100);
      // 2026-10-29：這裡算的是**輸入框裡的草稿**，不是被伺服器接受的佇列。
      // 以前標成「已排隊 N 則訊息」——「排隊」在這個產品裡有明確意義
      // （已進待顯示佇列、等著上屏），把還沒送出的草稿說成已排隊，
      // 觀眾會以為伺服器已經收到。文案改成「未送出草稿」，並走 i18n
      // （原本是硬編中文，其他語言直接看到 key 名）。
      const draftText = (elements.danmuText && elements.danmuText.value.trim()) || "";
      const draftCount = draftText ? 1 : 0;
      if (meta) {
        meta.textContent = ServerI18n.t("offlineMetaReconnecting", { sec: left.toFixed(1), n: draftCount });
      }
      if (fill) fill.style.width = pct + "%";
      if (left <= 0) {
        // Bump backoff for the next cycle (capped). main.js's existing
        // reconnect loop will attempt on its own schedule — we just keep
        // the visible countdown in sync.
        _offlineBackoff = Math.min(30, _offlineBackoff + 5);
        _offlineRetryAt = Date.now() + _offlineBackoff * 1000;
      }

      // 2026-05-18 design v4-r6: escalate to extended-offline modal once
      // we've been offline > 60 s. The modal sits on top of the banner —
      // banner keeps showing the retry-countdown.
      const offlineDur = Date.now() - _offlineSince;
      if (offlineDur >= 60000) {
        const card = _ensureExtendedOffline();
        const sub = card.querySelector("[data-eoff-sub]");
        const queueBox = card.querySelector("[data-eoff-queue]");
        const queueText = card.querySelector("[data-eoff-queue-text]");
        if (sub) sub.textContent = ServerI18n.t("eoffOffline", { d: _fmtOfflineDuration(offlineDur) });
        if (queueBox) {
          const draftLabel = card.querySelector("[data-eoff-queue-label]");
          queueBox.hidden = !draftText;
          if (draftText && queueText) queueText.textContent = draftText;
          if (draftLabel) draftLabel.textContent = ServerI18n.t("eoffDraftLabel", { n: draftCount });
        }
      }
    }, 250);
  }

  // --- Overlay Status Polling ---
  function updateDisplayState(state) {
    if (!state || !["live", "standby"].includes(state.mode)) return;
    _displayState = state;
    if (board) {
      board.hidden = !state.questions || !!state.stopped || !!state.rehearsal;
      if (board.hidden) { board.open=false; liked.clear(); if (ask) ask.checked=false; }
      else updateQuestions();
    }
    if (elements.overlayStatus) elements.overlayStatus.dataset.displayMode = state.mode;
    const card = document.querySelector("[data-viewer-display-wait]");
    const title = document.querySelector("[data-display-wait-title]");
    if (card) card.hidden = !(state.mode === "standby" && state.overlay_count > 0);
    if (title) title.textContent = ServerI18n.t(
      state.session_status === "live" ? "viewerDisplayPaused" : "viewerDisplayNotStarted"
    );
    const closed = state.stopped || state.rehearsal;
    if (closed && title) title.textContent = ServerI18n.t(state.stopped ? "stageStopped" : "stageRehearsal");
    const note = card?.querySelector(".viewer-screenoff-card-body");
    if (note) note.textContent = ServerI18n.t(closed ? "stagePausedBody" : "viewerDisplayWaitBody");
    updateOverlayUI(state.overlay_count || 0);
    _refreshSendButtonGate();
  }

  function updateOverlayUI(count) {
    // Track online state for the FIRE button gate (design v3-r10:
    // 觀眾在 overlay 未連線時不能送出, 避免訊息石沉大海).
    const wasOnline = _overlayOnline;
    _lastOverlayCount = count;
    _overlayOnline = count > 0;
    if (elements.overlayStatus) elements.overlayStatus.dataset.connected = String(_overlayOnline);
    if (wasOnline !== _overlayOnline) _refreshSendButtonGate();

    if (!elements.overlayStatus || !elements.overlayLabel) return;
    const dot = elements.overlayStatus.querySelector("[class*='connection-dot--']") ||
                elements.overlayStatus.querySelector(".viewer-conn-chip-dot") ||
                elements.overlayStatus.querySelector(".connection-dot");
    if (!dot) return;
    _resetDotState(dot);
    if (_overlayOnline) {
      const paused = _displayState?.mode === "standby";
      dot.classList.add(paused ? "connection-dot--connecting" : "connection-dot--connected");
      // 跟說明卡的標題同一個判斷：場次進行中是「暫停」，沒有場次是「還沒開始」。
      const pausedKey = _displayState?.stopped ? "stageStopped"
        : _displayState?.rehearsal ? "stageRehearsal"
          : _displayState?.session_status === "live" ? "viewerDisplayPaused" : "viewerDisplayNotStarted";
      _setOverlayLabel(paused ? pausedKey : "overlayConnected");
    } else {
      dot.classList.add("connection-dot--disconnected");
      _setOverlayLabel("overlayNone");
    }
  }

  // 標籤同時帶 data-i18n：翻譯載入完會依 data-i18n 重寫一次畫面上的字，
  // 只改 textContent 的話會被蓋回模板上的「大螢幕未開」（綠點配未開）。
  function _setOverlayLabel(key) {
    elements.overlayLabel.setAttribute("data-i18n", key);
    elements.overlayLabel.textContent = ServerI18n.t(key);
  }

  function pollOverlayStatus() {
    fetch("/overlay_status")
      .then((r) => { if (!r.ok) throw new Error("status unavailable"); return r.json(); })
      .then((data) => {
        updateOverlayUI(data.overlay_count || 0);
        updateDisplayState(data);
      })
      .catch(() => {
        _displayState = null;
        const card = document.querySelector("[data-viewer-display-wait]");
        if (card) card.hidden = true;
        updateOverlayUI(0);
      });
  }

  // 不再另外每 5 秒輪詢 /overlay_status：同一份資料（broadcast 的公開狀態）
  // 已經在每 2 秒一次的 /session/public-state 裡（`display`），見
  // _pollViewerState。這裡只在載入時先問一次，讓第一輪輪詢前就有狀態。
  pollOverlayStatus();

  // Closing a session returns the public state to idle. First-time visitors
  // can already be idle, so apply the close policy only after observing live.
  const endedDialog = document.getElementById("viewer-session-ended-overlay");
  endedDialog?.addEventListener("cancel", e => e.preventDefault());
  let reloadAfterClose = null;
  function updateSessionLifecycle(state) {
    const status = state.status || state.state;
    if (status === "live") {
      if (endedDialog?.open) endedDialog.close();
      clearTimeout(reloadAfterClose);
      reloadAfterClose = null;
    } else if ((status === "idle" || status === "ended") && _lastSessionStatus === "live") {
      if (state.viewer_end_behavior === "ended_screen") endedDialog?.showModal();
      if (state.viewer_end_behavior === "reload") {
        reloadAfterClose = setTimeout(() => window.location.reload(), 3000);
      }
    }
    if (status) _lastSessionStatus = status;
  }

  // --- WebSocket ---

  // ── Offline state (P2-1) ──────────────────────────────────────────────────
  // Keep the original controls mounted while the offline card is visible.
  const OFFLINE_FAIL_THRESHOLD = 3;
  const OFFLINE_WINDOW_MS = 30000;
  const OFFLINE_RETRY_SECONDS = 15;
  let _wsFailTimestamps = [];
  let _offlineCardActive = false;
  let _offlineCountdownTimer = null;
  const fireContent = document.querySelector(".viewer-fire-content");

  function _recordWsFailure() {
    const now = Date.now();
    _wsFailTimestamps.push(now);
    _wsFailTimestamps = _wsFailTimestamps.filter(
      (t) => now - t <= OFFLINE_WINDOW_MS
    );
    if (
      !_offlineCardActive &&
      _wsFailTimestamps.length >= OFFLINE_FAIL_THRESHOLD
    ) {
      showOfflineCard();
    }
  }

  function showOfflineCard() {
    if (!fireContent || _offlineCardActive) return;
    _offlineCardActive = true;
    fireContent.hidden = true;

    fireContent.insertAdjacentHTML("afterend", `
      <div class="viewer-offline-card" role="alert" aria-live="assertive">
        <h2 class="viewer-offline-lockup">Danmu Fire</h2>
        <span class="viewer-offline-chip">
          <span class="viewer-offline-chip-dot" aria-hidden="true"></span>
          <span>${ServerI18n.t("offlineStatus")}</span>
        </span>
        <p class="viewer-offline-message">
          ${ServerI18n.t("offlineMessage")}
          <small>${ServerI18n.t("offlineHint")}</small>
        </p>
        <div class="viewer-offline-countdown" id="offlineCountdown" aria-live="polite">
          <span id="offlineCountdownValue">${OFFLINE_RETRY_SECONDS}</span>
          <span>${ServerI18n.t("offlineRetryUnit")}</span>
        </div>
        <div class="viewer-offline-actions">
          <button type="button" class="viewer-offline-btn" id="offlineReloadBtn">
            ${ServerI18n.t("offlineReload")}
          </button>
        </div>
      </div>
    `);

    // Disable sendbar while offline (keep visible per design).
    if (elements.btnSend) elements.btnSend.disabled = true;
    if (elements.danmuText) elements.danmuText.disabled = true;

    const btn = document.getElementById("offlineReloadBtn");
    if (btn) btn.addEventListener("click", () => window.location.reload());
    _startOfflineCountdown();
  }

  function _startOfflineCountdown() {
    let remaining = OFFLINE_RETRY_SECONDS;
    const valueEl = document.getElementById("offlineCountdownValue");
    if (_offlineCountdownTimer) clearInterval(_offlineCountdownTimer);
    _offlineCountdownTimer = setInterval(() => {
      remaining -= 1;
      if (valueEl) valueEl.textContent = String(Math.max(0, remaining));
      if (remaining <= 0) {
        clearInterval(_offlineCountdownTimer);
        _offlineCountdownTimer = null;
        connectWebSocket();
        // Reset countdown for the next cycle (still offline = keep visible).
        if (_offlineCardActive) _startOfflineCountdown();
      }
    }, 1000);
  }

  function hideOfflineCard() {
    if (!_offlineCardActive) return;
    _offlineCardActive = false;
    _wsFailTimestamps = [];
    if (_offlineCountdownTimer) {
      clearInterval(_offlineCountdownTimer);
      _offlineCountdownTimer = null;
    }
    document.querySelector(".viewer-offline-card")?.remove();
    fireContent.hidden = false;
    if (elements.danmuText) elements.danmuText.disabled = false;
    updateSendEnabled();
  }

  // v5.0.0+ Phase 2: viewer no longer opens a WebSocket. The three
  // legacy push types map to public polling endpoints:
  //   poll_update      → GET /poll/public-status
  //   settings_changed → GET /get_settings (diffed; only re-applies on change)
  //   session_ended    → GET /session/public-state (live → idle transition)
  // One combined 2-second tick keeps overhead minimal. Connection UI
  // ("connected" / "disconnected") is derived from poll success rather
  // than a real socket — operator sees the same visual state.
  let _pollTimer = null;
  let _settingsHash = null;
  let _lastSessionStatus = null;
  let _consecutivePollFailures = 0;
  const VIEWER_POLL_INTERVAL_MS = 2000;
  const VIEWER_FAIL_THRESHOLD = 3; // mark disconnected after 3 consecutive misses

  let pollSequence = 0;
  let appliedPoll = 0;
  // /session/public-state 帶的設定版本。版本沒變就不抓 /get_settings：設定一場
  // 活動才改幾次，原本每支手機每 2 秒都抓一次完整設定。舊伺服器沒有這個欄位
  // （undefined），就照舊每輪都抓。
  let _settingsVersion = null;
  const _getJson = (url) => fetch(url, { credentials: "same-origin" })
    .then((r) => (r.ok ? r.json() : null))
    .catch(() => null);
  // 設定內容與它自己的版本（回應標頭，跟內容出自同一份快照）。
  const _getSettings = () => fetch("/get_settings", { credentials: "same-origin" })
    .then((r) => (r.ok
      ? r.json().then((body) => ({ body, version: r.headers.get("X-Settings-Version") }))
      : null))
    .catch(() => null);
  async function _pollViewerState() {
    const seq = ++pollSequence;
    const sessionFetch = _getJson("/session/public-state");
    // 版本在下面通過 seq 檢查、真的套用設定時才記下：記早了，這一輪若被較新
    // 的一輪蓋過而丟棄，下一輪看到版本相同就不再抓，這次改動永遠套不上。
    let fetchedVersion = null;
    const settingsFetch = sessionFetch.then((s) => {
      const version = s && s.settings_version;
      if (version && version === _settingsVersion) return null; // 沒變
      return _getSettings().then((got) => {
        if (!got) return null;
        // 舊伺服器沒有這個標頭：不記版本，下一輪照舊再抓。
        if (got.version) fetchedVersion = got.version;
        return got.body;
      });
    });
    const fetches = [
      settingsFetch,
      // 只在「上一輪知道有投票」時才抓完整內容。開場的那一輪一定是 false，
      // 所以投票開始後分頁最多晚一個 tick（2 秒）才浮出來——那跟輪詢本來
      // 就有的延遲同一個量級，換掉的是每支手機每 2 秒一支長期空轉的請求。
      _pollMaybeLive
        ? fetch("/poll/public-status", { credentials: "same-origin" })
            .then((r) => (r.ok ? r.json() : null))
            .catch(() => null)
        : Promise.resolve(null),
      sessionFetch,
    ];
    const [settings, pollState, sessionState] = await Promise.all(fetches);
    if (seq < appliedPoll) return;
    appliedPoll = seq;

    // Settings — diff & re-apply on change. Initial boot fetch
    // populates currentSettings; subsequent polls only act on a real
    // change so we don't churn UI every tick.
    if (settings) {
      const hash = JSON.stringify(settings);
      // _settingsHash 是 null 代表開頁那次沒抓到設定（還沒套用過），這一輪就套用。
      if (hash !== _settingsHash) {
        currentSettings = settings;
        applyColorSettings(settings);
        if (currentSettings.FontFamily && currentSettings.FontFamily[0]) {
          if (elements.userFontSelectControl) {
            elements.userFontSelectControl.style.display = "block";
            populateUserFontDropdown();
          }
        } else if (elements.userFontSelectControl) {
          elements.userFontSelectControl.style.display = "none";
        }
        applyEffectsVisibility(currentSettings);
        applyViewerOptionControls(currentSettings);
        updatePreview();
      }
      _settingsHash = hash;
      if (fetchedVersion) _settingsVersion = fetchedVersion;
    }

    // Poll state — feed straight into the existing renderer.
    if (pollState) {
      _applyPollState(pollState);
    } else if (
      sessionState &&
      sessionState.poll_active === false &&
      _viewerPollState.state !== "idle"
    ) {
      // 投票已經收掉，但面板還停在上一場：清成 idle，
      // `viewer-style-sheet.js` 的 observer 才會把分段控制收起來。
      //
      // 2026-09-17：判斷依據是**這一輪** server 回的 `poll_active === false`，
      // 不是 `_pollMaybeLive`。後者是**上一輪**的旗標——投票剛開始的那一輪
      // 它還是 false，於是任何已經由別的來源（`viewer-poll-state` 事件）
      // 設成進行中的狀態都會被誤清掉。CI 上 test_viewer_poll_tab_hides_results
      // 就是這樣時好時壞：點開分頁與讀內容之間剛好跨過那一輪。
      _applyPollState({ state: "idle" });
    }

    // Session — fire ended handler on live → idle transition.
    if (sessionState) {
      if (sessionState.viewer_images) {
        const was = JSON.stringify(_viewerImagePolicy);
        _viewerImagePolicy = sessionState.viewer_images;
        if (JSON.stringify(_viewerImagePolicy) !== was) updatePreview();
      }
      updateDisplayState(sessionState.display);
      if (sessionState.display) updateOverlayUI(sessionState.display.overlay_count || 0);
      // 下一輪要不要抓投票內容看這裡（見上面 fetches 的註解）。
      _pollMaybeLive = sessionState.poll_active === true;
      updateSessionLifecycle(sessionState);
    }

    // Connection UI — at least one successful response = "connected".
    // Failures cascade through `_recordWsFailure()` so the existing
    // offline-card flow (kept from the WS days) still fires after 3
    // misses in 30s — disabled-send + countdown + ops-contact UX must
    // not regress just because the transport changed to polling.
    if (sessionState || pollState) {
      if (_consecutivePollFailures > 0) {
        _consecutivePollFailures = 0;
        if (_offlineCardActive) hideOfflineCard();
      }
      updateConnectionUI("connected");
    } else {
      _consecutivePollFailures++;
      _recordWsFailure();
      if (_consecutivePollFailures >= VIEWER_FAIL_THRESHOLD) {
        updateConnectionUI("disconnected");
        // 大螢幕狀態保留最後一次知道的值：離線卡片會說明連不上，送出列維持
        // 原位、只是停用，草稿不會因為整列收起而消失。
      }
    }
  }

  function connectWebSocket() {
    // Function name preserved for minimal callsite churn. Now bootstraps
    // the polling loop instead of opening a WebSocket.
    updateConnectionUI("connecting");
    if (_pollTimer) {
      clearInterval(_pollTimer);
      _pollTimer = null;
    }
    if (!document.hidden) {
      _pollViewerState(); // immediate first tick
      _pollTimer = setInterval(_pollViewerState, VIEWER_POLL_INTERVAL_MS);
    }
  }

  // 分頁在背景（手機鎖屏、切到別的 App）時不輪詢：看不到的畫面不需要更新，
  // 幾百支手機同時鎖屏時伺服器也不用白回這些請求。回到前景立刻補一輪。
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      if (_pollTimer) {
        clearInterval(_pollTimer);
        _pollTimer = null;
      }
    } else if (!_pollTimer) {
      _pollViewerState();
      _pollTimer = setInterval(_pollViewerState, VIEWER_POLL_INTERVAL_MS);
    }
  });

  // Stop polling on unload to avoid background traffic.
  window.addEventListener("beforeunload", () => {
    if (_pollTimer) {
      clearInterval(_pollTimer);
      _pollTimer = null;
    }
  });

  // --- Mobile soft-keyboard: keep sendbar above the visual viewport ---
  // On iOS Safari (and some Android browsers) `100dvh` does not shrink when
  // the on-screen keyboard opens, so the flex-pinned sendbar ends up hidden
  // behind the keyboard. `visualViewport` reports the actually-visible area,
  // so we pin the sendbar there directly. Feature-detected — browsers without
  // `visualViewport` keep the existing flex-bottom behavior untouched.
  if (window.visualViewport && elements.sendbar) {
    const vv = window.visualViewport;
    // visualViewport resize/scroll fire in bursts (esp. while the keyboard
    // animates in/out) — batch into a single rAF and early-return when the
    // computed offset hasn't changed, so we never write identical inline
    // styles on every event. Mirrors the _pollTimerAnimRAF batching pattern.
    let _sendbarRAF = 0;
    let _lastKeyboardOffset = null;
    const _applySendbarOffset = () => {
      _sendbarRAF = 0;
      const keyboardOffset = window.innerHeight - vv.height - vv.offsetTop;
      const next = keyboardOffset > 0 ? keyboardOffset : 0;
      if (next === _lastKeyboardOffset) return; // no change → skip style writes
      _lastKeyboardOffset = next;
      // 同步發布成 CSS 變數：重連 toast 與離線橫幅也是 fixed-bottom，
      // 不跟著抬會被鍵盤蓋住、或壓在已抬高的 sendbar 上（TODOS P2）。
      if (next > 0) {
        document.documentElement.style.setProperty("--viewer-kb-offset", `${next}px`);
        elements.sendbar.style.position = "fixed";
        elements.sendbar.style.left = "0";
        elements.sendbar.style.right = "0";
        elements.sendbar.style.bottom = `${next}px`;
      } else {
        document.documentElement.style.removeProperty("--viewer-kb-offset");
        elements.sendbar.style.position = "";
        elements.sendbar.style.left = "";
        elements.sendbar.style.right = "";
        elements.sendbar.style.bottom = "";
      }
    };
    const _repositionSendbar = () => {
      if (_sendbarRAF) return; // already scheduled for this frame
      _sendbarRAF = requestAnimationFrame(_applySendbarOffset);
    };
    vv.addEventListener("resize", _repositionSendbar);
    vv.addEventListener("scroll", _repositionSendbar);
  }

  // --- Helper: Apply Effects section visibility based on settings ---
  function applyEffectsVisibility(settings) {
    const effectsEnabled = settings.Effects ? settings.Effects[0] !== false : true;
    const effectControl = document.getElementById("effectControl");
    if (effectControl) {
      effectControl.style.display = effectsEnabled ? "" : "none";
    }
    if (!effectsEnabled) {
      Object.keys(selectedEffects).forEach((k) => delete selectedEffects[k]);
      if (elements.effectParamsPanel) {
        elements.effectParamsPanel.innerHTML = "";
        elements.effectParamsPanel.hidden = true;
      }
    }
  }

  // 後台改了大小／透明度／速度／位置的開關、範圍或允許清單，或是強制主題／
  // 語言，觀眾頁在下一輪輪詢就跟上，不必重新整理（計畫 §5.2(f)）。
  // 模板一律輸出這幾組控制項，關掉的只加 hidden。鎖住時伺服器本來就改用後台
  // 預設值，這裡把滑桿拉回預設，預覽才會跟實際送出的樣子一致。
  function _applyRangeOption(opt, group, input) {
    if (!Array.isArray(opt) || !group || !input) return;
    const on = opt[0] !== false;
    group.hidden = !on;
    const lo = Number(opt[1]);
    const hi = Number(opt[2]);
    const def = Number(opt[3]);
    let changed = false;
    if (Number.isFinite(lo) && String(lo) !== input.min) { input.min = String(lo); input.setAttribute("aria-valuemin", String(lo)); changed = true; }
    if (Number.isFinite(hi) && String(hi) !== input.max) { input.max = String(hi); input.setAttribute("aria-valuemax", String(hi)); changed = true; }
    if (Number.isFinite(def) && String(def) !== input.defaultValue) { input.defaultValue = String(def); changed = true; }
    const cur = Number(input.value);
    let next = cur;
    if (!on && Number.isFinite(def)) next = def;
    else if (Number.isFinite(lo) && cur < lo) next = lo;
    else if (Number.isFinite(hi) && cur > hi) next = hi;
    if (next !== cur) { input.value = String(next); changed = true; }
    if (changed) input.dispatchEvent(new Event("input", { bubbles: true }));
  }

  function _applyLayoutOption(opt) {
    const group = document.getElementById("layoutControl");
    const select = document.getElementById("layoutSelect");
    if (!Array.isArray(opt) || !group || !select) return;
    const allow = Array.isArray(opt[1]) ? opt[1] : [];
    const btns = Array.from(group.querySelectorAll("[data-layout]"));
    btns.forEach((b) => { b.hidden = allow.length > 0 && allow.indexOf(b.dataset.layout) === -1; });
    const visible = btns.filter((b) => !b.hidden);
    // 只剩一個（或零個）能選時，這組控制項沒有意義，整組收起。
    group.hidden = opt[0] === false || visible.length < 2;
    const current = btns.find((b) => b.dataset.layout === select.value);
    if (!current || current.hidden || group.hidden) {
      const fallback = visible.find((b) => b.dataset.layout === opt[3]) || visible[0];
      if (fallback && fallback !== current) fallback.click();
    }
  }

  function _applyForcedModes(settings) {
    const theme = Array.isArray(settings.ViewerThemeMode) ? settings.ViewerThemeMode[1] : null;
    if (theme && theme !== document.body.dataset.viewerThemeMode && typeof window.applyViewerTheme === "function") {
      window.applyViewerTheme(theme);
      // ☰ 裡的三段也要重新高亮（開機時若是強制，那一列根本沒標過）。
      let saved = null;
      try { saved = localStorage.getItem("theme-mode"); } catch (_) {}
      const cur = theme === "force-dark" ? "dark" : theme === "force-light" ? "light"
        : ["dark", "light", "auto"].indexOf(saved) !== -1 ? saved : "auto";
      document.querySelectorAll("#viewerMobileSheet [data-theme-choice]").forEach((b) => {
        const on = b.dataset.themeChoice === cur;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-checked", on ? "true" : "false");
      });
    }
    const lang = Array.isArray(settings.ViewerLangMode) ? settings.ViewerLangMode[1] : null;
    if (!lang || lang === document.body.dataset.viewerLangMode) return;
    document.body.dataset.viewerLangMode = lang;
    if (typeof window.syncViewerOverrideControlVisibility === "function") window.syncViewerOverrideControlVisibility();
    let target = lang.replace(/^force-/, "");
    if (lang === "auto") {
      // 解除強制：回到觀眾自己選過的語言，沒選過就跟瀏覽器。
      try { target = localStorage.getItem("viewer.lang.override") || ""; } catch (_) { target = ""; }
      if (!target) {
        const nav = String(navigator.language || "").toLowerCase();
        target = nav.startsWith("zh") ? "zh" : nav.startsWith("ja") ? "ja" : nav.startsWith("ko") ? "ko" : "en";
      }
    }
    if (target && window.ServerI18n && target !== window.ServerI18n.currentLang) {
      window.ServerI18n.setLanguage(target);
      document.querySelectorAll("[data-lang-choice]").forEach((b) => {
        const on = b.dataset.langChoice === target;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-checked", on ? "true" : "false");
      });
    }
  }

  function applyViewerOptionControls(settings) {
    if (!settings) return;
    _applyRangeOption(settings.FontSize, document.getElementById("fontSizeControl"), elements.sizeInput);
    _applyRangeOption(settings.Opacity, document.getElementById("opacityControl"), elements.opacityRange);
    _applyRangeOption(settings.Speed, document.getElementById("speedControl"), elements.speedRange);
    const more = document.querySelector("[data-viewer-sheet-more]");
    if (more) {
      more.hidden = !!document.getElementById("opacityControl")?.hidden
        && !!document.getElementById("speedControl")?.hidden;
    }
    _applyLayoutOption(settings.Layout);
    _applyForcedModes(settings);
    document.dispatchEvent(new CustomEvent("viewer:style-changed"));
  }

  // --- Initialization ---
  fetch("/get_settings")
    .then((res) => res.json().then((settings) => {
      // 記下開頁時套用的這一份（內容與版本出自同一份快照）。輪詢就以它為
      // 基準：之後版本一變就重抓、內容不同就套用，開頁到第一輪輪詢之間的
      // 改動也不會漏掉。
      _settingsHash = JSON.stringify(settings);
      _settingsVersion = res.headers.get("X-Settings-Version") || null;
      return settings;
    }))
    .then((settings) => {
      currentSettings = settings;
      applyColorSettings(settings);

      // Handle Font Selection UI
      if (settings.FontFamily && settings.FontFamily[0]) {
        if (elements.userFontSelectControl) {
          elements.userFontSelectControl.style.display = "block";
          populateUserFontDropdown();
        }
      } else {
        if (elements.userFontSelectControl) {
          elements.userFontSelectControl.style.display = "none";
        }
        refreshFontCache(true).catch(() => { });
      }

      // Apply Effects visibility
      applyEffectsVisibility(settings);

      // Initialize WebSocket for real-time updates
      connectWebSocket();

      // Sync preview with initial input values
      updatePreview();

      // Restore nickname from localStorage
      const nicknameInput = document.getElementById("nicknameInput");
      if (nicknameInput) {
        try {
          const saved = localStorage.getItem("danmu_nickname");
          if (saved) nicknameInput.value = saved;
        } catch (_) { }
      }

      // 後台「預填連結」（擴充頁）：?nick= 蓋過記住的暱稱，套用後從網址拿掉——
      // 暱稱本來就會記在 localStorage，觀眾之後自己改名，重新整理也不會被改回來。
      // ?color= 留在網址：顏色不會被記住，重新整理時要靠它再帶一次。
      (function applyPrefillLink() {
        let params;
        try { params = new URLSearchParams(window.location.search); } catch (_) { return; }
        const nick = (params.get("nick") || "").trim().slice(0, 12);
        const color = (params.get("color") || "").replace(/^#/, "");
        if (nick && nicknameInput) {
          nicknameInput.value = nick;
          params.delete("nick");
          const rest = params.toString();
          try {
            history.replaceState(history.state, "",
              window.location.pathname + (rest ? "?" + rest : "") + window.location.hash);
          } catch (_) { }
        }
        if (/^[0-9a-fA-F]{6}$/.test(color) && elements.colorInput) {
          elements.colorInput.value = "#" + color.toLowerCase();
          // 再套一次後台的顏色規則：關掉顏色、或只准用色盤時，連結的顏色要被
          // 換掉，預覽才會跟大螢幕一致（伺服器 danmu_style 也是這樣收斂）。
          applyColorSettings(settings);
        }
      })();

      // Nickname → preview-nick (top-left of the preview block) live
      // sync. No `@` prefix. Save to localStorage on change.
      (function wireNickname() {
        if (!nicknameInput) return;
        const previewNick = document.getElementById("previewNick");
        const chipText = document.querySelector("[data-nickname-display]");
        const renderNick = () => {
          const v = (nicknameInput.value || "").trim();
          if (previewNick) previewNick.textContent = v;
          if (chipText) chipText.textContent = v || "Anonymous";
          try { localStorage.setItem("danmu_nickname", v); } catch (_) {}
        };
        nicknameInput.addEventListener("input", renderNick);
        renderNick();
      })();

      // Nickname chip → inline edit. Click chip to swap it for an input
      // in the same position; Enter / blur commits, Escape cancels.
      (function wireNicknameChip() {
        const chipBtn = document.getElementById("nicknameChipBtn");
        const inlineInput = document.querySelector("[data-nickname-inline-input]");
        if (!chipBtn || !inlineInput || !nicknameInput) return;

        let _prev = "";
        const enterEdit = () => {
          _prev = nicknameInput.value || "";
          inlineInput.value = _prev;
          chipBtn.hidden = true;
          inlineInput.hidden = false;
          setTimeout(() => { try { inlineInput.focus(); inlineInput.select(); } catch (_) {} }, 20);
        };
        const commit = () => {
          const v = (inlineInput.value || "").trim();
          nicknameInput.value = v;
          nicknameInput.dispatchEvent(new Event("input", { bubbles: true }));
          inlineInput.hidden = true;
          chipBtn.hidden = false;
        };
        const cancel = () => {
          inlineInput.hidden = true;
          chipBtn.hidden = false;
        };

        chipBtn.addEventListener("click", enterEdit);
        inlineInput.addEventListener("keydown", (e) => {
          if (e.key === "Enter") { e.preventDefault(); commit(); }
          if (e.key === "Escape") { e.preventDefault(); cancel(); }
        });
        inlineInput.addEventListener("blur", () => { commit(); });
      })();

      // 位置分段控制（設計稿 05 · V2：飄過／停在上方／停在下方）。
      // 2026-09-06：原本這裡直接掛 tailwind 色票（bg-sky-500/20 …），
      // 換成分段控制後改由 .viewer-seg-item.is-active 出樣式，JS 只管狀態。
      const layoutBtns = document.querySelectorAll(".layout-btn");
      const layoutSelect = document.getElementById("layoutSelect");
      if (layoutBtns.length > 0 && layoutSelect) {
        layoutBtns.forEach((btn) => {
          btn.addEventListener("click", () => {
            layoutBtns.forEach((b) => {
              b.classList.remove("active", "is-active");
              b.setAttribute("aria-pressed", "false");
              if (b.getAttribute("role") === "radio") b.setAttribute("aria-checked", "false");
            });
            btn.classList.add("active", "is-active");
            btn.setAttribute("aria-pressed", "true");
            if (btn.getAttribute("role") === "radio") btn.setAttribute("aria-checked", "true");
            layoutSelect.value = btn.dataset.layout;
            document.dispatchEvent(new CustomEvent("viewer:style-changed"));
          });
        });
      }
      // 按鈕的 click handler 掛好之後才套用：允許清單可能要把選取移到別顆。
      applyViewerOptionControls(settings);

      // 自訂表情面板（設計稿 10 · V2 的「更多」）。
      //
      // 2026-09-07：這顆按鈕在此之前**沒有任何 handler**——面板抓完 /emojis
      // 也填好了格子，但 .is-open 沒人加，所以觀眾永遠打不開。開關與 Esc／
      // 外點關閉一起補在這裡。
      const emojiPicker = document.getElementById("emojiPicker");
      const emojiPanel = document.getElementById("emojiPopover");
      const emojiToggle = document.getElementById("emojiToggle");

      function setEmojiPanel(open) {
        if (!emojiPanel || !emojiToggle) return;
        emojiPanel.hidden = !open;
        emojiToggle.setAttribute("aria-expanded", open ? "true" : "false");
      }

      if (emojiToggle && emojiPanel) {
        emojiToggle.addEventListener("click", (ev) => {
          ev.preventDefault();
          setEmojiPanel(emojiPanel.hidden);
        });
        const closeBtn = emojiPanel.querySelector("[data-emoji-panel-close]");
        if (closeBtn) closeBtn.addEventListener("click", () => setEmojiPanel(false));
        document.addEventListener("keydown", (ev) => {
          if (ev.key === "Escape" && !emojiPanel.hidden) setEmojiPanel(false);
        });
        document.addEventListener("click", (ev) => {
          if (emojiPanel.hidden) return;
          if (emojiPanel.contains(ev.target) || emojiToggle.contains(ev.target)) return;
          setEmojiPanel(false);
        });
      }

      if (emojiPicker) {
        fetch("/emojis")
          .then((r) => r.json())
          .then((data) => {
            const emojis = data.emojis || [];
            emojiCache = emojis;
            updatePreview();
            emojiPicker.textContent = "";
            // 面板最前面已經有常用的五個；這場沒有自訂表情就不再多一行「沒有表情」。
            emojiPicker.hidden = emojis.length === 0;
            if (emojis.length === 0) return;
            emojis.forEach((em) => {
              const btn = document.createElement("button");
              btn.type = "button";
              btn.className = "viewer-emoji-panel-item";
              btn.title = ":" + em.name + ":";
              const img = document.createElement("img");
              img.src = em.url;
              img.alt = em.name;
              btn.appendChild(img);
              btn.addEventListener("click", (ev) => {
                // Prevent the implicit submit + scroll-to-top behaviour: focusing
                // a far-away textarea would yank the page back to the input, so
                // we capture and restore both window and emoji-picker scroll.
                ev.preventDefault();
                const textarea = elements.danmuText;
                const insertText = ":" + em.name + ":";
                const start = textarea.selectionStart ?? textarea.value.length;
                const end = textarea.selectionEnd ?? start;
                textarea.value =
                  textarea.value.substring(0, start) + insertText + textarea.value.substring(end);
                const newCursor = start + insertText.length;
                const winY = window.scrollY;
                const winX = window.scrollX;
                const pickerScroll = emojiPicker.scrollTop;
                try {
                  textarea.focus({ preventScroll: true });
                } catch (_) {
                  textarea.focus();
                }
                textarea.setSelectionRange(newCursor, newCursor);
                window.scrollTo(winX, winY);
                emojiPicker.scrollTop = pickerScroll;
                textarea.dispatchEvent(new Event("input", { bubbles: true }));
              });
              emojiPicker.appendChild(btn);
            });
          })
          .catch(() => {
            emojiPicker.textContent = "";
            const err = document.createElement("span");
            err.className = "viewer-emoji-panel-empty";
            err.textContent = ServerI18n.t("viewerEmojiPanelFailed");
            emojiPicker.appendChild(err);
          });
      }
    })
    // 第一次設定套用完（或失敗）就標在 <html> 上：顏色欄位之後不會再被這一步重設。
    // 瀏覽器測試等這個屬性再操作，不必猜請求何時回來。
    .then(() => { document.documentElement.dataset.viewerSettings = "applied"; })
    .catch((err) => {
      console.error("Failed to load settings:", err);
      document.documentElement.dataset.viewerSettings = "failed";
    });
});
