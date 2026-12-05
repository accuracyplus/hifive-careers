// The careers page, made ready for the visitor's phone (careers review 5, Sinu 5 Dec 2026).
// Until now the page shipped its code as JSX and the whole Babel compiler (about 630 KB) to turn it
// into JavaScript in every visitor's browser, plus every lucide icon (about 130 KB). Now:
//   src/app.jsx  ->  app.js     compiled here, once
//   the icons the page names  ->  icons.js   (only those; the same lucide drawings, 2px)
// and index.html loads both with a version stamp, so a new release is never mixed with an old copy.
// Cloudflare Pages runs no build: app.js, icons.js and index.html are committed after `npm --prefix tools run build`.
// `npm --prefix tools run check` fails if they are not up to date with src/app.jsx.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const require = createRequire(import.meta.url);
const Babel = require("@babel/standalone");
const lucide = require("lucide/dist/umd/lucide.js");
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const at = (f) => join(root, f);
const check = process.argv.includes("--check");

const src = readFileSync(at("src/app.jsx"), "utf8");
const head = "// Built from src/app.jsx by tools/build.mjs. Do not edit: change src/app.jsx and run: npm --prefix tools run build\n";
const js = head + Babel.transform(src, {
  presets: [["env", { targets: { chrome: "80", safari: "13", firefox: "78", edge: "80" }, modules: false }], "react"],
  comments: false, compact: false, retainLines: false,
}).code + "\n";

// Every icon the page can ask for: <Ic n="X" />, n={a ? 'X' : 'Y'}, and names kept in lists.
const named = new Set();
for (const m of src.matchAll(/['"]([A-Z][A-Za-z0-9]*)['"]/g)) if (lucide.icons[m[1]]) named.add(m[1]);
const names = [...named].sort();
const nodes = Object.fromEntries(names.map(n => [n, lucide.icons[n][2]]));
const icons = `// The lucide icons the careers page uses, and nothing else. Built by tools/build.mjs from lucide ${require("lucide/package.json").version}.
(function () {
  var R = window.React, N = ${JSON.stringify(nodes)};
  var camel = function (k) { return k.replace(/-([a-z])/g, function (_, c) { return c.toUpperCase(); }); };
  var make = function (name, kids) {
    var C = function (p) {
      var size = p.size == null ? 24 : p.size, rest = {};
      for (var k in p) if (["size", "color", "strokeWidth", "className", "children"].indexOf(k) < 0) rest[k] = p[k];
      return R.createElement("svg", Object.assign({ xmlns: "http://www.w3.org/2000/svg", width: size, height: size, viewBox: "0 0 24 24",
        fill: "none", stroke: p.color || "currentColor", strokeWidth: p.strokeWidth == null ? 2 : p.strokeWidth,
        strokeLinecap: "round", strokeLinejoin: "round", className: ["lucide", p.className].filter(Boolean).join(" ") }, rest),
        kids.map(function (c, i) { var a = { key: i }; for (var k in c[1]) a[camel(k)] = c[1][k]; return R.createElement(c[0], a); }));
    };
    C.displayName = name;
    return C;
  };
  var out = {};
  for (var n in N) out[n] = make(n, N[n]);
  window.LucideReact = out;
})();
`;

const stamp = (s) => createHash("sha256").update(s).digest("hex").slice(0, 10);
let html = readFileSync(at("index.html"), "utf8");
const next = html
  .replace(/<script src="\/icons\.js(\?v=[0-9a-f]*)?"><\/script>/, `<script src="/icons.js?v=${stamp(icons)}"></script>`)
  .replace(/<script src="\/app\.js(\?v=[0-9a-f]*)?"><\/script>/, `<script src="/app.js?v=${stamp(js)}"></script>`);
if (!/\/icons\.js\?v=/.test(next) || !/\/app\.js\?v=/.test(next)) throw new Error("index.html must load /icons.js and /app.js");

if (check) {
  const same = (f, s) => existsSync(at(f)) && readFileSync(at(f), "utf8") === s;
  const bad = [["app.js", js], ["icons.js", icons], ["index.html", next]].filter(([f, s]) => !same(f, s)).map(([f]) => f);
  if (bad.length) { console.error(`Not up to date with src/app.jsx: ${bad.join(", ")}. Run: npm --prefix tools run build`); process.exit(1); }
  console.log(`Up to date: app.js ${js.length} bytes, icons.js ${names.length} icons.`);
} else {
  writeFileSync(at("app.js"), js);
  writeFileSync(at("icons.js"), icons);
  writeFileSync(at("index.html"), next);
  console.log(`Built app.js (${js.length} bytes) and icons.js (${names.length} icons: ${names.join(", ")}).`);
}
