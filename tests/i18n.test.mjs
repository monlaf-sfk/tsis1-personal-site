// Automated checks for the three-language content and the static markup.
// Run: node --test tests/
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const root = new URL("../", import.meta.url);
const read = (p) => readFileSync(new URL(p, root), "utf8");

const sandbox = { window: {} };
vm.runInNewContext(read("js/content.js"), sandbox);
const C = sandbox.window.CONTENT;
const LANGS = ["kk", "ru", "en"];

function shape(v) {
  if (Array.isArray(v)) return v.map(shape);
  if (v && typeof v === "object") return Object.fromEntries(Object.keys(v).sort().map((k) => [k, shape(v[k])]));
  return typeof v;
}
function strings(v, out = []) {
  if (typeof v === "string") out.push(v);
  else if (v && typeof v === "object") Object.values(v).forEach((x) => strings(x, out));
  return out;
}

test("T-01 all three languages exist", () => {
  for (const l of LANGS) assert.ok(C[l], `missing language ${l}`);
});

test("T-02 every language has identical structure (no missing keys or items)", () => {
  const en = JSON.stringify(shape(C.en));
  assert.equal(JSON.stringify(shape(C.ru)), en, "ru differs from en");
  assert.equal(JSON.stringify(shape(C.kk)), en, "kk differs from en");
});

test("T-03 no empty strings and no placeholder text", () => {
  for (const l of LANGS) {
    for (const s of strings(C[l])) {
      assert.ok(s.trim().length > 0, `${l}: empty string`);
      assert.doesNotMatch(s, /lorem|ipsum|TODO|TBD|xxx/i, `${l}: placeholder in "${s}"`);
    }
  }
});

test("T-04 Kazakh content uses Kazakh-specific letters", () => {
  const kk = strings(C.kk).join(" ");
  assert.match(kk, /[әғқңөұүһі]/i);
});

test("T-05 every data-i18n key in HTML resolves in every language", () => {
  const html = read("index.html");
  const keys = [...html.matchAll(/data-i18n="([^"]+)"/g)].map((m) => m[1]);
  const attrKeys = [...html.matchAll(/data-i18n-attr="([^"]+)"/g)].flatMap((m) => m[1].split(";").map((p) => p.split(":")[1]));
  assert.ok(keys.length > 10);
  for (const l of LANGS) {
    for (const k of [...keys, ...attrKeys]) {
      const v = k.split(".").reduce((o, x) => (o == null ? o : o[x]), C[l]);
      assert.equal(typeof v, "string", `${l}: key ${k} missing`);
    }
  }
});

test("T-06 HTML basics: lang, charset, viewport, one h1, skip link", () => {
  const html = read("index.html");
  assert.match(html, /<html lang="en">/);
  assert.match(html, /<meta charset="UTF-8">/i);
  assert.match(html, /name="viewport"/);
  assert.equal((html.match(/<h1[\s>]/g) || []).length, 1);
  assert.match(html, /class="skip" href="#main"/);
});

test("T-07 nav links and sections match in both directions", () => {
  const html = read("index.html");
  const hrefs = [...html.matchAll(/class="nav"[\s\S]*?<\/nav>/g)][0][0].match(/href="#([^"]+)"/g).map((h) => h.slice(7, -1));
  for (const id of hrefs) assert.match(html, new RegExp(`id="${id}"`), `no section #${id}`);
  const sections = [...html.matchAll(/<section class="section[^"]*" id="([^"]+)"/g)].map((m) => m[1]);
  assert.ok(sections.length >= 9);
  for (const id of sections) assert.ok(hrefs.includes(id), `section #${id} has no nav link`);
});

test("T-25 each language is written in the right script", () => {
  const cyr = (s) => (s.match(/[\u0400-\u04FF]/g) || []).length;
  const lat = (s) => (s.match(/[A-Za-z]/g) || []).length;
  const en = strings(C.en).join(" ");
  assert.equal(cyr(en), 0, "Cyrillic found in English content");
  for (const l of ["kk", "ru"]) {
    const s = strings(C[l]).join(" ");
    assert.ok(cyr(s) > lat(s) * 2, `${l}: mostly not Cyrillic`);
  }
  const ru = strings(C.ru).join(" ");
  assert.doesNotMatch(ru, /[әғқңөұүһі]/i, "Kazakh letters in Russian content");
});

test("T-08 external links open safely", () => {
  const html = read("index.html");
  for (const m of html.matchAll(/<a [^>]*target="_blank"[^>]*>/g)) {
    assert.match(m[0], /rel="noopener noreferrer"/, m[0]);
  }
});

test("T-09 no private data: phone numbers, GPA or street address", () => {
  const all = read("index.html") + read("js/content.js");
  assert.doesNotMatch(all, /(\+7|\b8)[\s(-]?7\d{2}[\s)-]?\d{3}/, "phone number found");
  assert.doesNotMatch(all, /GPA|3\.73/i, "grade found");
  assert.doesNotMatch(all, /ул\.|street|көшесі/i, "address found");
});

test("T-10 language buttons exist for kk, ru, en", () => {
  const html = read("index.html");
  for (const l of LANGS) assert.match(html, new RegExp(`data-lang="${l}"`));
});
