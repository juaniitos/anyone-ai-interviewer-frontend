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
        <p className="text-secondary text-lg lg:text-xl mb-12 max-w-xl leading-relaxed">
          AI-driven candidate data is no longer merely rows in a database.
          It&apos;s a highly curated dossier. Experience the next generation of
          talent acquisition.
        </p>
      </div>
    </section>
  );
}
