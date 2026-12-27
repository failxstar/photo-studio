// Offline Search Console research. Never render the permutations on the site.
import { writeFileSync } from "node:fs";
import { builtWords, prefixesOf, wordsIn } from "./seo-words.mjs";

const tiruppur = ["Tiruppur", "Tirupur", "Thiruppur"];
const groups = [
  ["/", tiruppur, ["best photo studio", "best studio", "best studios", "top photo studio", "best wedding studio", "wedding photographers", "photo studio", "Avis Studio"]],
  ["/services/wedding-photography", tiruppur, ["candid wedding photography", "wedding videography", "engagement photographer", "muhurtham photography", "wedding films", "pre-wedding photography", "reception photography"]],
  ["/pricing", tiruppur, ["wedding photography packages", "wedding photography price", "wedding photo and video packages"]],
  ["/services/portrait-studio-sessions", tiruppur, ["family portraits", "passport photos", "kids photo studio", "visa photo", "ID photos"]],
  ["/services/baby-maternity-shoots", tiruppur, ["newborn photography", "baby photoshoot", "maternity photoshoot", "valaikappu photography"]],
  ["/services/commercial-industrial-photography", tiruppur, ["garment photography", "product photographer", "industrial photography", "textile catalogue photography"]],
  ["/services/photo-editing-restoration", tiruppur, ["wedding album printing", "photo framing", "old photo restoration", "photo lamination", "photo editing", "photo printing"]],
  ["/areas/tiruppur", ["Kumar Nagar", "Kumarnagar", "60 Feet Road"], ["passport photo studio", "family photographer", "photo studio"]],
  ["/areas/coimbatore", ["Coimbatore"], ["candid wedding photographer", "reception videography", "corporate event photography"]],
  ["/areas/erode", ["Erode", "Perundurai"], ["wedding photographer", "muhurtham photography"]],
  ["/areas/pollachi-avinashi", ["Avinashi"], ["temple wedding photography"]],
  ["/areas/pollachi-avinashi", ["Pollachi"], ["pre-wedding photoshoot", "outdoor couple photography"]],
];

const queries = new Map();
function add(query, path) {
  const key = query.toLowerCase();
  if (!queries.has(key)) queries.set(key, {query, path});
}

for (const name of ["Avis Studio", "Avis Photography", "Avis Photo Studio", "AvisStudio"]) {
  add(name, "/");
  for (const city of tiruppur) add(`${name} ${city}`, "/");
}
for (const name of ["Avis Photography & Digital Studio", "avisstudio.in", "அவிஸ் ஸ்டுடியோ", "அவிஸ் ஸ்டுடியோ திருப்பூர்"]) add(name, "/");
for (const [path, topics] of [
  ["/areas/tiruppur", ["Kumar Nagar", "Kumarnagar Tirupur", "60 Feet Road", "near Bishop School", "directions", "opening hours"]],
  ["/contact", ["contact number", "phone number", "address", "booking", "WhatsApp"]],
  ["/pricing", ["price list", "wedding packages"]],
  ["/reviews", ["reviews"]],
  ["/portfolio", ["photos", "gallery"]],
  ["/films", ["wedding videos", "wedding films", "engagement video", "studio reels", "videography portfolio"]],
  ["/about", ["Dhanapal", "Siva"]],
]) {
  for (const topic of topics) {
    add(`Avis Studio ${topic}`, path);
    for (const city of tiruppur) {
      if (!/Tirup+ur/i.test(topic)) add(`Avis Studio ${city} ${topic}`, path);
    }
  }
}
for (const [path, places, services] of groups) {
  for (const place of places) {
    for (const service of services) {
      add(`${service} in ${place}`, path);
      add(`${place} ${service}`, path);
      add(`${service} ${place}`, path);
      if (path.startsWith("/services/")) add(`Avis Studio ${service} ${place}`, path);
    }
  }
}

const rows = ["query,landing_page"];
const words = new Set();
for (const {query, path} of queries.values()) {
  rows.push(`${query},https://avisstudio.in${path}`);
  for (const word of wordsIn(query)) words.add(word);
}
const csv = rows.join("\n") + "\n";
if (process.argv.includes("--write")) {
  for (const word of builtWords()) words.add(word);
  const prefixes = ["word,prefix"];
  const chains = [];
  for (const word of [...words].sort()) {
    const parts = prefixesOf(word);
    chains.push(`${word}: ${parts.join(" → ")}`);
    for (const prefix of parts) prefixes.push(`${word},${prefix}`);
  }
  writeFileSync(new URL("../docs/seo-prefixes.txt", import.meta.url), "\uFEFF" + chains.join("\n") + "\n");
  writeFileSync(new URL("../docs/seo-queries.csv", import.meta.url), "\uFEFF" + csv);
  writeFileSync(new URL("../docs/seo-prefixes.csv", import.meta.url), "\uFEFF" + prefixes.join("\n") + "\n");
  console.log(`${queries.size} queries, ${words.size} words, ${prefixes.length - 1} word/prefix pairs.`);
} else {
  process.stdout.write(csv);
}
