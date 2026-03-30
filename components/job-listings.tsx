import { FadersIcon, CaretDownIcon, MagnifyingGlassIcon } from "@phosphor-icons/react/dist/ssr";
import { JobCard } from "./job-card";

const JOBS = [
  {
    id: 1,
    title: "Senior Neural Architect",
    description: "Leading the development of large-scale generative models for architectural visualization. Requires 7+ years of deep learning experience.",
    location: "Berlin / Remote",
    type: "Full-time",
    salary: "$160k - $210k",
    postedTime: "2h ago",
    aiInsight: "High Match",
    btnVariant: "tertiary" as const,
  },
  {
    id: 2,
    title: "Lead Product Strategist",
    description: "Shape the future of intelligent workspace tools. You will bridge the gap between human intuition and machine capability.",
    location: "New York, NY",
    type: "Full-time",
    salary: "$140k - $190k",
    postedTime: "1d ago",
    btnVariant: "primary" as const,
  },
  {
    id: 3,
    title: "Principal Data Curator",
    description: "Define the data ethics and sourcing strategy for our core intelligence platform. High emphasis on privacy-first architecture.",
    location: "Remote",
    type: "Contract",
    salary: "$220k+",
    postedTime: "3d ago",
    aiInsight: "Top 1% Match",
    btnVariant: "tertiary" as const,
  },
];

export function JobListings() {
  return (
    <main className="flex-1 space-y-8 w-full">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-outline-variant/10">
        <div className="space-y-1">
          <h2 className="font-display text-2xl font-bold text-on-surface">
            Current Openings
          </h2>
          <p className="font-sans text-sm text-on-surface-variant">
            12 positions curated for high-impact talent.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
          <div className="relative w-full sm:w-64">
            <input
              type="text"
              placeholder="Search roles..."
              className="w-full bg-surface border border-outline-variant/30 text-on-surface text-sm py-2.5 pl-10 pr-4 rounded-lg focus:ring-1 focus:ring-primary focus:border-primary transition-all outline-none"
            />
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-lg" weight="bold" />
          </div>
          <button className="flex items-center justify-center gap-2 text-sm font-medium px-4 py-2.5 rounded-lg border border-outline-variant/30 text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors cursor-pointer group whitespace-nowrap">
            <FadersIcon className="text-lg group-hover:text-primary transition-colors" weight="bold" />
            Sort by: Newest
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-4">
        {JOBS.map((job) => (
          <JobCard key={job.id} {...job} />
        ))}
      </div>
      <div className="flex justify-center pt-8">
        <button className="flex items-center gap-3 px-8 py-4 bg-surface-container-high text-on-surface rounded-full text-sm font-medium hover:bg-surface-bright transition-all group">
          Load more opportunities
          <CaretDownIcon weight="bold" className="group-hover:translate-y-0.5 transition-transform" />
        </button>
      </div>
    </main>
  );
}
