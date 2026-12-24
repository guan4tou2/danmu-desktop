const loadScript = require("./helpers/load-script");

// 插件設定表單（2026-12-24）：插件宣告 settings_schema，後台畫成表單、存回去。
describe("AdminPluginSettings", () => {
  let posts, server;

  const SCHEMA = [
    { key: "reply", type: "text", label: { zh: "回覆", en: "Reply" }, help: "plain help", max_length: 10, default: "hi" },
    { key: "delay", type: "number", label: "Delay", min: 0, max: 10, default: 1, integer: false },
    { key: "loud", type: "bool", label: { ja: "大声" }, default: false },
    { key: "mode", type: "select", label: "Mode", options: [{ value: "a", label: { zh: "甲", en: "A" } }, { value: "b", label: "B" }], default: "a" },
    { key: "color", type: "color", label: "Colour", default: "FFD700" },
    { key: "notes", type: "textarea", label: "Notes", max_length: 200, default: "" },
  ];

  beforeEach(() => {
    document.body.innerHTML = `
      <button type="button" class="admin-plugins-settings-btn" data-plugin-name="p&lt;1" aria-expanded="false" aria-controls="panel"></button>
      <div class="admin-plugins-settings" id="panel" data-plugin-name="p<1" hidden></div>`;
    window.ServerI18n = { currentLang: "zh", t: (k, v) => k + (v ? JSON.stringify(v) : "") };
    window.AdminUtils = {
      escapeHtml: (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"),
    };
    server = { reply: "hi", delay: 1, loud: false, mode: "a", color: "FFD700", notes: "" };
    posts = [];
    global.fetch = jest.fn(async () => ({ ok: true, json: async () => ({ schema: SCHEMA, values: { ...server }, defaults: {} }) }));
    window.csrfFetch = jest.fn(async (url, opts) => {
      const body = JSON.parse(opts.body);
      posts.push([url, body]);
      if (body.values && body.values.reply === "toolongtoolong") {
        return { ok: false, status: 400, json: async () => ({ code: "invalid_setting", field: "reply", reason: "too_long" }) };
      }
      if (body.values) Object.assign(server, body.values);
      return { ok: true, status: 200, json: async () => ({ values: server }) };
    });
    loadScript("admin-plugin-settings.js");
  });

  afterEach(() => { delete window.AdminPluginSettings; });

  test("labels follow the interface language, then en, then any", () => {
    const pick = window.AdminPluginSettings.pickText;
    expect(pick({ zh: "回覆", en: "Reply" }, "zh")).toBe("回覆");
    expect(pick({ zh: "回覆", en: "Reply" }, "ko")).toBe("Reply");
    expect(pick({ ja: "大声" }, "zh")).toBe("大声");
    expect(pick("plain", "ja")).toBe("plain");
    expect(pick(null, "zh")).toBe("");
  });

  test("colours go to the colour input with # and come back without", () => {
    expect(window.AdminPluginSettings.toColorInput("FFD700")).toBe("#ffd700");
    expect(window.AdminPluginSettings.toColorInput("nope")).toBe("#ffffff");
  });

  test("errors name the limit", () => {
    const e = window.AdminPluginSettings.errorText;
    expect(e(SCHEMA[0], "too_long")).toBe('pluginsSettingErrTooLong{"n":10}');
    expect(e(SCHEMA[1], "max")).toBe('pluginsSettingErrMax{"n":10}');
    expect(e(null, "whatever")).toBe("pluginsSettingErrType");
  });

  test("the plugin name is escaped in the address", () => {
    expect(window.AdminPluginSettings.settingsUrl("a/b c")).toBe("/admin/plugins/a%2Fb%20c/settings");
  });

  async function open() {
    const btn = document.querySelector(".admin-plugins-settings-btn");
    window.AdminPluginSettings.toggle(btn);
    await new Promise((r) => setTimeout(r, 0));
    await new Promise((r) => setTimeout(r, 0));
    return document.querySelector("#panel form");
  }

  test("opening draws every field with its current value", async () => {
    const form = await open();
    expect(document.getElementById("panel").hidden).toBe(false);
    expect(document.querySelector(".admin-plugins-settings-btn").getAttribute("aria-expanded")).toBe("true");
    expect(fetch).toHaveBeenCalledWith("/admin/plugins/p%3C1/settings", expect.anything());
    expect(form.querySelector('label[for$="-f-reply"]').textContent).toBe("回覆");
    expect(form.querySelector('[data-ps-key="color"]').value).toBe("#ffd700");
    expect(form.querySelector('[data-ps-key="mode"]').options[0].textContent).toBe("甲");
    expect(form.querySelector('[data-ps-key="loud"]').type).toBe("checkbox");
    expect(form.querySelector('[data-ps-key="notes"]').tagName).toBe("TEXTAREA");
    // 每欄都有一條空的錯誤列，出錯時不會跳版
    expect(form.querySelectorAll(".admin-ps-err").length).toBe(SCHEMA.length);
  });

  test("saving sends the form's values in the server's format", async () => {
    const form = await open();
    form.querySelector('[data-ps-key="reply"]').value = "yo";
    form.querySelector('[data-ps-key="delay"]').value = "2.5";
    form.querySelector('[data-ps-key="loud"]').checked = true;
    form.querySelector('[data-ps-key="color"]').value = "#00ff88";
    form.dispatchEvent(new Event("submit", { cancelable: true }));
    await new Promise((r) => setTimeout(r, 0));
    await new Promise((r) => setTimeout(r, 0));
    expect(posts[0]).toEqual(["/admin/plugins/p%3C1/settings", {
      values: { reply: "yo", delay: 2.5, loud: true, mode: "a", color: "00FF88", notes: "" },
    }]);
    await new Promise((r) => setTimeout(r, 80)); // 狀態字晚一拍填，螢幕閱讀器才念得到
    expect(document.querySelector("[data-ps-status]").textContent).toBe("pluginsSettingsSaved");
    // 表單重畫後焦點回到「儲存」
    expect(document.activeElement).toBe(document.querySelector('#panel button[type="submit"]'));
  });

  test("a rejected field is marked and focused, nothing else changes", async () => {
    const form = await open();
    const reply = form.querySelector('[data-ps-key="reply"]');
    reply.value = "toolongtoolong";
    form.dispatchEvent(new Event("submit", { cancelable: true }));
    await new Promise((r) => setTimeout(r, 0));
    expect(reply.getAttribute("aria-invalid")).toBe("true");
    expect(document.activeElement).toBe(reply);
    expect(form.querySelector('[data-ps-field="reply"] .admin-ps-err').textContent).toBe('pluginsSettingErrTooLong{"n":10}');
    expect(form.querySelector("[data-ps-status]").classList.contains("is-error")).toBe(true);
    expect(server.reply).toBe("hi");
  });

  test("restore defaults sends reset", async () => {
    const form = await open();
    form.querySelector("[data-ps-reset]").click();
    await new Promise((r) => setTimeout(r, 0));
    expect(posts[0][1]).toEqual({ reset: true });
  });

  test("a load failure says so instead of an empty form", async () => {
    global.fetch = jest.fn(async () => ({ ok: false, status: 404 }));
    await open();
    expect(document.querySelector("#panel .admin-ps-loadfail").textContent).toBe("pluginsSettingsLoadFailed");
  });

  test("closing hides the panel", async () => {
    await open();
    window.AdminPluginSettings.toggle(document.querySelector(".admin-plugins-settings-btn"));
    expect(document.getElementById("panel").hidden).toBe(true);
  });

  test("labels, help, options and values from plugin code are escaped", () => {
    const html = window.AdminPluginSettings.renderField(
      { key: "x", type: "select", label: '<img src=x onerror=alert(1)>', help: '"><script>1</script>',
        options: [{ value: '"><b>', label: "<i>o</i>" }] },
      '"><b>', "f");
    const box = document.createElement("div");
    box.innerHTML = html;
    expect(box.querySelector("img, script, b, i")).toBeNull();
    expect(box.querySelector("label").textContent).toBe("<img src=x onerror=alert(1)>");
    expect(box.querySelector("option").value).toBe('"><b>');
    const text = window.AdminPluginSettings.renderField({ key: "t", type: "text", label: "T", max_length: 5 }, '" autofocus x="', "f");
    box.innerHTML = text;
    expect(box.querySelector("input").value).toBe('" autofocus x="');
    expect(box.querySelector("input").hasAttribute("autofocus")).toBe(false);
  });

  test("panel ids differ for names that only differ in punctuation", () => {
    const id = window.AdminPluginSettings.panelId;
    expect(id("a.b")).not.toBe(id("a_b"));
    expect(id("a.b")).toMatch(/^plugin-settings-[0-9a-f-]+$/);
  });

  test("a re-rendered list reopens the panels that were open", async () => {
    await open();
    const list = document.body;
    const names = window.AdminPluginSettings.openPanels(list);
    expect(names).toEqual(["p<1"]);
    document.body.innerHTML = `
      <button type="button" class="admin-plugins-settings-btn" data-plugin-name="p&lt;1" aria-expanded="false" aria-controls="panel"></button>
      <div class="admin-plugins-settings" id="panel" data-plugin-name="p<1" hidden></div>`;
    window.AdminPluginSettings.reopen(document.body, names);
    expect(document.getElementById("panel").hidden).toBe(false);
  });
});
