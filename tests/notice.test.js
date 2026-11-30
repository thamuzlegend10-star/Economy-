import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

test("the start menu carries the project-stopped card", () => {
  const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  assert.match(html, /id="stoppedCard"[^>]*>\s*<b>This project has been stopped<\/b>/);
  assert.ok(html.indexOf('id="stoppedCard"') > html.indexOf('id="menuMain"') && html.indexOf('id="stoppedCard"') < html.indexOf('id="mNew"'), "it sits above the buttons");
});
