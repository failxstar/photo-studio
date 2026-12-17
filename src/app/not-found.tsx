import Link from "next/link";

export default function NotFound() {
  return (
    <div className="pt-36 pb-24">
      <div className="container-editorial max-w-2xl text-center space-y-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
          404 — Page Not Found
        </p>
        <h1 className="font-display text-5xl sm:text-6xl font-semibold text-[var(--ink)]">
          This Frame Could Not Be Found
        </h1>
        <p className="text-base text-[var(--ink-muted)]">
          The page or gallery you are looking for may have moved. Explore our wedding portfolios, studio services, or check your event date below.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link href="/" className="btn-cta">
            Return Home
          </Link>
          <Link href="/portfolio" className="btn-outline">
            Browse Portfolio
          </Link>
          <Link href="/contact" className="btn-outline">
            Check Availability
          </Link>
        </div>
      </div>
    </div>
  );
}
