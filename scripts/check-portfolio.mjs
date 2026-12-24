import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import sharp from "sharp";

const load = async (name) => JSON.parse(await readFile(`content/cms/${name}.json`, "utf8"));
const galleries = await load("galleries");
const media = await load("portfolio-media");
const categories = new Set(galleries.map((gallery) => gallery.category));
const sources = new Set();
const videos = new Set();

for (const item of media) {
  assert(categories.has(item.category), `Unknown category: ${item.category}`);
  assert(item.alt.trim(), `Missing description for ${item.src}`);
  assert(!sources.has(item.src), `Repeated thumbnail: ${item.src}`);
  sources.add(item.src);
  if (item.video) {
    assert.match(item.duration, /^\d+:[0-5]\d$/);
    assert(!videos.has(item.video), `Repeated reel: ${item.video}`);
    videos.add(item.video);
    const bytes = await readFile(`public${item.video}`);
    assert(bytes.includes("vide") && bytes.includes("mdat"), `Invalid video: ${item.video}`);
  }
}
for (const category of categories) {
  assert(media.some((item) => item.category === category), `Empty category: ${category}`);
}

// Detect the same shots stored at different sizes or under different names.
const existing = galleries.flatMap((gallery) => [
  gallery.coverImage,
  ...gallery.images.map((image) => image.src),
]);
const previews = new Map();
for (const src of [...new Set(existing), ...sources]) {
  const pixels = await sharp(`public${src}`).resize(24, 24, { fit: "fill" }).greyscale().raw().toBuffer();
  if (sources.has(src)) {
    for (const [previous, other] of previews) {
      const delta = pixels.reduce((sum, value, i) => sum + Math.abs(value - other[i]), 0);
      assert(delta / pixels.length > 5, `Check for duplicate photos: ${src} and ${previous}`);
    }
  }
  previews.set(src, pixels);
}
console.log(`Passed: ${sources.size - videos.size} photos, ${videos.size} reels, ${categories.size} categories.`);
