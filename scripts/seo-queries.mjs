// Offline Search Console research. Never render the permutations on the site.
import { writeFileSync } from "node:fs";
import { builtWords, prefixesOf, wordsIn } from "./seo-words.mjs";

const tiruppur = ["Tiruppur", "Tirupur", "Thiruppur", "Thirupur"];
const tiruppurLocalities = [
  "Kumar Nagar",
  "Kumarnagar",
  "60 Feet Road",
  "PN Road",
  "Kangeyam Road",
  "Palladam Road",
  "Avinashi Road",
  "near Bishop School",
];
const tamilNaduRegions = ["Tamil Nadu", "Palladam", "Kangeyam", "Dharapuram", "Udumalpet"];

const groups = [
  [
    "/",
    tiruppur,
    [
      "photo studio",
      "best photo studio",
      "best studio",
      "best studios",
      "top photo studio",
      "top 5 photo studios",
      "famous photo studio",
      "digital photo studio",
      "wedding photo studio",
      "photography studio",
      "wedding photographers",
      "Avis Studio",
    ],
  ],
  [
    "/services/wedding-photography",
    [...tiruppur, ...tamilNaduRegions],
    [
      "wedding photography",
      "best wedding photography",
      "candid wedding photography",
      "best candid photographer",
      "traditional wedding photography",
      "wedding videography",
      "candid wedding videography",
      "engagement photographer",
      "reception photography",
      "muhurtham photography",
      "wedding films",
      "pre-wedding photography",
      "post-wedding photoshoot",
      "puberty ceremony photography",
      "baby shower photography",
      "valaikappu photography",
    ],
  ],
  [
    "/pricing",
    [...tiruppur, "Tamil Nadu"],
    [
      "wedding photography packages",
      "wedding photography price",
      "best wedding photo and video packages",
      "affordable wedding photography packages",
      "candid wedding photography cost",
    ],
  ],
  [
    "/services/portrait-studio-sessions",
    [...tiruppur, "Kumar Nagar"],
    [
      "family portraits",
      "best family photo studio",
      "passport photos",
      "urgent passport size photo",
      "visa photo studio",
      "US visa photo",
      "Schengen visa photo",
      "ID photos",
      "kids photo studio",
      "individual portrait photography",
    ],
  ],
  [
    "/services/baby-maternity-shoots",
    tiruppur,
    [
      "newborn photography",
      "newborn baby photoshoot",
      "best baby photo studio",
      "baby photoshoot",
      "maternity photoshoot",
      "pregnancy photoshoot",
      "first birthday photography",
      "kids theme photoshoot",
      "valaikappu photography",
    ],
  ],
  [
    "/services/commercial-industrial-photography",
    [...tiruppur, "Coimbatore", "Perundurai", "Tamil Nadu"],
    [
      "garment photography",
      "knitwear photography",
      "hosiery photoshoot",
      "apparel lookbook photography",
      "product photographer",
      "ecommerce product photography",
      "industrial photography",
      "factory photography",
      "textile catalogue photography",
      "showroom photography",
      "corporate event photography",
    ],
  ],
  [
    "/services/photo-editing-restoration",
    [...tiruppur, "Kumar Nagar"],
    [
      "wedding album printing",
      "HD non tearable wedding album",
      "layflat album printing",
      "photo framing",
      "large photo framing",
      "old photo restoration",
      "photo lamination",
      "photo editing",
      "photo printing",
      "calendar printing",
      "customized photo gifts",
    ],
  ],
  [
    "/areas/tiruppur",
    tiruppurLocalities,
    [
      "photo studio",
      "best photo studio",
      "passport photo studio",
      "family photographer",
      "wedding studio",
      "photo framing shop",
    ],
  ],
  [
    "/areas/coimbatore",
    ["Coimbatore"],
    [
      "best wedding photographer",
      "candid wedding photographer",
      "reception videography",
      "corporate event photography",
      "industrial photography",
    ],
  ],
  [
    "/areas/erode",
    ["Erode", "Perundurai"],
    [
      "wedding photographer",
      "best wedding photography",
      "muhurtham photography",
      "valaikappu photography",
    ],
  ],
  [
    "/areas/pollachi-avinashi",
    ["Avinashi"],
    ["temple wedding photography", "best wedding photographer"],
  ],
  [
    "/areas/pollachi-avinashi",
    ["Pollachi"],
    ["pre-wedding photoshoot", "outdoor couple photography"],
  ],
];

const queries = new Map();
function add(query, path) {
  const key = query.toLowerCase();
  if (!queries.has(key)) queries.set(key, {query, path});
}

for (const name of [
  "Avis Studio",
  "Avis Photography",
  "Avis Photo Studio",
  "Avis Digital Studio",
  "AvisStudio",
]) {
  add(name, "/");
  for (const city of tiruppur) {
    add(`${name} ${city}`, "/");
    add(`${name} in ${city}`, "/");
  }
}
for (const name of ["Avis Photography & Digital Studio", "avisstudio.in", "அவிஸ் ஸ்டுடியோ", "அவிஸ் ஸ்டுடியோ திருப்பூர்"]) add(name, "/");
for (const [path, topics] of [
  ["/areas/tiruppur", ["Kumar Nagar", "Kumarnagar Tirupur", "60 Feet Road", "near Bishop School", "directions", "opening hours", "best studio"]],
  ["/contact", ["contact number", "phone number", "address", "booking", "WhatsApp", "book wedding photography"]],
  ["/pricing", ["price list", "wedding packages", "wedding quotation", "50000 package", "120000 package", "180000 package"]],
  ["/packages/classic-50k", ["50k wedding package", "50000 classic wedding package"]],
  ["/packages/wedding-80k", ["80k wedding package", "80000 candid wedding package"]],
  ["/packages/premium-120k", ["120k wedding package", "120000 luxury wedding package"]],
  ["/packages/royal-180k", ["180k wedding package", "180000 grand signature wedding package"]],
  ["/reviews", ["reviews", "Google reviews", "4.9 rating", "testimonials"]],
  ["/portfolio", ["photos", "gallery", "wedding photos", "commercial photos"]],
  ["/films", ["wedding videos", "wedding films", "engagement video", "studio reels", "marriage reels", "videography portfolio"]],
  ["/about", ["Dhanapal", "Siva", "owner", "camera equipment", "13 years experience"]],
]) {
  for (const topic of topics) {
    add(`Avis Studio ${topic}`, path);
    for (const city of tiruppur) {
      if (!/Tirup+ur|Thirup+ur/i.test(topic)) {
        add(`Avis Studio ${city} ${topic}`, path);
        add(`${topic} ${city}`, path);
      }
    }
  }
}
const studioIntents = ["best", "top", "famous", "trusted", "affordable"];
for (const city of tiruppur) {
  for (const modifier of studioIntents) {
    for (const noun of ["photo studio", "studio", "studios", "wedding studio", "wedding photographer", "photography studio"]) {
      add(`${modifier} ${noun} in ${city}`, "/");
      add(`${modifier} ${noun} at ${city}`, "/");
      add(`${modifier} ${noun} ${city}`, "/");
    }
  }
  add(`photo studio near me ${city}`, "/areas/tiruppur");
  add(`passport photo near me ${city}`, "/services/portrait-studio-sessions");
}
for (const [path, places, services] of groups) {
  for (const place of places) {
    for (const service of services) {
      add(`${service} in ${place}`, path);
      add(`${service} at ${place}`, path);
      add(`${place} ${service}`, path);
      add(`${service} ${place}`, path);
      if (path.startsWith("/services/")) {
        add(`Avis Studio ${service} ${place}`, path);
        add(`best ${service} in ${place}`, path);
      }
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
