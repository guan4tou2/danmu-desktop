// The browser source loads this file directly. Electron bundles the same renderer.
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory(require("./overlay-layout"), require("./overlay-render-confirmation"));
  } else {
    root.OverlayMessage = factory(root.OverlayLayout, root.OverlayRenderConfirmation);
  }
})(typeof window !== "undefined" ? window : this, function (layout, confirmation) {
  "use strict";

  const defaultInk = { textStroke: true, strokeWidth: 2, strokeColor: "#000000" };

  function remove(node) {
    // Detached animations retain their targets until they finish.
    for (const animation of node.getAnimations?.({ subtree: true }) || []) animation.cancel();
    node.remove();
  }

  function control(data) {
    if (data.type === "spotlight") {
      document.getElementById("stage-spotlight")?.remove();
      if (data.text) {
        const card = document.createElement("div");
        card.id = "stage-spotlight";
        card.textContent = data.text;
        card.style.cssText = "position:fixed;inset:10%;margin:auto;height:max-content;max-height:80vh;" +
          "padding:4vmin;box-sizing:border-box;overflow-wrap:anywhere;text-align:center;line-height:1.35;" +
          "background:rgba(8,18,32,.94);color:white;z-index:2000;border-radius:2vmin;" +
          "font-size:" + Math.min(8, 90 / Math.sqrt(data.text.length)) + "vmin";
        document.body.append(card);
      }
      return true;
    }
    if (data.type !== "repeat") return false;
    for (const node of document.querySelectorAll("[data-message-id]")) {
      if (node.dataset.messageId !== data.target) continue;
      let count = node.querySelector("b");
      if (!count) {
        count = document.createElement("b");
        count.style.cssText = "position:absolute;left:100%;top:0;padding:.1em .35em;white-space:nowrap;" +
          "color:white;background:rgba(8,18,32,.92);border-radius:.35em;font-size:clamp(16px,2vw,36px)";
        node.append(count);
      }
      count.textContent = "× " + data.count;
    }
    return true;
  }

  function clear() {
    document.getElementById("stage-spotlight")?.remove();
    document.querySelectorAll(".danmu-wrapper").forEach(remove);
    // Some plugins append bare messages.
    document.querySelectorAll(".danmu").forEach(remove);
  }

  function recall(id) {
    if (!id) return;
    for (const node of document.querySelectorAll("[data-message-id]")) {
      if (node.getAttribute("data-message-id") !== String(id)) continue;
      if (node.hidden || node.style.visibility === "hidden") {
        remove(node);
        continue;
      }
      node.style.transition = "opacity 160ms ease-out";
      node.style.opacity = "0";
      setTimeout(() => remove(node), 170);
    }
  }

  function addStyle(id, css) {
    if (!css || document.getElementById(id)) return false;
    const style = document.createElement("style");
    style.nonce = document.querySelector("script[nonce]")?.nonce || "";
    style.id = id;
    style.textContent = css;
    document.head.appendChild(style);
    return true;
  }

  function installStyles({ effectCss, layoutCss, layout }) {
    if (effectCss?.styleId) addStyle("dme-" + effectCss.styleId, effectCss.keyframes);
    if (layoutCss) addStyle("layout-css-" + (layout || "scroll"), layoutCss);
  }

  function httpUrl(value) {
    try {
      const url = new URL(value);
      if (url.protocol === "https:" || url.protocol === "http:") return url.href;
    } catch { /* Display invalid image addresses as text. */ }
    return null;
  }

  function shadow(blur) {
    return `0 0 ${blur}px rgba(0, 0, 0, 0.8), 0 0 ${blur * 2}px rgba(0, 0, 0, 0.6)`;
  }

  function nicknameLabel(name, size, color, ink, desktop) {
    const label = document.createElement("span");
    label.textContent = name;
    const px = Math.max(14, size * 0.36);
    const shadows = [];
    if (ink.textStroke) {
      // A subpixel text stroke disappears over white slides. Use a solid ring.
      const r = Math.max(1, Math.round(px / 15));
      const c = ink.strokeColor;
      shadows.push(`-${r}px 0 ${c}`, `${r}px 0 ${c}`, `0 -${r}px ${c}`, `0 ${r}px ${c}`);
    }
    if (ink.textShadow) shadows.push(shadow(Math.max(2, Math.round(ink.shadowBlur * px / Math.max(1, size)))));
    Object.assign(label.style, {
      fontSize: px + "px", color, opacity: "0.9", textShadow: shadows.join(","),
      lineHeight: desktop ? "1" : "1.2", marginBottom: (desktop ? Math.round(size * 0.08) : 3) + "px",
    });
    if (desktop) {
      label.style.fontFamily = "'JetBrains Mono',ui-monospace,monospace";
      label.style.letterSpacing = "0.05em";
    }
    return label;
  }

  function inlineEmoji(body, emoji, size, desktop) {
    const token = ":" + emoji.name + ":";
    const walker = document.createTreeWalker(body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      const at = node.data.indexOf(token);
      if (at === -1) continue;
      // Match services/emoji.py. A file:// window cannot use the server's relative path.
      const embedded = desktop && /^data:image\/(png|gif|webp);base64,([A-Za-z0-9+/]+={0,2})$/.exec(emoji.dataUrl);
      const src = embedded ? `data:image/${embedded[1]};base64,${embedded[2]}`
        : !desktop && /^\/static\/emojis\/[\w.-]+\.(png|gif|webp)$/i.test(emoji.url)
          ? new URL(emoji.url, location.origin).href : httpUrl(emoji.url);
      if (!src) return;
      const image = document.createElement("img");
      image.src = src;
      image.alt = emoji.name;
      const px = Math.round(size * (desktop ? 0.9 : 0.8));
      image.style.cssText = `vertical-align:middle;width:${px}px;height:${px}px;margin:0 2px;`;
      image.style.display = desktop ? "inline-block" : "inline";
      if (desktop) Object.assign(image.style, { position: "static", overflow: "visible" });
      node.replaceWith(node.data.slice(0, at), image, node.data.slice(at + token.length));
      break;
    }
  }

  function createBody({ text, color, size, emojis }, src, ink, desktop) {
    const body = document.createElement(src ? "img" : "h1");
    body.className = "danmu";
    body.style.position = "relative";
    if (src) {
      body.src = src;
      // Reserve the box before decoding, without reading layout from the image.
      body.width = size * 2;
      body.style.height = Math.min(120, size * 2) + "px";
      Object.assign(body.style, { maxWidth: "200px", maxHeight: "120px", objectFit: "contain" });
      return body;
    }
    body.textContent = text;
    body.setAttribute("data-stroke", text);
    body.style.fontSize = size + "px";
    body.style.color = color;
    if (!desktop) Object.assign(body.style, { margin: "0", padding: "0", lineHeight: "1.2" });
    if (ink.textStroke) {
      body.style.webkitTextStrokeWidth = ink.strokeWidth + "px";
      body.style.webkitTextStrokeColor = ink.strokeColor;
      body.style.paintOrder = "stroke fill";
    }
    if (ink.textShadow) body.style.textShadow = shadow(ink.shadowBlur);
    for (const emoji of emojis || []) inlineEmoji(body, emoji, size, desktop);
    return body;
  }

  async function render(message, stage) {
    const parent = document.getElementById("danmubody");
    if (!parent) return false;
    const { desktop } = stage;
    const { text, size, color, nickname, message_id, fontInfo } = message;
    const wrapper = document.createElement("div");
    wrapper.className = "danmu-wrapper";
    wrapper.style.cssText = "position:absolute;display:inline-flex;flex-direction:column;align-items:flex-start;white-space:nowrap;z-index:20;";
    if (desktop) wrapper.style.lineHeight = "1";
    if (message_id) wrapper.setAttribute("data-message-id", String(message_id));

    // Only the server can mark a message as an image.
    const src = message.isImage === true ? httpUrl(text) : null;
    if (desktop && message.isImage === true && !src) {
      wrapper.appendChild(createBody({ text: "Invalid image URL: " + text, size, color: "red" }, null, {}, true));
      parent.appendChild(wrapper);
      wrapper.animate([{ opacity: 1 }, { opacity: 1 }], 3000).onfinish = () => wrapper.remove();
      return false;
    }
    const ink = message.textStyles || defaultInk;
    const body = createBody(message, src, ink, desktop);

    let font = fontInfo?.name || "NotoSansTC";
    if (fontInfo?.type === "uploaded" && fontInfo.url) {
      const url = fontInfo.url;
      const local = desktop && typeof url === "string" &&
        (url.startsWith("blob:") || (url.startsWith("/") && !url.includes("..")));
      const safe = font.replace(/[^a-zA-Z0-9 _-]/g, "");
      if (!local && !/^https?:\/\//.test(url)) {
        font = "NotoSansTC";
      } else if (addStyle("font-style-" + safe.replace(/\s+/g, "-"),
        `@font-face { font-family: "${safe}"; src: url(${JSON.stringify(url)}); }`)) {
        // Leave an empty, addressable placeholder while loading. Both clear
        // and individual recall can cancel it without a second pending list.
        wrapper.hidden = true;
        parent.appendChild(wrapper);
        try {
          await confirmation.waitForFont(document.fonts.load(`1em "${font}"`));
        } catch {
          font = "NotoSansTC";
        }
        if (!wrapper.isConnected) return false;
        wrapper.hidden = false;
      }
    }
    body.style.fontFamily = font;
    if (nickname) wrapper.appendChild(nicknameLabel(nickname, size, color, ink, desktop));
    wrapper.appendChild(body);
    if (!wrapper.isConnected) parent.appendChild(wrapper);
    try {
      const animation = await layout.animate(wrapper, body, {
        ...stage, layout: message.layout, layoutConfig: message.layoutConfig,
        opacity: message.opacity / 100, effectCss: message.effectCss,
      });
      if (!animation) return false;
      animation.onfinish = () => wrapper.remove();
      return confirmation.confirmRendered(wrapper, animation);
    } catch (error) {
      remove(wrapper);
      console.error("[overlay] Animation error:", error.message);
      return false;
    }
  }

  return { render, clear, recall, installStyles, control };
});
