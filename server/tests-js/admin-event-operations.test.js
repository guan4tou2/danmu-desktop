require("./helpers/cleanup-observers")();
const loadScript = require("./helpers/load-script");
const zh = require("../static/locales/zh/translation.json");
const settle = () => new Promise(resolve => setTimeout(resolve, 0));
const json = (body, ok = true) => ({ ok, json: async () => body });

beforeEach(() => {
  document.body.innerHTML = '<div class="admin-dash-grid" data-active-leaf="sessions"><div id="settings-grid"></div></div>';
  window.ServerI18n = { t: key => zh[key] || key };
  window.DANMU_CONFIG = { session: { logged_in: true } };
  loadScript("admin-utils.js");
  loadScript("admin-empty-states.js");
  window.showToast = jest.fn();
  window.fetch = jest.fn(async () => json({}));
});

test("logo draft survives a failed publish, then publishes and deletes the saved image", async () => {
  localStorage.setItem("danmu.viewerTheme.v1", JSON.stringify({ logo: "data:image/png;base64,YQ==" }));
  window.csrfFetch = jest.fn().mockResolvedValueOnce(json({error:"failed"}, false))
    .mockResolvedValueOnce(json({url:"/admin/logo"})).mockResolvedValueOnce(json({deleted:true}));
  loadScript("admin-viewer-theme.js");
  document.dispatchEvent(new CustomEvent("admin-route-mount", { detail: { route: "viewer" } }));
  const publish = document.querySelector("[data-vt-logo-publish]");
  publish.click();
  await settle();
  expect(publish.hidden).toBe(false);
  expect(window.showToast).toHaveBeenCalledWith("failed", false);
  publish.click();
  await settle();
  const [url, request] = window.csrfFetch.mock.calls[1];
  expect([url, request.method, request.body.get("logo").type]).toEqual(["/admin/logo", "POST", "image/png"]);
  expect(document.querySelector("[data-vt-logo-preview]").src).toContain("/admin/logo?");
  document.querySelector("[data-vt-logo-remove]").click();
  await settle();
  expect(window.csrfFetch).toHaveBeenLastCalledWith("/admin/logo", {method:"DELETE"});
  expect(document.querySelector("[data-vt-logo-preview]").hidden).toBe(true);
});

test("moving a sticker restores the previous pack on failure and refreshes both pack counts on success", async () => {
  let pack = "default";
  let accept = false;
  window.fetch = async () => json({stickers:[{name:"cat", url:"/cat.png", pack_id:pack}]});
  window.csrfFetch = jest.fn(async (url, opts) => {
    if (url.endsWith("/packs")) return json({packs:[{id:"default", name:"A"}, {id:"party",name:"B"}]});
    expect(url).toBe("/admin/stickers/cat/assign");
    if (accept) pack = JSON.parse(opts.body).pack_id;
    return json(accept ? {} : {error:"failed"}, accept);
  });
  document.body.innerHTML = '<div id="assets-grid"></div>';
  loadScript("admin-stickers.js");
  document.dispatchEvent(new CustomEvent("admin-route-mount", { detail: { route: "assets", leaf: "stickers" } }));
  await settle();
  const select = document.querySelector("[data-move-sticker]");
  for (accept of [false, true]) {
    select.value = "party";
    select.dispatchEvent(new Event("change", {bubbles:true}));
    await settle();
    expect(document.querySelector("[data-move-sticker]").value).toBe(accept ? "party" : "default");
  }
  expect(document.querySelector('[data-pack="default"] .admin-stickers-pack-count').textContent).toBe("0");
  expect(document.querySelector('[data-pack="party"] .admin-stickers-pack-count').textContent).toBe("1");
});

test("broadcast sends the effect on the clicked card and reports forwarding failure", async () => {
  document.body.insertAdjacentHTML("beforeend", '<div id="effectsList"></div>');
  window.csrfFetch = jest.fn(async (url) => url === "/admin/effects" ?
    json({effects:[{name:"bounce"}]}) : json({error:"failed"}, false));
  loadScript("admin-effects-mgmt.js");
  await window.AdminEffects.init();
  const fire = document.querySelector('[data-role="fire"]');
  fire.click();
  await settle();
  expect(window.csrfFetch).toHaveBeenCalledWith("/admin/effects/bounce/fire", {method:"POST"});
  expect(window.showToast).toHaveBeenCalledWith("failed", false);
  expect(fire.disabled).toBe(false);
  window.csrfFetch.mockResolvedValueOnce(json({fired:true}));
  fire.click();
  await settle();
  expect(window.showToast).toHaveBeenLastCalledWith(zh.effectBroadcastSent, true);
});

test("history export accepts arbitrary whole hours within the API range and all three formats", () => {
  loadScript("admin-sessions.js");
  document.dispatchEvent(new CustomEvent("admin-route-mount", { detail: { route: "viewer" } }));
  const form = document.querySelector('form[action="/admin/history/export"]');
  expect(form.method).toBe("get");
  for (const hours of ["0", "169", "1.5"]) {
    form.elements.hours.value = hours;
    expect(form.checkValidity()).toBe(false);
  }
  form.elements.hours.value = "37";
  for (const format of ["csv","json","srt"]) {
    form.elements.format.value = format;
    expect(Object.fromEntries(new FormData(form))).toEqual({hours:"37",format});
    expect(form.checkValidity()).toBe(true);
  }
});
