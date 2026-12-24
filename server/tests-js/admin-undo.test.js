const loadScript = require("./helpers/load-script");

// 全域復原（D24，2026-12-24）：包住 csrfFetch，改設定前讀一份現況，成功才記；
// 復原把現況寫回去並讓目前的頁重畫。
describe("AdminUndo", () => {
  let inner, gets, toasts, mounts, onMount, server, plugins;

  beforeEach(() => {
    jest.useFakeTimers();
    document.body.innerHTML = '<div class="admin-dash-grid" data-active-route="viewer"></div><input id="txt">';
    window.ServerI18n = { t: (k, v) => k + (v ? JSON.stringify(v) : "") };
    toasts = [];
    window.showToast = (m, ok) => toasts.push([m, ok]);
    gets = [];
    // 假伺服器：/admin/update、/admin/Set 會真的改值，讓「改前／改後」比得出差異。
    server = { FontSize: [true, 16, 64, 32], Speed: [true, 1, 3, 1] };
    plugins = { a: { reply: "hi" }, b: { reply: "yo" } };
    const clone = (o) => JSON.parse(JSON.stringify(o));
    global.fetch = jest.fn(async (url) => {
      gets.push(url);
      const pm = /^\/admin\/plugins\/([^/]+)\/settings$/.exec(url);
      const body = pm ? { values: clone(plugins[decodeURIComponent(pm[1])] || {}) }
        : url === "/get_settings" ? clone(server)
        : url === "/admin/themes" ? { active: "default", themes: [] }
        : { enabled: false, hosts: [], extensions: ["png"], supported_extensions: ["png"] };
      return { ok: true, json: async () => body };
    });
    inner = jest.fn(async (url, opts) => {
      if (url === "/admin/update" || url === "/admin/Set") server.FontSize[3] += 1;
      if (url === "/admin/settings/restore") Object.assign(server, JSON.parse(opts.body));
      const pm = /^\/admin\/plugins\/([^/]+)\/settings$/.exec(url);
      if (pm) Object.assign(plugins[decodeURIComponent(pm[1])], JSON.parse(opts.body).values);
      return { ok: true, status: 200 };
    });
    window.csrfFetch = inner;
    mounts = [];
    onMount = (e) => mounts.push(e.detail);
    document.addEventListener("admin-undo-applied", onMount);
    loadScript("admin-undo.js");
  });

  afterEach(() => {
    document.removeEventListener("admin-undo-applied", onMount);
    jest.useRealTimers();
    delete window.AdminUndo;
  });

  test("only settings changes count", () => {
    const d = window.AdminUndo.domainFor;
    expect(d("POST", "/admin/Set").id).toBe("style");
    expect(d("POST", "/admin/update").id).toBe("style");
    expect(d("POST", "/admin/options/Color/allowlist").id).toBe("style");
    expect(d("PATCH", "/admin/viewer-images").id).toBe("viewer-images");
    expect(d("PATCH", "/admin/display-layer").id).toBe("display-layer");
    expect(d("POST", "/admin/themes/active").id).toBe("theme");
    expect(d("POST", "/admin/plugins/example_auto_reply/settings").id).toBe("plugin-settings");
    expect(d("GET", "/admin/plugins/example_auto_reply/settings")).toBeNull();
    expect(d("POST", "/admin/plugins/enable")).toBeNull();
    expect(d("GET", "/admin/viewer-images")).toBeNull();
    expect(d("POST", "/admin/history/clear")).toBeNull();
    expect(d("POST", "/admin/integrations/fire-token/regenerate")).toBeNull();
  });

  test("a successful change is recorded; undo writes the snapshot back and redraws", async () => {
    await window.csrfFetch("/admin/update", { method: "POST", body: "{}" });
    expect(window.AdminUndo.size()).toBe(1);
    expect(document.querySelector(".admin-undo-bar").hidden).toBe(false);

    document.querySelector(".admin-undo-bar-btn").click();
    await jest.advanceTimersByTimeAsync(0);
    const restore = inner.mock.calls[inner.mock.calls.length - 1];
    expect(restore[0]).toBe("/admin/settings/restore");
    // 只寫回這次改到的鍵
    expect(JSON.parse(restore[1].body)).toEqual({ FontSize: [true, 16, 64, 32] });
    expect(server.FontSize[3]).toBe(32);
    expect(window.AdminUndo.size()).toBe(0);
    expect(mounts).toEqual([{ area: "style" }]);
    expect(toasts.pop()[0]).toContain("undoDone");
  });

  test("plugin settings: undo writes that plugin's old values back to its own address", async () => {
    await window.csrfFetch("/admin/plugins/a/settings", { method: "POST", body: JSON.stringify({ values: { reply: "new" } }) });
    expect(plugins.a.reply).toBe("new");
    // 另一個插件兩秒內的修改不併進去
    await window.csrfFetch("/admin/plugins/b/settings", { method: "POST", body: JSON.stringify({ values: { reply: "zz" } }) });
    expect(window.AdminUndo.size()).toBe(2);
    await window.AdminUndo.undo();
    await window.AdminUndo.undo();
    expect(plugins).toEqual({ a: { reply: "hi" }, b: { reply: "yo" } });
    expect(mounts).toEqual([{ area: "plugin-settings" }, { area: "plugin-settings" }]);
  });

  test("plugin settings saved unchanged leave nothing to undo", async () => {
    await window.csrfFetch("/admin/plugins/a/settings", { method: "POST", body: JSON.stringify({ values: { reply: "hi" } }) });
    expect(window.AdminUndo.size()).toBe(0);
  });

  test("a failed change is not recorded", async () => {
    inner.mockResolvedValueOnce({ ok: false, status: 400 });
    await window.csrfFetch("/admin/Set", { method: "POST" });
    expect(window.AdminUndo.size()).toBe(0);
  });

  test("rapid changes to one area become one step back to the start", async () => {
    await window.csrfFetch("/admin/update", { method: "POST" });
    jest.advanceTimersByTime(500);
    await window.csrfFetch("/admin/update", { method: "POST" });
    expect(window.AdminUndo.size()).toBe(1);
    jest.advanceTimersByTime(2500);
    await window.csrfFetch("/admin/update", { method: "POST" });
    await window.csrfFetch("/admin/viewer-images", { method: "PATCH" });
    expect(window.AdminUndo.size()).toBe(3);
  });

  test("the snapshot of viewer images drops read-only fields", async () => {
    await window.csrfFetch("/admin/viewer-images", { method: "PATCH" });
    await window.AdminUndo.undo();
    const restore = inner.mock.calls[inner.mock.calls.length - 1];
    expect(restore[1].method).toBe("PATCH");
    expect(JSON.parse(restore[1].body)).toEqual({ enabled: false, hosts: [], extensions: ["png"] });
  });

  test("undo itself is not recorded, and a failed undo keeps the entry", async () => {
    await window.csrfFetch("/admin/Set", { method: "POST" });
    inner.mockResolvedValueOnce({ ok: false, status: 500 });
    expect(await window.AdminUndo.undo()).toBe(false);
    expect(window.AdminUndo.size()).toBe(1);
    expect(await window.AdminUndo.undo()).toBe(true);
    expect(window.AdminUndo.size()).toBe(0);
    expect(await window.AdminUndo.undo()).toBe(false);
    expect(toasts.pop()[0]).toBe("undoNothing");
  });

  test("Cmd/Ctrl+Z undoes, except while typing", async () => {
    await window.csrfFetch("/admin/Set", { method: "POST" });
    const txt = document.getElementById("txt");
    const typing = new KeyboardEvent("keydown", { key: "z", metaKey: true, bubbles: true, cancelable: true });
    txt.dispatchEvent(typing);
    expect(typing.defaultPrevented).toBe(false);
    expect(window.AdminUndo.size()).toBe(1);

    const ev = new KeyboardEvent("keydown", { key: "z", ctrlKey: true, bubbles: true, cancelable: true });
    document.body.dispatchEvent(ev);
    expect(ev.defaultPrevented).toBe(true);
    await jest.advanceTimersByTimeAsync(0);
    expect(window.AdminUndo.size()).toBe(0);
  });

  test("as a deferred script it waits for admin.js to define csrfFetch", async () => {
    // defer 腳本執行時 readyState 是 "interactive"，csrfFetch 還沒定義。
    delete window.AdminUndo;
    const real = inner;
    delete window.csrfFetch;
    const rs = jest.spyOn(document, "readyState", "get").mockReturnValue("interactive");
    loadScript("admin-undo.js");
    window.csrfFetch = real; // admin.js 的 DOMContentLoaded 處理器
    document.dispatchEvent(new Event("DOMContentLoaded"));
    rs.mockRestore();
    expect(window.csrfFetch).not.toBe(real);
    await window.csrfFetch("/admin/Set", { method: "POST" });
    expect(window.AdminUndo.size()).toBe(1);
  });

  test("undoing a style change leaves keys another page changed meanwhile", async () => {
    await window.csrfFetch("/admin/update", { method: "POST" });
    server.Speed = [true, 1, 3, 2.5]; // 另一個分頁同時改的
    await window.AdminUndo.undo();
    expect(server.FontSize[3]).toBe(32);
    expect(server.Speed[3]).toBe(2.5);
  });

  test("a write that changes nothing is not recorded", async () => {
    inner.mockImplementationOnce(async () => ({ ok: true, status: 200 }));
    await window.csrfFetch("/admin/update", { method: "POST" });
    expect(window.AdminUndo.size()).toBe(0);
  });

  test("two quick undos do not run in parallel", async () => {
    await window.csrfFetch("/admin/update", { method: "POST" });
    jest.advanceTimersByTime(2500);
    await window.csrfFetch("/admin/update", { method: "POST" });
    expect(window.AdminUndo.size()).toBe(2);
    const a = window.AdminUndo.undo();
    const b = window.AdminUndo.undo();
    expect(await b).toBe(false);
    expect(await a).toBe(true);
    expect(window.AdminUndo.size()).toBe(1);
  });

  test("recorded writes go out in the order they were made", async () => {
    const order = [];
    inner.mockImplementation(async (url, opts) => { order.push(opts.body); return { ok: true, status: 200 }; });
    const p1 = window.csrfFetch("/admin/update", { method: "POST", body: "a" });
    const p2 = window.csrfFetch("/admin/update", { method: "POST", body: "b" });
    await Promise.all([p1, p2]);
    expect(order).toEqual(["a", "b"]);
  });

  test("an undo the server refuses (4xx) is dropped, a 5xx is kept", async () => {
    await window.csrfFetch("/admin/viewer-images", { method: "PATCH" });
    inner.mockResolvedValueOnce({ ok: false, status: 400 });
    expect(await window.AdminUndo.undo()).toBe(false);
    expect(window.AdminUndo.size()).toBe(0);
    await window.csrfFetch("/admin/viewer-images", { method: "PATCH" });
    inner.mockResolvedValueOnce({ ok: false, status: 503 });
    expect(await window.AdminUndo.undo()).toBe(false);
    expect(window.AdminUndo.size()).toBe(1);
  });

  test("theme undo asks the theme module to refetch", async () => {
    window.AdminThemes = { refresh: jest.fn() };
    await window.csrfFetch("/admin/themes/active", { method: "POST" });
    await window.AdminUndo.undo();
    expect(window.AdminThemes.refresh).toHaveBeenCalled();
    delete window.AdminThemes;
  });

  test("the prompt stays while the pointer or focus is on it", async () => {
    await window.csrfFetch("/admin/Set", { method: "POST" });
    const bar = document.querySelector(".admin-undo-bar");
    bar.dispatchEvent(new Event("mouseenter"));
    jest.advanceTimersByTime(10000);
    expect(bar.hidden).toBe(false);
    bar.dispatchEvent(new Event("mouseleave"));
    jest.advanceTimersByTime(6500);
    expect(bar.hidden).toBe(true);
  });

  test("the prompt disappears by itself", async () => {
    await window.csrfFetch("/admin/Set", { method: "POST" });
    jest.advanceTimersByTime(6500);
    expect(document.querySelector(".admin-undo-bar").hidden).toBe(true);
  });
});
