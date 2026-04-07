import Link from "next/link";

export function Hero() {
  return (
    <section className="relative w-full pt-32 pb-24 overflow-hidden">
      <div className="px-6 lg:px-12 max-w-7xl mx-auto flex flex-col items-start relative z-10 pt-12 pb-10">
        <p className="text-secondary tracking-[0.05em] uppercase text-xs font-semibold mb-6 animate-fade-in-up">
          Curated Intelligence
        </p>
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-[6rem] leading-[1.02] font-display text-on-surface font-light tracking-tight mb-8 max-w-3xl">
          The Intelligent
          <br />
          <span className="text-primary italic">Atelier.</span>
        </h1>
        <p className="text-secondary text-lg lg:text-xl mb-8 max-w-xl leading-relaxed">
          AI-driven candidate data is no longer merely rows in a database.
          It&apos;s a highly curated dossier. Experience the next generation of
          talent acquisition.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
          <Link
            href="/admin/login"
            className="inline-flex items-center justify-center rounded-full bg-tertiary-fixed px-6 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-surface transition-transform hover:scale-[1.01] hover:bg-tertiary-fixed/90"
          >
            Admin Login
          </Link>
          <Link
            href="/admin/interviews"
            className="inline-flex items-center justify-center rounded-full border border-outline-variant/20 bg-surface-container px-6 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-on-surface transition-colors hover:border-primary/40 hover:text-primary"
          >
            Dashboard + Export
          </Link>
        </div>
      </div>
    </section>
  );
}
