import { films } from "@/lib/films";
import { getSiteUrl } from "@/lib/schema";

export const dynamic = "force-static";

function xml(text: string) {
  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

export function GET() {
  const site = getSiteUrl();
  const entries = films.map((film) => `  <url>
    <loc>${xml(site + film.path)}</loc>
    <video:video>
      <video:thumbnail_loc>${xml(site + film.poster)}</video:thumbnail_loc>
      <video:title>${xml(film.title)}</video:title>
      <video:description>${xml(film.description)}</video:description>
      <video:content_loc>${xml(site + film.src)}</video:content_loc>
      <video:duration>${film.seconds}</video:duration>
      <video:publication_date>${film.date}</video:publication_date>
    </video:video>
  </url>`);
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
${entries.join("\n")}
</urlset>`, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
