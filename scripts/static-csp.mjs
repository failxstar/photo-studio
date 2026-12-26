// Next 15's headers() runs before HTML exists. Finish the header rules after
// prerendering so each static page can keep its CDN cache and its own hashes.
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";

const read = (file) => readFileSync(`.next/${file}`, "utf8");
const manifest = JSON.parse(read("routes-manifest.json"));
const { routes } = JSON.parse(read("prerender-manifest.json"));
const integrity = JSON.parse(read("server/subresource-integrity-manifest.json"));
const key = "Content-Security-Policy";
const base = manifest.headers.flatMap((rule) => rule.headers).find((header) => header.key === key);
if (manifest.version !== 3 || !base) throw new Error("Review the Next.js CSP header integration.");

function securePage(file) {
  const hashes = new Set();
  const html = read(file).replace(
    /<link\b[^>]*href="\/_next\/static\/chunks\/webpack-[^"]+"[^>]*\/?>/gi,
    ""
  );
  const secured = html.replace(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi, (tag, attrs, body) => {
    if (attrs.includes('type="application/ld+json"')) return tag;
    const src = attrs.match(/\bsrc="([^"]+)"/)?.[1];
    if (!src) {
      // Trust only the App Router bootstrap and Flight payload from this build.
      if (!/^(?:\(self\.__next_f=|self\.__next_f\.push\()/.test(body)) {
        throw new Error(`Unexpected inline script in ${file}`);
      }
      hashes.add("sha256-" + createHash("sha256").update(body.replace(/\r\n?/g, "\n")).digest("base64"));
      return tag;
    }
    const asset = decodeURIComponent(src.split("?")[0].replace(/^\/_next\//, ""));
    const hash = integrity[asset];
    if (!src.startsWith("/_next/static/") || !hash?.startsWith("sha256-")) {
      throw new Error(`Missing integrity value for ${src} in ${file}`);
    }
    // Vercel appends its deployment/toolbar hook to the webpack runtime chunk after `npm run build`,
    // which invalidates a build-time SRI hash on that file. Load it via a hashed inline bootstrap
    // script so `'strict-dynamic'` trusts it without a brittle `integrity` attribute.
    if (src.startsWith("/_next/static/chunks/webpack-")) {
      const id = attrs.match(/\bid="([^"]+)"/)?.[1];
      const loader = `(function(){var s=document.createElement("script");s.src=${JSON.stringify(src)};${id ? `s.id=${JSON.stringify(id)};` : ""}s.async=true;(document.head||document.body).appendChild(s)})()`;
      hashes.add("sha256-" + createHash("sha256").update(loader).digest("base64"));
      return `<script>${loader}</script>`;
    }
    hashes.add(hash);
    // Next's SRI plugin covers bootstrap tags but omits some page chunks.
    if (attrs.includes(`integrity="${hash}"`)) return tag;
    return tag.replace("<script ", `<script integrity="${hash}" `);
  });
  if (!hashes.size) throw new Error(`No script hashes for ${file}`);
  if (secured !== html) writeFileSync(`.next/${file}`, secured);
  const sources = [...hashes].map((hash) => `'${hash}'`).join(" ");
  return `${base.value}; script-src 'self' 'strict-dynamic' ${sources}`;
}

const rules = [];
for (const [path, route] of Object.entries(routes)) {
  if (!route.dataRoute?.endsWith(".rsc") || path === "/_not-found") continue;
  if (!/^\/[a-z0-9/-]*$/.test(path) || route.initialRevalidateSeconds !== false) {
    throw new Error(`Expected a static route with a literal path: ${path}`);
  }
  const value = securePage(`server/app${path === "/" ? "/index" : path}.html`);
  rules.push({ source: path, regex: path === "/" ? "^/$" : `^${path}/?$`, headers: [{ key, value }] });
}
if (!rules.some((rule) => rule.source === "/")) throw new Error("Missing static homepage.");
const fallback = securePage("server/app/_not-found.html");
securePage("server/pages/404.html");
// Any unmatched document renders the static not-found page. More specific
// header rules below override this default for each known document.
base.value = fallback;
manifest.headers.push(...rules);
writeFileSync(".next/routes-manifest.json", JSON.stringify(manifest));
console.log(`Added script hashes for ${rules.length} static pages and the 404 page.`);
