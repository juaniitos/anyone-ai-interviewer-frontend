import Link from "next/link";
import {
  PlusIcon,
  PencilSimpleIcon,
  TrashIcon,
  EyeIcon,
  CaretLeftIcon,
  CaretRightIcon,
  UsersIcon,
  LightningIcon,
  TrendUpIcon,
} from "@phosphor-icons/react/dist/ssr";

export default function AdminJobsDashboard() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <h2 className="font-display text-4xl font-extrabold text-on-surface tracking-tight mb-2">
            Job Management
          </h2>
          <p className="text-on-surface-variant max-w-xl text-lg font-light">
            Curate and manage active vacancies. Use the Stratum AI engine to
            optimize candidate filtering.
          </p>
        </div>
        <Link
          href="/admin/jobs/new"
          className="flex items-center gap-3 px-8 py-4 bg-primary text-surface font-extrabold rounded shadow-md shadow-black/5 dark:shadow-black/20 hover:opacity-90 transition-all active:scale-[0.98]"
        >
          <PlusIcon size={20} weight="bold" />
          <span>New Job</span>
        </Link>
      </div>

      {/* Dashboard Intelligence Widgets (Asymmetric Bento) */}
      <div className="grid grid-cols-12 gap-8 mb-10">
        {/* Core Stats Card */}
        <div className="col-span-12 lg:col-span-8 bg-surface-bright/20 backdrop-blur-3xl rounded-xl p-8 border border-outline-variant/15 flex items-center justify-between">
          <div className="flex gap-14">
            <div className="space-y-1">
              <p className="text-[10px] uppercase tracking-[0.2em] text-on-surface-variant font-bold">
                Active Jobs
              </p>
              <p className="font-display text-5xl font-extrabold text-on-surface">
                24
              </p>
            </div>
            <div className="space-y-1 border-l border-outline-variant/20 pl-14 hidden sm:block">
              <p className="text-[10px] uppercase tracking-[0.2em] text-on-surface-variant font-bold">
                Total Candidates
              </p>
              <p className="font-display text-5xl font-extrabold text-on-surface">
                1,284
              </p>
            </div>
            <div className="space-y-1 border-l border-outline-variant/20 pl-14 hidden md:block">
              <p className="text-[10px] uppercase tracking-[0.2em] text-on-surface-variant font-bold">
                Average Match
              </p>
              <p className="font-display text-5xl font-extrabold text-primary">
                88%
              </p>
            </div>
          </div>

          <div className="hidden xl:block h-20 w-40">
            <div className="flex items-end gap-1.5 h-full">
              <div className="flex-1 bg-on-surface-variant/20 rounded-t h-[40%]"></div>
              <div className="flex-1 bg-on-surface-variant/40 rounded-t h-[60%]"></div>
              <div className="flex-1 bg-on-surface-variant/60 rounded-t h-[80%]"></div>
              <div className="flex-1 bg-primary rounded-t h-[50%] animate-pulse"></div>
              <div className="flex-1 bg-on-surface-variant/80 rounded-t h-[90%]"></div>
            </div>
          </div>
        </div>

        {/* AI Insight Card */}
        <div className="col-span-12 lg:col-span-4 bg-surface-container-high rounded-xl p-8 border border-outline-variant/10 flex flex-col justify-between shadow-inner relative overflow-hidden">
          {/* Subtle flare */}
          <div className="absolute top-[-50%] right-[-10%] w-[50%] h-[50%] bg-primary/10 blur-[50px] rounded-full pointer-events-none"></div>

          <div className="relative z-10">
            <span className="px-2 py-0.5 bg-primary/10 text-primary text-[10px] font-bold rounded uppercase tracking-widest mb-3 inline-block">
              AI Insight
            </span>
            <h3 className="font-display font-bold text-xl text-on-surface leading-tight">
              Suggested Optimization
            </h3>
          </div>
          <p className="text-sm text-on-surface-variant mt-4 italic leading-relaxed relative z-10">
            &quot;3 IT positions have a low application rate. Consider adjusting
            the salary bandwidth or required years of experience.&quot;
          </p>
        </div>
      </div>

      {/* Data Table Section */}
      <div className="bg-surface-container rounded-xl overflow-hidden border border-outline-variant/15 shadow-2xl shadow-black/5 dark:shadow-black/40">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-high/50">
                <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-[0.2em] text-on-surface-variant">
                  Job Title
                </th>
                <th className="px-6 py-6 text-[10px] font-bold uppercase tracking-[0.2em] text-on-surface-variant">
                  Department
                </th>
                <th className="px-6 py-6 text-[10px] font-bold uppercase tracking-[0.2em] text-on-surface-variant">
                  Date Created
                </th>
                <th className="px-6 py-6 text-[10px] font-bold uppercase tracking-[0.2em] text-on-surface-variant text-center">
                  Candidates
                </th>
                <th className="px-6 py-6 text-[10px] font-bold uppercase tracking-[0.2em] text-on-surface-variant">
                  Status
                </th>
                <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-[0.2em] text-on-surface-variant text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/10">
              {/* Row 1 */}
              <tr className="hover:bg-white/[0.03] transition-colors group">
                <td className="px-8 py-6">
                  <div className="flex flex-col">
                    <span className="font-bold text-on-surface text-base group-hover:text-primary transition-colors">
                      Senior Full Stack Developer
                    </span>
                    <span className="text-[10px] text-on-surface-variant mt-1 font-medium tracking-tight">
                      ID: STR-2024-01
                    </span>
                  </div>
                </td>
                <td className="px-6 py-6">
                  <span className="text-sm font-medium text-on-surface-variant">
                    Engineering
                  </span>
                </td>
                <td className="px-6 py-6">
                  <span className="text-sm text-on-surface-variant">
                    12 May, 2024
                  </span>
                </td>
                <td className="px-6 py-6">
                  <div className="flex items-center justify-center gap-3">
                    <span className="text-sm font-bold text-on-surface">
                      42
                    </span>
                    <div className="w-20 h-1 bg-surface-container-high rounded-full overflow-hidden">
                      <div className="bg-primary h-full w-3/4"></div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-6">
                  <span className="inline-flex items-center px-3 py-1 rounded text-[10px] font-bold uppercase tracking-wider bg-primary/10 text-primary border border-primary/20">
                    Active
                  </span>
                </td>
                <td className="px-8 py-6 text-right">
                  <div className="flex items-center justify-end gap-3">
                    <button
                      className="p-2 text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high rounded transition-all"
                      aria-label="Edit"
                    >
                      <PencilSimpleIcon size={20} weight="regular" />
                    </button>
                    <button
                      className="p-2 text-on-surface-variant hover:text-red-400 hover:bg-red-400/10 rounded transition-all"
                      aria-label="Delete"
                    >
                      <TrashIcon size={20} weight="regular" />
                    </button>
                  </div>
                </td>
              </tr>

              {/* Row 2 */}
              <tr className="hover:bg-white/[0.03] transition-colors group">
                <td className="px-8 py-6">
                  <div className="flex flex-col">
                    <span className="font-bold text-on-surface text-base group-hover:text-primary transition-colors">
                      UX/UI Designer
                    </span>
                    <span className="text-[10px] text-on-surface-variant mt-1 font-medium tracking-tight">
                      ID: STR-2024-04
                    </span>
                  </div>
                </td>
                <td className="px-6 py-6">
                  <span className="text-sm font-medium text-on-surface-variant">
                    Product
                  </span>
                </td>
                <td className="px-6 py-6">
                  <span className="text-sm text-on-surface-variant">
                    18 May, 2024
                  </span>
                </td>
                <td className="px-6 py-6">
                  <div className="flex items-center justify-center gap-3">
                    <span className="text-sm font-bold text-on-surface">
                      18
                    </span>
                    <div className="w-20 h-1 bg-surface-container-high rounded-full overflow-hidden">
                      <div className="bg-on-surface-variant/40 h-full w-1/4"></div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-6">
                  <span className="inline-flex items-center px-3 py-1 rounded text-[10px] font-bold uppercase tracking-wider bg-surface-container-high text-on-surface-variant border border-outline-variant/10">
                    Draft
                  </span>
                </td>
                <td className="px-8 py-6 text-right">
                  <div className="flex items-center justify-end gap-3">
                    <button
                      className="p-2 text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high rounded transition-all"
                      aria-label="Edit"
                    >
                      <PencilSimpleIcon size={20} weight="regular" />
                    </button>
                    <button
                      className="p-2 text-on-surface-variant hover:text-red-400 hover:bg-red-400/10 rounded transition-all"
                      aria-label="Delete"
                    >
                      <TrashIcon size={20} weight="regular" />
                    </button>
                  </div>
                </td>
              </tr>

              {/* Row 3 */}
              <tr className="hover:bg-white/[0.03] transition-colors group">
                <td className="px-8 py-6">
                  <div className="flex flex-col">
                    <span className="font-bold text-on-surface text-base group-hover:text-primary transition-colors">
                      Data Scientist
                    </span>
                    <span className="text-[10px] text-on-surface-variant mt-1 font-medium tracking-tight">
                      ID: STR-2023-98
                    </span>
                  </div>
                </td>
                <td className="px-6 py-6">
                  <span className="text-sm font-medium text-on-surface-variant">
                    Data Science
                  </span>
                </td>
                <td className="px-6 py-6">
                  <span className="text-sm text-on-surface-variant">
                    05 Jan, 2024
                  </span>
                </td>
                <td className="px-6 py-6">
                  <div className="flex items-center justify-center gap-3">
                    <span className="text-sm font-bold text-on-surface">
                      156
                    </span>
                    <div className="w-20 h-1 bg-surface-container-high rounded-full overflow-hidden">
                      <div className="bg-error/60 h-full w-full"></div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-6">
                  <span className="inline-flex items-center px-3 py-1 rounded text-[10px] font-bold uppercase tracking-wider bg-error/10 text-error border border-error/20">
                    Closed
                  </span>
                </td>
                <td className="px-8 py-6 text-right">
                  <div className="flex items-center justify-end gap-3">
                    <button
                      className="p-2 text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high rounded transition-all"
                      aria-label="View"
                    >
                      <EyeIcon size={20} weight="regular" />
                    </button>
                    <button
                      className="p-2 text-on-surface-variant hover:text-red-400 hover:bg-red-400/10 rounded transition-all"
                      aria-label="Delete"
                    >
                      <TrashIcon size={20} weight="regular" />
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Table Footer / Pagination */}
        <div className="px-8 py-5 bg-surface-container-high/30 border-t border-outline-variant/10 flex items-center justify-between">
          <span className="text-xs text-on-surface-variant font-medium">
            Showing 4 of 24 registered jobs
          </span>
          <div className="flex gap-2">
            <button
              className="p-2 rounded border border-outline-variant/30 text-on-surface-variant hover:bg-white/5 transition-all disabled:opacity-20"
              disabled
            >
              <CaretLeftIcon size={16} weight="bold" />
            </button>
            <button className="w-8 h-8 rounded bg-primary text-surface text-xs font-bold flex items-center justify-center shadow-md">
              1
            </button>
            <button className="w-8 h-8 rounded border border-outline-variant/30 text-on-surface-variant text-xs font-bold flex items-center justify-center hover:bg-white/5 transition-all">
              2
            </button>
            <button className="w-8 h-8 rounded border border-outline-variant/30 text-on-surface-variant text-xs font-bold flex items-center justify-center hover:bg-white/5 transition-all">
              3
            </button>
            <button className="p-2 rounded border border-outline-variant/30 text-on-surface-variant hover:bg-white/5 transition-all">
              <CaretRightIcon size={16} weight="bold" />
            </button>
          </div>
        </div>
      </div>

      {/* Secondary Insights Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-14">
        {/* Ethical Distribution */}
        <div className="bg-surface-bright/20 backdrop-blur-3xl p-8 rounded-xl border border-outline-variant/15 shadow-lg shadow-black/5 dark:shadow-black/40">
          <div className="flex items-center gap-3 mb-6">
            <UsersIcon size={24} weight="regular" className="text-primary" />
            <h4 className="font-display font-bold text-lg text-on-surface">
              Ethical Distribution
            </h4>
          </div>
          <div className="h-32 flex items-center justify-center mb-4">
            <div className="relative w-28 h-28 rounded-full border-[6px] border-surface-container-high border-t-primary shadow-[0_0_30px_rgba(255,255,255,0.05)]">
              <div className="absolute inset-0 flex items-center justify-center flex-col">
                <span className="text-lg font-extrabold text-on-surface">
                  100%
                </span>
                <span className="text-[9px] text-on-surface-variant tracking-widest font-bold">
                  BIAS FREE
                </span>
              </div>
            </div>
          </div>
          <p className="text-xs text-on-surface-variant text-center leading-relaxed">
            The Atelier AI guarantees neutral and diverse selection processes.
          </p>
        </div>

        {/* Time to Hire */}
        <div className="bg-surface-bright/20 backdrop-blur-3xl p-8 rounded-xl border border-outline-variant/15 shadow-lg shadow-black/5 dark:shadow-black/40 relative overflow-hidden">
          <div className="absolute -right-12 -top-12 w-40 h-40 bg-primary/5 blur-3xl rounded-full"></div>
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-6">
              <LightningIcon
                size={24}
                weight="regular"
                className="text-on-surface"
              />
              <h4 className="font-display font-bold text-lg text-on-surface">
                Time-to-Hire
              </h4>
            </div>
            <div className="space-y-5">
              <div className="flex justify-between text-xs font-medium">
                <span className="text-on-surface-variant">Global Average</span>
                <span className="text-on-surface font-extrabold">14 days</span>
              </div>
              <div className="w-full h-1.5 bg-surface-container-high rounded-full">
                <div className="h-full bg-primary w-3/4 rounded-full"></div>
              </div>
              <p className="text-xs text-primary font-semibold leading-relaxed">
                22% faster than last month thanks to automated pre-screening.
              </p>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-surface-bright/20 backdrop-blur-3xl p-8 rounded-xl border border-outline-variant/15 shadow-lg shadow-black/5 dark:shadow-black/40">
          <div className="flex items-center gap-3 mb-6">
            <TrendUpIcon
              size={24}
              weight="regular"
              className="text-on-surface-variant"
            />
            <h4 className="font-display font-bold text-lg text-on-surface">
              Recent Activity
            </h4>
          </div>
          <div className="space-y-4">
            <div className="flex gap-4 items-start">
              <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0 animate-pulse"></div>
              <p className="text-xs text-on-surface-variant leading-snug">
                AI Interview finished for{" "}
                <span className="text-on-surface font-bold">
                  Data Scientist
                </span>
              </p>
            </div>
            <div className="flex gap-4 items-start">
              <div className="w-1.5 h-1.5 rounded-full bg-outline mt-1.5 flex-shrink-0"></div>
              <p className="text-xs text-on-surface-variant leading-snug">
                Job{" "}
                <span className="text-on-surface font-bold">UX Designer</span>{" "}
                moved to draft
              </p>
            </div>
            <div className="flex gap-4 items-start">
              <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0"></div>
              <p className="text-xs text-on-surface-variant leading-snug">
                12 new applicants for{" "}
                <span className="text-on-surface font-bold">
                  Senior Developer
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
