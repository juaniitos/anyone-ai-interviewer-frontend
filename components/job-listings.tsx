import {
  CaretDownIcon,
  FadersIcon,
  MagnifyingGlassIcon,
} from "@phosphor-icons/react/dist/ssr";

import { getJobs } from "@/lib/data/jobs";

import { JobCard } from "./job-card";

export async function JobListings() {
  const jobs = await getJobs();

  return (
    <main className="flex-1 space-y-8 w-full">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-outline-variant/10">
        <div className="space-y-1">
          <h2 className="font-display text-2xl font-bold text-on-surface">
            Current Openings
          </h2>
          <p className="font-sans text-sm text-on-surface-variant">
            {jobs.length} positions curated for high-impact talent.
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

      {jobs.length === 0 ? (
        <div className="rounded-2xl border border-outline-variant/15 bg-surface-container px-6 py-10 text-sm text-on-surface-variant">
          There are no public jobs available right now. Please check again later.
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-4">
            {jobs.map((job) => (
              <JobCard key={job.id} {...job} />
            ))}
          </div>
          <div className="flex justify-center pt-8">
            <button className="flex items-center gap-3 px-8 py-4 bg-surface-container-high text-on-surface rounded-full text-sm font-medium hover:bg-surface-bright transition-all group">
              Load more opportunities
              <CaretDownIcon weight="bold" className="group-hover:translate-y-0.5 transition-transform" />
            </button>
          </div>
        </>
      )}
    </main>
  );
}
