// Render a host-triggered effect on both OBS and Electron overlays.
function showEffectBanner(pulse) {
  const style = document.createElement("style");
  const nonce = document.querySelector("script[nonce]")?.nonce;
  if (nonce) style.nonce = nonce;
  style.textContent = pulse.keyframes || "";
  document.head.appendChild(style);
  const banner = document.createElement("div");
  banner.dataset.effectBanner = "";
  banner.style.cssText = "position:fixed;inset:40% 0 auto;text-align:center;pointer-events:none;z-index:2147483647;color:white;text-shadow:0 2px 8px black;font:bold 8vh sans-serif";
  const title = document.createElement("span");
  title.style.display = "inline-block";
  title.style.animation = pulse.animation || "none";
  title.textContent = pulse.name;
  banner.appendChild(title);
  document.body.appendChild(banner);
  setTimeout(() => {
    banner.remove();
    style.remove();
  }, Math.max(200, Math.min(8000, Number(pulse.duration_ms) || 1500)));
}
if (typeof module !== "undefined") module.exports = showEffectBanner;
