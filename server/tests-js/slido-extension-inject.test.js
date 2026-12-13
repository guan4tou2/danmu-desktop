const fs = require("fs");
const path = require("path");
const script = fs.readFileSync(path.join(__dirname, "../../slido-extension/inject.js"), "utf8");

test("relative fetch and XHR use resolved URLs and ignore unrelated responses", async () => {
  const base = "https://app.sli.do";
  const endpoint = "/eu1/api/v0.5/events/qa/questions";
  const response = {
    url: base + endpoint, ok: true, headers: { get: () => "" },
    clone: () => ({ text: async () => "[]" }),
  };
  class MockXHR extends EventTarget {
    send() { this.dispatchEvent(new Event("load")); }
    getResponseHeader() { return ""; }
  }
  const page = {
    location: { origin: base }, postMessage: jest.fn(),
    fetch: async () => response, XMLHttpRequest: MockXHR,
  };
  new Function("window", script)(page);
  expect(await page.fetch(endpoint)).toBe(response);
  const stream = base + "/stream-sio/?transport=polling";
  for (const body of ["2", "3"]) {
    response.url = stream;
    response.clone = () => ({ text: async () => body });
    await page.fetch(stream);
  }
  const xhr = Object.assign(new MockXHR(), {
    responseURL: base + endpoint, responseText: "[]", status: 200,
  });
  xhr.send();
  xhr.responseURL = base + "/unrelated";
  xhr.send();
  expect(page.postMessage).toHaveBeenCalledTimes(2);
  for (const [msg] of page.postMessage.mock.calls) {
    expect(msg).toMatchObject({ url: base + endpoint, body: "[]" });
  }
  const batch = '2\x1e42["newQuestion",{}]';
  response.clone = () => ({ text: async () => batch });
  await page.fetch(stream);
  expect(page.postMessage.mock.calls[2][0].body).toBe(batch);
});
