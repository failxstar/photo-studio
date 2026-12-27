import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { get } from "node:http";
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import { pageWords, prefixesOf, wordsIn } from "./seo-words.mjs";

const require = createRequire(import.meta.url);
const { parse } = require("next/dist/compiled/node-html-parser");
const site = "https://avisstudio.in";
const studio = require("../content/cms/studio.json");
const live = process.argv[2] === "--live";
const port = Number(process.argv[2] || 3000);

async function request(path, host = "avisstudio.in") {
  if (live) {
    const response = await fetch(`https://${host}${path}`, {
      redirect: "manual",
      signal: AbortSignal.timeout(20000),
    });
    return {
      status: response.status,
      headers: Object.fromEntries(response.headers),
      html: await response.text(),
    };
  }
  return new Promise((resolve, reject) => {
    get({ hostname: "127.0.0.1", port, path, headers: { host } }, (res) => {
      let html = "";
      res.setEncoding("utf8");
      res.on("data", (chunk) => { html += chunk; });
      res.on("end", () => resolve({ status: res.statusCode, headers: res.headers, html }));
      res.on("error", reject);
    }).on("error", reject);
  });
}

function checkHeaders(response, path) {
  const headers = response.headers;
  assert.equal(headers["cross-origin-opener-policy"], "same-origin", path);
  assert.match(headers["strict-transport-security"], /^max-age=63072000; includeSubDomains; preload$/i);
  const csp = headers["content-security-policy"];
  assert.match(csp, /object-src 'none'/);
  assert.match(csp, /base-uri 'none'/);
  const scripts = csp.split(";").find((d) => d.trim().startsWith("script-src "));
  assert.match(scripts, /'strict-dynamic'/);
  assert.doesNotMatch(scripts, /'unsafe-inline'|'unsafe-eval'/);
  for (const script of parse(response.html).querySelectorAll("script")) {
    if (script.getAttribute("type") === "application/ld+json") continue;
    const hash = script.hasAttribute("src") ? script.getAttribute("integrity")
      : "sha256-" + createHash("sha256").update(script.rawText.replace(/\r\n?/g, "\n")).digest("base64");
    assert.ok(hash && scripts.includes(`'${hash}'`), `${path}: missing script hash ${hash}`);
  }
}

const robots = await request("/robots.txt");
assert.equal(robots.status, 200);
assert.ok(robots.html.includes(`Sitemap: ${site}/sitemap.xml`));
assert.ok(robots.html.includes(`Sitemap: ${site}/video-sitemap.xml`));
assert.ok(robots.html.includes("Disallow: /api/"));
assert.doesNotMatch(robots.html, /Disallow: \/(?:thank-you)?\s/);
const sitemap = await request("/sitemap.xml");
assert.equal(sitemap.status, 200);
const urls = [...sitemap.html.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
const images = new Set([...sitemap.html.matchAll(/<image:loc>([^<]+)<\/image:loc>/g)].map((m) => m[1]));
assert.ok(images.size > 0);
const routes = new Set(urls.map((url) => new URL(url).pathname));
assert.equal(routes.size, urls.length);
assert.ok(routes.has("/") && !routes.has("/thank-you"));
const llms = await request("/llms.txt");
assert.equal(llms.status, 200);
assert.match(llms.html, /^# Avis Studio\r?\n/);
const pages = new Map([...llms.html.matchAll(/^- \[([^\]]+)\]\((https:\/\/avisstudio\.in\/[^)]*)\)/gm)]
  .map(([, label, href]) => [label, new URL(href)]));
for (const label of ["Home", "Services", "Packages", "Portfolio", "Service Areas", "Contact"]) {
  assert.ok(pages.has(label), `Missing llms.txt link: ${label}`);
}
for (const { pathname } of pages.values()) assert.ok(routes.has(pathname), pathname);
const captions = await request("/captions/reel-wed-grand.en.vtt");
assert.equal(captions.status, 200);
assert.match(captions.headers["content-type"], /^text\/vtt/);
assert.match(captions.html, /^WEBVTT\s+00:00:00\.000 --> /);
const expectedWords = new Set();
if (!live) {
  const queries = new Map();
  for (const row of readFileSync("docs/seo-queries.csv", "utf8").trim().split(/\r?\n/).slice(1)) {
    const [query, destination] = row.split(",");
    assert.ok(urls.includes(destination), `Missing search destination for ${query}`);
    assert.ok(!queries.has(query.toLowerCase()), `Duplicate query: ${query}`);
    queries.set(query.toLowerCase(), destination);
  }
  for (const brand of ["avis studio", "avis studio tirupur", "avis studio tiruppur"]) {
    assert.equal(queries.get(brand), `${site}/`);
  }
  for (const word of wordsIn([...queries.keys()].join(" "))) expectedWords.add(word);
  const built = JSON.parse(readFileSync(".next/prerender-manifest.json", "utf8"));
  for (const route of Object.keys(built.routes)) {
    if (route !== "/thank-you" && built.routes[route].dataRoute?.endsWith(".rsc") && !route.startsWith("/_")) {
      assert.ok(routes.has(route), `Page missing from sitemap: ${route}`);
    }
  }
}
const titles = new Set();
const descriptions = new Set();
const links = new Map();
const videoMap = await request("/video-sitemap.xml");
assert.equal(videoMap.status, 200);
assert.match(videoMap.headers["content-type"], /xml/);
assert.match(videoMap.html, /xmlns:video="http:\/\/www.google.com\/schemas\/sitemap-video\/1.1"/);
const videoEntries = new Map();
const clips = new Set();
for (const [, entry] of videoMap.html.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
  const fields = Object.fromEntries([...entry.matchAll(/<([\w:]+)>([^<]+)<\/\1>/g)].map(([, key, text]) => [key, parse(text).text]));
  assert.ok(urls.includes(fields.loc) && fields.loc.startsWith(`${site}/films/`));
  assert.ok(!videoEntries.has(fields.loc) && !clips.has(fields["video:content_loc"]));
  videoEntries.set(fields.loc, fields);
  clips.add(fields["video:content_loc"]);
}
assert.ok(videoEntries.size > 0);
assert.equal(videoEntries.size, urls.filter((url) => url.startsWith(`${site}/films/`)).length);
let preloads;
for (const url of urls) {
  const path = new URL(url).pathname;
  assert.equal(url, site + path);
  const response = await request(path);
  assert.equal(response.status, 200, path);
  checkHeaders(response, path);
  assert.doesNotMatch(response.headers["x-robots-tag"] || "", /noindex|none/i, path);
  const dom = parse(response.html);
  if (!live) for (const word of pageWords(response.html)) expectedWords.add(word);
  const one = (selector) => {
    const nodes = dom.querySelectorAll(selector);
    assert.equal(nodes.length, 1, `${path} ${selector}`);
    return nodes[0];
  };
  const title = one("title").text.trim();
  const description = one('meta[name="description"]').getAttribute("content");
  assert.ok(title && !titles.has(title) && !/avis studio.*avis studio/i.test(title), path);
  assert.ok(description && !descriptions.has(description), path);
  titles.add(title);
  descriptions.add(description);
  assert.ok(one("h1").text.trim(), path);
  assert.equal(dom.querySelectorAll('meta[name="keywords"]').length, 0, path);
  assert.equal(new URL(one('link[rel="canonical"]').getAttribute("href")).href, url);
  assert.equal(new URL(one('meta[property="og:url"]').getAttribute("content")).href, url);
  assert.equal(one('meta[property="og:title"]').getAttribute("content"), title);
  assert.equal(one('meta[name="twitter:title"]').getAttribute("content"), title);
  assert.doesNotMatch(one('meta[name="robots"]').getAttribute("content"), /noindex/i);
  const schemas = dom.querySelectorAll('script[type="application/ld+json"]').map((s) => JSON.parse(s.rawText));
  const business = schemas.find((s) => s["@type"] === "LocalBusiness");
  assert.equal(business?.["@id"], `${site}/#business`);
  assert.equal(business.name, "Avis Studio");
  assert.equal(business.url, `${site}/`);
  assert.ok(business.sameAs.includes(studio.brand.address.directionsUrl));
  assert.equal(business.telephone, studio.brand.phoneHref.slice(4));
  assert.equal(business.founder.name, studio.brand.owner);
  assert.equal(business.founder.worksFor["@id"], business["@id"]);
  assert.equal(business.hasMap, studio.brand.address.directionsUrl);
  assert.ok(business.sameAs.includes(studio.brand.instagramUrl.split("?")[0]));
  assert.equal(one('meta[property="og:site_name"]').getAttribute("content"), business.name);
  assert.equal(business.address.postalCode, studio.brand.address.postalCode, path);
  assert.doesNotMatch(dom.text, /Tirup+ur(?: \(Tirupur\))?(?:, Tamil Nadu)?\s+641602/i, path);
  assert.ok(!business.aggregateRating && !business.review);
  assert.doesNotMatch(JSON.stringify(schemas), /"@type":"(?:Review|AggregateRating)"/, path);
  const types = { films: "VideoObject", areas: "Service", services: "Service", packages: "Service", portfolio: "ImageGallery", blog: "BlogPosting" };
  const [, group, slug] = path.split("/");
  if (slug) {
    assert.equal(schemas.find((s) => s["@type"] === "BreadcrumbList")?.itemListElement.at(-1).item, url);
    assert.ok(schemas.some((s) => s["@type"] === types[group]), path);
  }
  if (group === "portfolio" && slug) {
    const gallery = schemas.find((s) => s["@type"] === "ImageGallery");
    for (const img of gallery.image) {
      assert.equal(img["@type"], "ImageObject", `${path}: ImageObject type`);
      assert.equal(img.creator?.["@type"], "Organization", `${path}: creator Organization type`);
      assert.equal(img.license, `${site}/about#license`, `${path}: license URL`);
      assert.equal(img.acquireLicensePage, `${site}/contact`, `${path}: acquireLicensePage URL`);
      assert.ok(img.creditText && img.copyrightNotice, `${path}: creditText & copyrightNotice`);
    }
  }
  if (group === "films" && slug) {
    const video = one("main video");
    const data = schemas.filter((s) => s["@type"] === "VideoObject");
    assert.equal(data.length, 1);
    const [film] = data;
    const fields = videoEntries.get(url);
    assert.equal(film.url, url);
    assert.equal(film.mainEntityOfPage, url);
    assert.equal(film.name, one("h1").text.trim());
    assert.equal(film.description, description);
    assert.equal(film.name, fields["video:title"]);
    assert.equal(film.description, fields["video:description"]);
    assert.equal(film.duration, `PT${fields["video:duration"]}S`);
    assert.equal(film.datePublished, fields["video:publication_date"]);
    assert.match(film.uploadDate, /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:Z|[+-]\d{2}:\d{2})$/);
    assert.ok(Date.parse(film.datePublished) <= Date.parse(film.uploadDate));
    assert.ok(Date.parse(film.uploadDate) <= Date.now());
    assert.equal(film.thumbnailUrl, fields["video:thumbnail_loc"]);
    assert.equal(film.contentUrl, fields["video:content_loc"]);
    assert.equal(film.contentUrl, site + video.getAttribute("src"));
    assert.equal(film.thumbnailUrl, site + video.getAttribute("poster"));
    assert.equal(film.thumbnailUrl, one('meta[property="og:image"]').getAttribute("content"));
    assert.ok(film.contentUrl.startsWith(`${site}/videos/`));
    if (live) {
      const sample = await fetch(film.contentUrl, {
        headers: { Range: "bytes=0-63" }, redirect: "manual", signal: AbortSignal.timeout(20000),
      });
      assert.equal(sample.status, 206, film.contentUrl);
      assert.match(sample.headers.get("content-type"), /^video\/mp4/);
      assert.match(sample.headers.get("content-range"), /^bytes 0-63\/\d+$/);
      assert.ok(Buffer.from(await sample.arrayBuffer()).includes("ftyp"));
    } else {
      assert.ok(readFileSync(`public${video.getAttribute("src")}`).includes("vide"));
    }
  }
  if (path === "/" || path === "/films/muhurtham") {
    const track = one('video[src="/videos/reel-wed-grand.mp4"] track[kind="captions"]');
    assert.equal(track.getAttribute("src"), "/captions/reel-wed-grand.en.vtt");
    assert.equal(track.getAttribute("srclang"), "en");
  }
  if (path === "/" || path === "/pricing") {
    const details = dom.querySelectorAll("a").filter((a) => a.text.trim() === "See Photos, Reels & Details");
    assert.equal(details.length, 4);
    assert.equal(new Set(details.map((a) => a.getAttribute("aria-label"))).size, 4);
    for (const link of details) assert.ok(link.getAttribute("aria-label").startsWith(link.text.trim()));
  }
  if (path === "/") {
    assert.equal(pages.get("Service Areas").hash, "#service-areas");
    one("#service-areas");
    one('div[role="img"][aria-label="4.9 out of 5 stars"]');
    assert.equal(dom.querySelectorAll("div[aria-label]:not([role])").length, 0);
    const posts = dom.querySelectorAll('a[aria-label^="View Instagram post:"] img');
    assert.equal(posts.length, 12);
    for (const image of posts) assert.equal(image.getAttribute("alt"), "");
    const first = one('[data-hero-slide="initial"] img');
    assert.equal(first.getAttribute("fetchpriority"), "high");
    assert.notEqual(first.getAttribute("loading"), "lazy");
    assert.match(first.getAttribute("src"), /ig-extra-kerala-couple/);
    assert.equal(dom.querySelectorAll('link[rel="stylesheet"]').length, 0);
    assert.ok(dom.querySelectorAll('head meta[name="google-site-verification"]').some(
      (tag) => tag.getAttribute("content") === "mAzqf_IfYpC9kk08ck83PaxRxlMO62mXPbdHkNM0p7s"
    ), "Missing Google Search Console ownership tag");
    assert.match(title, /^Avis Studio Tiruppur\b/);
    assert.match(one("h1").text, /Avis Studio Tiruppur/);
    const websites = schemas.filter((s) => s["@type"] === "WebSite");
    assert.equal(websites.length, 1);
    const [website] = websites;
    const home = schemas.find((s) => s["@type"] === "WebPage");
    assert.equal(website.name, business.name);
    assert.equal(website.url, url);
    assert.equal(website.publisher["@id"], business["@id"]);
    assert.equal(home.mainEntity["@id"], business["@id"]);
    assert.equal(home.isPartOf["@id"], website["@id"]);
    assert.equal(home.name, title);
    assert.equal(home.url, url);
    const icon = dom.querySelectorAll('link[rel="icon"]').find((tag) => tag.getAttribute("sizes") === "192x192");
    const iconURL = new URL(icon.getAttribute("href"), site);
    assert.equal(iconURL.origin, site);
    const iconResponse = await request(iconURL.pathname + iconURL.search);
    assert.equal(iconResponse.status, 200);
    assert.match(iconResponse.headers["content-type"], /^image\/png/);
    const fallback = await request("/favicon.ico");
    assert.equal(fallback.status, 200);
    assert.match(fallback.headers["content-type"], /^image\/(?:x-icon|vnd\.microsoft\.icon)/);
    preloads = dom.querySelectorAll('link[rel="preload"][as="image"]').length;
    assert.ok(preloads <= 2, `Excess homepage image preloads: ${preloads}`);
  }
  if (path === "/areas/tiruppur") {
    assert.ok(one("main [lang=ta]").text.includes("திருப்பூர்"));
    assert.match(title, /^Avis Studio in Kumar Nagar/);
    assert.ok(description.includes(studio.brand.address.postalCode));
    assert.ok(dom.querySelectorAll("main a").some((a) => a.getAttribute("href") === "/" && a.text.includes("Avis Studio")));
    assert.ok(dom.querySelectorAll("main a").some((a) => a.getAttribute("href") === business.hasMap));
  }
  if (path === "/about" || path === "/contact") {
    const page = schemas.find((s) => s["@type"] === (path === "/about" ? "AboutPage" : "ContactPage"));
    assert.equal(page.mainEntity["@id"], business["@id"]);
    assert.equal(page.isPartOf["@id"], `${site}/#website`);
    assert.match(one("h1").text, /Avis Studio Tiruppur/);
    assert.ok(dom.querySelectorAll("main a").some((link) => link.getAttribute("href") === studio.brand.phoneHref));
    if (path === "/about") {
      assert.equal(page.mentions["@id"], business.founder["@id"]);
      assert.equal(business.founder["@id"], `${url}#${one("section#founder").id}`);
    }
  }
  const targets = dom.querySelectorAll("a[href]").map((a) => new URL(a.getAttribute("href"), url))
    .filter((target) => target.origin === site).map((target) => target.pathname);
  for (const target of targets) assert.ok(routes.has(target), `Unexpected link: ${path} → ${target}`);
  links.set(path, targets);
  images.add(one('meta[property="og:image"]').getAttribute("content"));
}

const reachable = new Set(["/"]);
for (const path of reachable) for (const target of links.get(path)) reachable.add(target);
assert.deepEqual(reachable, routes, "Some pages are unreachable from the homepage");
for (const url of videoEntries.keys()) assert.ok(links.get("/films").includes(new URL(url).pathname));
if (!live) {
  const prefixes = new Set(readFileSync("docs/seo-prefixes.csv", "utf8").trim().split(/\r?\n/).slice(1));
  const chains = new Set(readFileSync("docs/seo-prefixes.txt", "utf8").trim().split(/\r?\n/));
  assert.ok(chains.has("photo: p → ph → pho → phot → photo"));
  for (const word of expectedWords) {
    const parts = prefixesOf(word);
    assert.ok(chains.has(`${word}: ${parts.join(" → ")}`), `Missing chain: ${word}`);
    for (const prefix of parts) assert.ok(prefixes.has(`${word},${prefix}`), `Missing prefix: ${word} / ${prefix}`);
  }
  console.log(`Checked prefix chains for ${expectedWords.size} words.`);
}
console.log(`Checked ${clips.size} individual films and video sitemap entries.`);
for (const image of images) {
  assert.ok(image.startsWith(`${site}/images/`), image);
  const response = await request(new URL(image).pathname);
  assert.equal(response.status, 200, image);
  assert.match(response.headers["content-type"], /^image\//);
}
for (const path of ["/portfolio?category=Wedding%20Events", "/contact?package=Essential"]) {
  const dom = parse((await request(path)).html);
  assert.equal(dom.querySelector('link[rel="canonical"]').getAttribute("href"), site + path.split("?")[0]);
}
const confirmation = await request("/thank-you");
assert.match(confirmation.html, /name="robots" content="noindex/);
const missing = await request("/services/does-not-exist");
assert.equal(missing.status, 404);
checkHeaders(missing, "404");
const legacy = await request("/weddings/arjun-keerthana-tiruppur-wedding");
assert.equal(legacy.status, 308);
assert.equal(new URL(legacy.headers.location, site).href, `${site}/portfolio/arjun-keerthana-tiruppur-wedding`);
for (const host of ["www.avisstudio.in", "photo-studio-three-gray.vercel.app", "photo-studio-iiu9.vercel.app"]) {
  for (const path of ["/", "/pricing?source=test", "/films/tiruppur-wedding"]) {
    const alias = await request(path, host);
    assert.equal(alias.status, 308, `${host}${path}`);
    assert.equal(new URL(alias.headers.location, `https://${host}`).href, site + path);
  }
}
console.log(`Passed: ${routes.size} canonical pages, ${images.size} image URLs, ${preloads} homepage image preloads, internal links, robots, redirects and 404.`);
