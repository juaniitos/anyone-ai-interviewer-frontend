import { ThemeToggle } from "@/components/theme-toggle";
import { ArrowRight, CheckCircle, UserCircle } from "@phosphor-icons/react/dist/ssr";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-surface selection:bg-tertiary selection:text-tertiary-fixed font-sans">
      {/* Top Navbar Simulation */}
      <header className="flex w-full items-center justify-between p-8 sm:px-12 backdrop-blur-3xl bg-surface-bright/20 sticky top-0 z-50">
        <div className="text-secondary tracking-[0.05em] uppercase text-xs font-semibold">
          AnyoneAI // Curator
        </div>
        <ThemeToggle />
      </header>

      <main className="flex-1 w-full px-8 sm:px-12 py-24 sm:py-32 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-8 items-center">
        {/* Left Column: Asymmetrical Oversized Typography */}
        <div className="flex flex-col items-start max-w-2xl">
          <p className="text-secondary tracking-[0.05em] uppercase text-xs font-semibold mb-6">
            System Initialized
          </p>
          <h1 className="text-5xl sm:text-6xl lg:text-[5rem] leading-[1.1] font-display text-on-surface font-light tracking-tight mb-8">
            The Intelligent <br />
            <span className="text-primary italic">Atelier.</span>
          </h1>
          <p className="text-secondary text-lg mb-12 max-w-lg leading-relaxed">
            AI-driven candidate data is no longer merely rows in a database. It&apos;s a highly curated dossier. Access the next level of talent intelligence.
          </p>
          <button className="group flex items-center gap-3 bg-primary text-on-primary px-8 py-4 rounded-md font-medium transition-all hover:bg-on-surface">
            Enter Dashboard 
            <ArrowRight weight="bold" className="transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        {/* Right Column: Floating Candidate Card (Intentional Depth & Glassmorphism) */}
        <div className="relative w-full flex justify-center lg:justify-end">
          {/* Background offset block */}
          <div className="absolute inset-0 bg-surface-container-low rounded-3xl translate-x-4 translate-y-4 sm:translate-x-8 sm:translate-y-8 -z-10" />

          {/* The main floating card */}
          <div className="w-full max-w-md bg-surface-container-high rounded-2xl p-8 shadow-(--shadow-ambient) outline outline-outline-variant/15 flex flex-col gap-6">
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-surface-bright flex items-center justify-center text-secondary">
                  <UserCircle size={32} weight="duotone" />
                </div>
                <div>
                  <h3 className="font-display text-xl text-on-surface">Alex R.</h3>
                  <p className="text-secondary text-sm">Senior Frontend Engineer</p>
                </div>
              </div>
              <div className="bg-surface-bright px-3 py-1 rounded-full border border-outline-variant/20">
                <span className="text-on-surface-variant text-xs font-medium tracking-wide">98% Match</span>
              </div>
            </div>

            {/* AI Insight section */}
            <div className="bg-secondary-container pl-4 relative rounded-r-md mt-4 py-4 pr-4">
              <div className="absolute left-0 top-0 bottom-0 w-0.75 bg-tertiary rounded-l-md" />
              <p className="text-sm text-on-surface leading-normal">
                <strong className="block text-tertiary mb-1 font-medium text-xs tracking-wider uppercase">AI Insight</strong>
                Displays exceptional understanding of design systems and modern React architecture. Voice interview flagged high empathy.
              </p>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-4 mt-2">
              <button className="flex-1 bg-surface-bright text-on-surface py-3 rounded-md hover:bg-surface-container-highest transition-colors flex items-center justify-center gap-2 border border-outline-variant/20">
                View Dossier
              </button>
              <button className="flex items-center justify-center gap-2 bg-tertiary text-tertiary-fixed py-3 px-6 rounded-md hover:bg-tertiary/90 transition-colors font-medium">
                <CheckCircle weight="fill" className="text-tertiary-fixed" />
                Approve
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
