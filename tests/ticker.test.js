import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

test("the news bar keeps scrolling when the pointer is over it", () => {
  const css = readFileSync(new URL("../css/pixel.css", import.meta.url), "utf8");
  assert.ok(!/ticker[^{]*:(hover|focus)[^{]*\{[^}]*animation-play-state/.test(css), "no hover or focus rule may pause the news bar");
  assert.ok(/\.ticker-content\s*\{[^}]*animation:\s*tickerScroll[^}]*infinite/.test(css), "the scroll animation is still there");
});
