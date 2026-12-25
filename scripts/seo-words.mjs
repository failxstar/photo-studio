import { createRequire } from "node:module";
import { readFileSync } from "node:fs";

const { parse } = createRequire(import.meta.url)("next/dist/compiled/node-html-parser");
const segmenter = new Intl.Segmenter("ta", { granularity: "grapheme" });

export function prefixesOf(word) {
  return Array.from(segmenter.segment(word), ({ index, segment }) => word.slice(0, index + segment.length));
}

export function wordsIn(text) {
  const tokens = text.normalize("NFC").toLowerCase().match(/[\p{L}\p{N}][\p{L}\p{M}\p{N}]*/gu) ?? [];
  return tokens.filter((word) => /\p{L}/u.test(word));
}

export function pageWords(html) {
  const doc = parse(html);
  const text = [doc.querySelector("title")?.text, doc.querySelector('meta[name="description"]')?.getAttribute("content")];
  function collect(node) {
    if (node.nodeType === 3) {
      text.push(node.text);
      return;
    }
    if (node.nodeType !== 1 || ["SCRIPT", "STYLE", "SVG", "TEMPLATE"].includes(node.tagName)) return;
    for (const key of ["alt", "title", "aria-label", "placeholder"]) text.push(node.getAttribute(key));
    for (const child of node.childNodes) collect(child);
  }
  collect(doc.querySelector("body"));
  return new Set(wordsIn(text.join(" ")));
}

export function builtWords() {
  const dir = new URL("../.next/server/app/", import.meta.url);
  const sitemap = readFileSync(new URL("sitemap.xml.body", dir), "utf8");
  const words = new Set();
  for (const [, path] of sitemap.matchAll(/<loc>https:\/\/avisstudio\.in\/([a-z0-9/-]*)<\/loc>/g)) {
    const html = readFileSync(new URL(`${path || "index"}.html`, dir), "utf8");
    for (const word of pageWords(html)) words.add(word);
  }
  if (!words.size) throw new Error("Build the production site before generating search prefixes.");
  return words;
}
