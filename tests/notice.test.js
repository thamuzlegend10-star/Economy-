import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");

test("the site front page is only a closure card with an apology", () => {
  assert.match(html, /<h1>We are sorry, Economy has closed<\/h1>/);
  assert.match(html, /can no longer be played/);
});

test("the front page loads no script and no game file, so the game cannot start", () => {
  assert.ok(!/<script/i.test(html), "no script tag");
  assert.ok(!/(src|href)="(js|css)\//.test(html), "no link to the game's js or css");
  assert.ok(!/modulepreload|importmap/i.test(html));
});
