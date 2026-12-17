import fs from "fs";
import path from "path";
import sharp from "sharp";

const OUT_DIR = path.join(process.cwd(), "public", "images");
fs.mkdirSync(OUT_DIR, { recursive: true });

const ASSETS = [
  { name: "hero-wedding.webp", w: 1600, h: 1067, bg1: "#1E3A34", bg2: "#5C3D28", label: "PLACEHOLDER: HERO WEDDING", sub: "Replace with Avis Studio Tiruppur signature ceremony frame" },
  { name: "service-wedding.webp", w: 1200, h: 900, bg1: "#2A3E38", bg2: "#8C5835", label: "PLACEHOLDER: WEDDING SERVICE", sub: "Candid & Traditional Muhurtham Coverage" },
  { name: "service-portrait.webp", w: 1200, h: 900, bg1: "#403730", bg2: "#A07A5B", label: "PLACEHOLDER: STUDIO PORTRAITS", sub: "60 Feet Road Studio • Tiruppur" },
  { name: "service-editing.webp", w: 1200, h: 900, bg1: "#263339", bg2: "#7D6A58", label: "PLACEHOLDER: PHOTO EDITING", sub: "Skin-Tone Calibration & Restoration" },
  { name: "service-baby.webp", w: 1200, h: 1400, bg1: "#6F6459", bg2: "#C8B8A6", label: "PLACEHOLDER: NEWBORN & BABY", sub: "Gentle Studio Milestone Sessions" },
  { name: "edit-before.webp", w: 1500, h: 1125, bg1: "#6B6762", bg2: "#99938B", label: "ORIGINAL RAW / FADED PRINT", sub: "Before Avis Studio Color Grading & Cleanup" },
  { name: "edit-after.webp", w: 1500, h: 1125, bg1: "#1E3A34", bg2: "#B45309", label: "AVIS SIGNATURE EDIT", sub: "Balanced Silk Tones, Clarity & Warm Contrast" },
  { name: "about-studio.webp", w: 1200, h: 900, bg1: "#273531", bg2: "#8F6A4A", label: "PLACEHOLDER: AVIS STUDIO TEAM", sub: "Kumar Nagar East, Old 60 Feet Rd, Tiruppur" },
  { name: "gallery-wedding-1.webp", w: 1200, h: 1500, bg1: "#243B34", bg2: "#9A3412", label: "PLACEHOLDER: ARJUN & KEERTHANA 01", sub: "Velan Hotel Greenfields • Tiruppur" },
  { name: "gallery-wedding-2.webp", w: 1500, h: 1000, bg1: "#4C2D1B", bg2: "#C58940", label: "PLACEHOLDER: WEDDING DETAILS 02", sub: "Kanjeevaram Silk & Jasmine" },
  { name: "gallery-wedding-3.webp", w: 1500, h: 1000, bg1: "#1D322D", bg2: "#A25B32", label: "PLACEHOLDER: CEREMONY BLESSINGS 03", sub: "Candid Family Joy" },
  { name: "gallery-wedding-4.webp", w: 1200, h: 1500, bg1: "#1A2329", bg2: "#7C4D30", label: "PLACEHOLDER: RECEPTION TWILIGHT 04", sub: "Evening Portrait" },
  { name: "gallery-engagement-1.webp", w: 1200, h: 1400, bg1: "#2E4434", bg2: "#B87A44", label: "PLACEHOLDER: POLLACHI GROVES 01", sub: "Karthik & Divya Sunrise Session" },
  { name: "gallery-engagement-2.webp", w: 1500, h: 1000, bg1: "#473B30", bg2: "#B7926A", label: "PLACEHOLDER: ENGAGEMENT 02", sub: "Natural Candid Prompt" },
  { name: "gallery-engagement-3.webp", w: 1500, h: 1000, bg1: "#233B3D", bg2: "#9D7E62", label: "PLACEHOLDER: FOOTHILLS 03", sub: "Anaimalai Golden Hour" },
  { name: "gallery-portrait-1.webp", w: 1200, h: 1500, bg1: "#3D352E", bg2: "#9E836B", label: "PLACEHOLDER: FAMILY PORTRAIT 01", sub: "Subramanian Family • Kumar Nagar" },
  { name: "gallery-portrait-2.webp", w: 1500, h: 1000, bg1: "#4A4038", bg2: "#B59C84", label: "PLACEHOLDER: FAMILY KEEPSAKE 02", sub: "Studio Lighting" }
];

function escapeXml(str) {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

for (const item of ASSETS) {
  const svg = `
  <svg width="${item.w}" height="${item.h}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${item.bg1}" />
        <stop offset="100%" stop-color="${item.bg2}" />
      </linearGradient>
    </defs>
    <rect width="${item.w}" height="${item.h}" fill="url(#grad)" />
    <rect x="44" y="44" width="${item.w - 88}" height="${item.h - 88}" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="2" rx="18" />
    <text x="50%" y="47%" text-anchor="middle" fill="#FAF8F5" font-family="Georgia, serif" font-size="${Math.round(item.w * 0.032)}" font-weight="600" letter-spacing="2">
      ${escapeXml(item.label)}
    </text>
    <text x="50%" y="54%" text-anchor="middle" fill="rgba(250,248,245,0.82)" font-family="Arial, sans-serif" font-size="${Math.round(item.w * 0.018)}">
      ${escapeXml(item.sub)}
    </text>
  </svg>`;

  await sharp(Buffer.from(svg))
    .webp({ quality: 82 })
    .toFile(path.join(OUT_DIR, item.name));
}

console.log(`Generated ${ASSETS.length} WebP placeholder images in ${OUT_DIR}`);
