import assert from "node:assert/strict";
import { get } from "node:http";
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";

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

const robots = await request("/robots.txt");
assert.equal(robots.status, 200);
assert.ok(robots.html.includes(`Sitemap: ${site}/sitemap.xml`));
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
  const prefixes = new Set(readFileSync("docs/seo-prefixes.csv", "utf8").trim().split(/\r?\n/).slice(1));
  const segmenter = new Intl.Segmenter("ta", {granularity: "grapheme"});
  for (const word of new Set([...queries.keys()].join(" ").match(/[\p{L}\p{M}\p{N}]+/gu))) {
    let prefix = "";
    for (const {segment} of segmenter.segment(word)) {
      prefix += segment;
      assert.ok(prefixes.has(`${word},${prefix}`), `Missing prefix: ${word} / ${prefix}`);
    }
  }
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
let preloads;
for (const url of urls) {
  const path = new URL(url).pathname;
  assert.equal(url, site + path);
  const response = await request(path);
  assert.equal(response.status, 200, path);
  assert.doesNotMatch(response.headers["x-robots-tag"] || "", /noindex|none/i, path);
  const dom = parse(response.html);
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
  assert.equal(one('meta[property="og:site_name"]').getAttribute("content"), business.name);
  assert.equal(business.address.postalCode, studio.brand.address.postalCode, path);
  assert.doesNotMatch(dom.text, /Tirup+ur(?: \(Tirupur\))?(?:, Tamil Nadu)?\s+641602/i, path);
  assert.ok(!business.aggregateRating && !business.review);
  assert.doesNotMatch(JSON.stringify(schemas), /"@type":"(?:Review|AggregateRating)"/, path);
  const types = { areas: "Service", services: "Service", packages: "Service", portfolio: "ImageGallery", blog: "BlogPosting" };
  const [, group, slug] = path.split("/");
  if (slug) {
    assert.equal(schemas.find((s) => s["@type"] === "BreadcrumbList")?.itemListElement.at(-1).item, url);
    assert.ok(schemas.some((s) => s["@type"] === types[group]), path);
  }
  if (path === "/") {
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
    assert.match(title, /^Avis Studio in Kumar Nagar/);
    assert.ok(description.includes(studio.brand.address.postalCode));
    assert.ok(dom.querySelectorAll("main a").some((a) => a.getAttribute("href") === "/" && a.text.includes("Avis Studio")));
    assert.ok(dom.querySelectorAll("main a").some((a) => a.getAttribute("href") === business.hasMap));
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
assert.equal((await request("/services/does-not-exist")).status, 404);
const legacy = await request("/weddings/arjun-keerthana-tiruppur-wedding");
assert.equal(legacy.status, 308);
assert.equal(new URL(legacy.headers.location, site).href, `${site}/portfolio/arjun-keerthana-tiruppur-wedding`);
const www = await request("/pricing?source=test", "www.avisstudio.in");
assert.equal(www.status, 308);
assert.equal(www.headers.location, `${site}/pricing?source=test`);
console.log(`Passed: ${routes.size} canonical pages, ${images.size} image URLs, ${preloads} homepage image preloads, internal links, robots, redirects and 404.`);
