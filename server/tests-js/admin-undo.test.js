const loadScript = require("./helpers/load-script");

// 全域復原（D24，2026-12-24）：包住 csrfFetch，改設定前讀一份現況，成功才記；
// 復原把現況寫回去並讓目前的頁重畫。
describe("AdminUndo", () => {
  let inner, gets, toasts, mounts, onMount;

  beforeEach(() => {
    jest.useFakeTimers();
    document.body.innerHTML = '<div class="admin-dash-grid" data-active-route="viewer"></div><input id="txt">';
    window.ServerI18n = { t: (k, v) => k + (v ? JSON.stringify(v) : "") };
    toasts = [];
    window.showToast = (m, ok) => toasts.push([m, ok]);
    gets = [];
    global.fetch = jest.fn(async (url) => {
      gets.push(url);
      const body = url === "/get_settings" ? { FontSize: [true, 16, 64, 32] }
        : url === "/admin/themes" ? { active: "default", themes: [] }
        : { enabled: false, hosts: [], extensions: ["png"], supported_extensions: ["png"] };
      return { ok: true, json: async () => body };
    });
    inner = jest.fn(async () => ({ ok: true, status: 200 }));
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
    expect(JSON.parse(restore[1].body)).toEqual({ FontSize: [true, 16, 64, 32] });
    expect(window.AdminUndo.size()).toBe(0);
    expect(mounts).toEqual([{ area: "style" }]);
    expect(toasts.pop()[0]).toContain("undoDone");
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

  test("the prompt disappears by itself", async () => {
    await window.csrfFetch("/admin/Set", { method: "POST" });
    jest.advanceTimersByTime(6500);
    expect(document.querySelector(".admin-undo-bar").hidden).toBe(true);
  });
});
