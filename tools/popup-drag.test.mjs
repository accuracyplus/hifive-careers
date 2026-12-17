// Sinu 17-12-2026 (item 13): the news pop-up closes on an outside click only when the press starts
// AND ends on the backdrop. Pressing inside (selecting text) and releasing outside keeps it open.
// Run: node --test tools/popup-drag.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const src = readFileSync(new URL("../src/app.jsx", import.meta.url), "utf8");
const m = /<div onMouseDown=\{(e => \{ newsDown\.current = [^}]*\})\} onClick=\{(e => \{ if \(e\.target === e\.currentTarget && newsDown\.current\) \{[^}]*\} \})\}/.exec(src);

test("the news pop-up's backdrop has the press-and-release rule", () => assert.ok(m, "pattern not found"));

// The two handlers from the source, run against a stand-in ref and close function.
const make = () => {
  const newsDown = { current: false }; let closed = 0; const setNewsModal = () => closed++;
  const f = new Function("newsDown", "setNewsModal", `return [${m[1]}, ${m[2]}];`);
  const [down, click] = f(newsDown, setNewsModal);
  return { down, click, closed: () => closed };
};

test("press inside, release outside: stays open", () => {
  const h = make(), backdrop = {}, text = {};
  h.down({ target: text, currentTarget: backdrop });
  h.click({ target: backdrop, currentTarget: backdrop });
  assert.equal(h.closed(), 0);
});

test("press and release on the backdrop: closes", () => {
  const h = make(), backdrop = {};
  h.down({ target: backdrop, currentTarget: backdrop });
  h.click({ target: backdrop, currentTarget: backdrop });
  assert.equal(h.closed(), 1);
});
