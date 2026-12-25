import { FilmGrid } from "@/components/FilmGrid";
import { JsonLd } from "@/components/JsonLd";
import { films } from "@/lib/films";
import { pageMetadata } from "@/lib/metadata";
import { buildBreadcrumbSchema } from "@/lib/schema";

export const metadata = pageMetadata({
  path: "/films",
  title: "Wedding Films & Studio Reels | Avis Studio Tiruppur",
  description: "Watch wedding films, engagement highlights, newborn sessions and fashion shoots by the Avis Studio team in Tiruppur, Tamil Nadu.",
  image: films[0].poster,
  imageAlt: films[0].title,
});

export default function FilmsPage() {
  return (
    <div className="container-editorial pt-28 pb-16 space-y-9">
      <JsonLd data={buildBreadcrumbSchema([{ name: "Home", path: "/" }, { name: "Films", path: "/films" }])} />
      <header className="space-y-3">
        <p className="font-label text-xs uppercase tracking-[0.2em] text-[var(--accent-cta)]">Avis Studio · Tiruppur</p>
        <h1 className="font-display text-4xl sm:text-6xl italic">Wedding films &amp; studio reels</h1>
        <p className="text-[var(--ink-muted)]">Watch the ceremony, see how a portrait comes together or follow our crew behind the scenes.</p>
      </header>
      <section>
        <h2 className="sr-only">All films</h2>
        <FilmGrid items={films} />
      </section>
    </div>
  );
}
