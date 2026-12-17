const shimmerSvg = (w = 16, h = 12) => `
<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop stop-color="#ECE5DA" offset="0%" />
      <stop stop-color="#F6F2EB" offset="50%" />
      <stop stop-color="#E5DDD0" offset="100%" />
    </linearGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#g)" />
</svg>`;

export function getBlurDataUrl(w = 16, h = 12): string {
  const encoded = Buffer.from(shimmerSvg(w, h)).toString("base64");
  return `data:image/svg+xml;base64,${encoded}`;
}
