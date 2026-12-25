import Link from "next/link";
import Image from "next/image";
import { Play } from "lucide-react";
import type { Film } from "@/lib/films";

export function FilmGrid({ items }: { items: Film[] }) {
  return (
    <ul className="grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((film, index) => (
        <li key={film.slug}>
          <Link href={film.path} prefetch={false} className="block group no-underline">
            <div className="relative aspect-video overflow-hidden bg-black">
              <Image src={film.poster} alt="" fill priority={index === 0}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover object-[50%_36%] motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105" />
              <span className="absolute inset-x-0 bottom-0 flex items-center justify-between px-4 py-3 pt-10 bg-gradient-to-t from-black/80 to-transparent text-white">
                <Play size={17} fill="currentColor" aria-hidden="true" />
                <span className="text-sm tabular-nums">{film.duration}</span>
              </span>
            </div>
            <h3 className="font-display text-xl sm:text-2xl mt-3 group-hover:underline underline-offset-4">{film.title}</h3>
          </Link>
        </li>
      ))}
    </ul>
  );
}
