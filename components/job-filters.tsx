export function JobFilters() {
  return (
    <aside className="w-full md:w-64 shrink-0 space-y-10">
      <div className="space-y-2 hidden md:block">
        <h2 className="font-display text-4xl font-extrabold tracking-tighter text-on-surface">
          Digital Curator
        </h2>
        <p className="font-sans text-xs uppercase tracking-[0.2em] text-on-surface-variant">
          The Intelligent Atelier
        </p>
      </div>
      <section className="space-y-6">
        <div className="space-y-4">
          <h3 className="font-display text-sm font-semibold text-primary uppercase tracking-widest">
            Categories
          </h3>
          <div className="flex flex-col gap-2">
            {["Engineering", "Product Design", "Data Science"].map((cat, i) => (
              <label
                key={cat}
                className="flex items-center gap-3 p-2 rounded-lg hover:bg-surface-container-high transition-colors cursor-pointer group"
              >
                <input
                  type="checkbox"
                  defaultChecked={i === 2}
                  className="rounded-sm bg-surface-container-lowest border-outline text-primary focus:ring-0 accent-primary"
                />
                <span
                  className={`text-sm font-sans ${
                    i === 2
                      ? "text-on-surface"
                      : "text-on-surface-variant group-hover:text-on-surface"
                  }`}
                >
                  {cat}
                </span>
              </label>
            ))}
          </div>
        </div>
        <div className="space-y-4">
          <h3 className="font-display text-sm font-semibold text-primary uppercase tracking-widest">
            Experience Level
          </h3>
          <div className="flex flex-wrap gap-2">
            {["Junior", "Senior", "Director"].map((level, i) => (
              <span
                key={level}
                className={`px-3 py-1.5 rounded-full text-[11px] font-sans uppercase tracking-wider cursor-pointer border transition-colors ${
                  i === 1
                    ? "bg-primary text-on-primary border-primary"
                    : "bg-surface-container-high text-on-surface-variant border-outline-variant/10 hover:border-outline-variant"
                }`}
              >
                {level}
              </span>
            ))}
          </div>
        </div>
        <div className="space-y-4 pt-4 border-t border-outline-variant/10">
          <h3 className="font-display text-sm font-semibold text-primary uppercase tracking-widest">
            Salary Range
          </h3>
          <div className="space-y-4">
            <input
              type="range"
              className="w-full accent-primary bg-surface-container-highest h-1 rounded-full outline-none"
            />
            <div className="flex justify-between text-[10px] font-sans text-on-surface-variant uppercase">
              <span>$80k</span>
              <span>$250k+</span>
            </div>
          </div>
        </div>
      </section>
    </aside>
  );
}
