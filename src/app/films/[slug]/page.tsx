import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { FilmGrid } from "@/components/FilmGrid";
import { FilmPlayer } from "@/components/FilmPlayer";
import { JsonLd } from "@/components/JsonLd";
import { films } from "@/lib/films";
import { pageMetadata } from "@/lib/metadata";
import { buildBreadcrumbSchema, buildVideoSchema } from "@/lib/schema";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return films.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const film = films.find((item) => item.slug === slug);
  if (!film) notFound();
  return pageMetadata({
    path: film.path,
    title: `${film.title} | Avis Studio Films`,
    description: film.description,
    image: film.poster,
    imageAlt: film.title,
    video: film.src,
  });
}

export default async function WatchPage({ params }: Props) {
  const { slug } = await params;
  const index = films.findIndex((item) => item.slug === slug);
  const film = films[index];
  if (!film) notFound();
  const next = [1, 2, 3].map((offset) => films[(index + offset) % films.length]);
  return (
    <article className="pt-16 md:pt-24 pb-14">
      <JsonLd data={buildBreadcrumbSchema([
        { name: "Home", path: "/" }, { name: "Films", path: "/films" },
        { name: film.title, path: film.path },
      ])} />
      <JsonLd data={buildVideoSchema(film)} />
      <div className="bg-[#101010]">
        <div className="container-editorial flex items-center justify-between h-12 text-white/85 font-label text-xs tracking-wider">
          <Link href="/films" className="inline-flex items-center gap-2 min-h-11 hover:underline"><ArrowLeft size={16} /> All films</Link>
          <span className="tabular-nums">{film.duration}</span>
        </div>
        <FilmPlayer key={film.slug} film={film} />
      </div>
      <div className="container-editorial">
        <header className="py-7 md:py-10 flex flex-wrap justify-between items-center gap-6 border-b border-[var(--border-hairline)]">
          <div className="max-w-3xl space-y-3">
            <h1 className="font-display text-3xl md:text-5xl italic text-balance">{film.title}</h1>
            <p className="text-[var(--ink-muted)] leading-relaxed">{film.description}</p>
            <p className="text-sm">Avis Studio, Tiruppur · <time dateTime={film.date}>{new Date(film.date).toLocaleDateString("en-IN", {dateStyle: "long", timeZone: "UTC"})}</time></p>
          </div>
          <Link className="btn-cta" href="/contact">Plan your shoot</Link>
        </header>
        <section className="space-y-5 pt-8">
          <h2 className="font-display text-3xl">More films</h2>
          <FilmGrid items={next} />
        </section>
      </div>
    </article>
  );
}
