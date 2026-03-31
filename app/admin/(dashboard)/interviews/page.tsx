import {
  RobotIcon,
  BrainIcon,
  ClockIcon,
  EyeIcon,
  TrashIcon,
  CaretLeftIcon,
  CaretRightIcon,
  FileTextIcon,
} from "@phosphor-icons/react/dist/ssr";

export default function AdminInterviewsDashboard() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <h2 className="font-display text-4xl font-extrabold text-on-surface tracking-tight mb-2">
            AI Interviews
          </h2>
          <p className="text-on-surface-variant max-w-xl text-lg font-light">
            Review completed automated interviews, analyze candidate responses, and evaluate AI-driven scoring metrics.
          </p>
        </div>
      </div>

      {/* Interviews Data Table Section */}
      <div className="bg-surface-container rounded-xl overflow-hidden border border-outline-variant/15 shadow-xl shadow-black/5 dark:shadow-black/40 mb-10">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-high/50">
                <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-[0.2em] text-on-surface-variant">
                  Candidate
                </th>
                <th className="px-6 py-6 text-[10px] font-bold uppercase tracking-[0.2em] text-on-surface-variant">
                  Target Role
                </th>
                <th className="px-6 py-6 text-[10px] font-bold uppercase tracking-[0.2em] text-on-surface-variant">
                  Date & Length
                </th>
                <th className="px-6 py-6 text-[10px] font-bold uppercase tracking-[0.2em] text-on-surface-variant text-center">
                  Lumina Score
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
              
              {/* Row 1: High Score Candidate */}
              <tr className="hover:bg-white/3 transition-colors group">
                <td className="px-8 py-6">
                  <div className="flex flex-col">
                    <span className="font-bold text-on-surface text-base group-hover:text-primary transition-colors">
                      Sarah Jenkins
                    </span>
                    <span className="text-[10px] text-on-surface-variant mt-0.5 font-medium tracking-wide">
                      s.jenkins@example.com
                    </span>
                  </div>
                </td>
                <td className="px-6 py-6">
                  <span className="text-sm font-medium text-on-surface">
                    Senior Full Stack
                  </span>
                </td>
                <td className="px-6 py-6 flex flex-col justify-center">
                  <span className="text-sm font-bold text-on-surface">2 hours ago</span>
                  <span className="text-[10px] text-on-surface-variant uppercase font-bold tracking-widest mt-0.5">32 MINS</span>
                </td>
                <td className="px-6 py-6">
                  <div className="flex items-center justify-center gap-2">
                    <span className="text-lg font-display font-extrabold text-primary">94</span>
                    <span className="text-[10px] text-on-surface-variant font-bold">/100</span>
                  </div>
                </td>
                <td className="px-6 py-6">
                  <span className="inline-flex items-center px-3 py-1 rounded text-[10px] font-bold uppercase tracking-wider bg-primary/10 text-primary border border-primary/20">
                    APPROVED
                  </span>
                </td>
                <td className="px-8 py-6 text-right">
                  <div className="flex items-center justify-end gap-3">
                    <button
                      className="p-2 text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high rounded transition-all tooltip-trigger"
                      aria-label="View Transcript"
                    >
                      <FileTextIcon size={20} weight="regular" />
                    </button>
                    <button
                      className="p-2 text-on-surface-variant hover:text-primary hover:bg-primary/10 rounded transition-all"
                      aria-label="View Video"
                    >
                      <EyeIcon size={20} weight="regular" />
                    </button>
                  </div>
                </td>
              </tr>

              {/* Row 2: Pending/Average Score */}
              <tr className="hover:bg-white/3 transition-colors group">
                <td className="px-8 py-6">
                  <div className="flex flex-col">
                    <span className="font-bold text-on-surface text-base group-hover:text-primary transition-colors">
                      Michael Chang
                    </span>
                    <span className="text-[10px] text-on-surface-variant mt-0.5 font-medium tracking-wide">
                      m.chang@example.com
                    </span>
                  </div>
                </td>
                <td className="px-6 py-6">
                  <span className="text-sm font-medium text-on-surface">
                    UX/UI Designer
                  </span>
                </td>
                <td className="px-6 py-6 flex flex-col justify-center">
                  <span className="text-sm font-bold text-on-surface">Yesterday</span>
                  <span className="text-[10px] text-on-surface-variant uppercase font-bold tracking-widest mt-0.5">28 MINS</span>
                </td>
                <td className="px-6 py-6">
                  <div className="flex items-center justify-center gap-2">
                    <span className="text-lg font-display font-extrabold text-on-surface">76</span>
                    <span className="text-[10px] text-on-surface-variant font-bold">/100</span>
                  </div>
                </td>
                <td className="px-6 py-6">
                  <span className="inline-flex items-center px-3 py-1 rounded text-[10px] font-bold uppercase tracking-wider bg-surface-container-high text-on-surface-variant border border-outline-variant/10">
                    PENDING REVIEW
                  </span>
                </td>
                <td className="px-8 py-6 text-right">
                  <div className="flex items-center justify-end gap-3">
                    <button
                      className="p-2 text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high rounded transition-all"
                      aria-label="View Transcript"
                    >
                      <FileTextIcon size={20} weight="regular" />
                    </button>
                    <button
                      className="p-2 text-on-surface-variant hover:text-primary hover:bg-primary/10 rounded transition-all"
                      aria-label="View Video"
                    >
                      <EyeIcon size={20} weight="regular" />
                    </button>
                  </div>
                </td>
              </tr>

              {/* Row 3: Flagged */}
              <tr className="hover:bg-error/5 transition-colors group">
                <td className="px-8 py-6">
                  <div className="flex flex-col">
                    <span className="font-bold text-on-surface text-base group-hover:text-error transition-colors">
                      John Doe
                    </span>
                    <span className="text-[10px] text-on-surface-variant mt-0.5 font-medium tracking-wide">
                      unknown@example.com
                    </span>
                  </div>
                </td>
                <td className="px-6 py-6">
                  <span className="text-sm font-medium text-on-surface">
                    Data Scientist
                  </span>
                </td>
                <td className="px-6 py-6 flex flex-col justify-center">
                  <span className="text-sm font-bold text-on-surface">2d ago</span>
                  <span className="text-[10px] text-on-surface-variant uppercase font-bold tracking-widest mt-0.5">14 MINS</span>
                </td>
                <td className="px-6 py-6">
                  <div className="flex items-center justify-center gap-2">
                    <span className="text-lg font-display font-extrabold text-error">42</span>
                    <span className="text-[10px] text-on-surface-variant font-bold">/100</span>
                  </div>
                </td>
                <td className="px-6 py-6">
                  <span className="inline-flex items-center px-3 py-1 rounded text-[10px] font-bold uppercase tracking-wider bg-error/10 text-error border border-error/20">
                    FLAGGED
                  </span>
                </td>
                <td className="px-8 py-6 text-right">
                  <div className="flex items-center justify-end gap-3">
                    <button
                      className="p-2 text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high rounded transition-all"
                      aria-label="View Transcript"
                    >
                      <FileTextIcon size={20} weight="regular" />
                    </button>
                    <button
                      className="p-2 text-on-surface-variant hover:text-error hover:bg-error/10 rounded transition-all"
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
            Showing 3 of 512 completed interviews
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

      {/* Analytics Footer Section */}
      <div className="flex justify-start mb-14">
        <div className="bg-surface-bright/20 backdrop-blur-3xl rounded-xl p-8 border border-outline-variant/15 flex items-center shadow-lg shadow-black/5 dark:shadow-black/40">
          <div className="flex flex-wrap gap-10 sm:gap-14">
            <div className="space-y-1">
              <p className="text-[10px] uppercase tracking-[0.2em] text-on-surface-variant font-bold flex items-center gap-2">
                <RobotIcon size={12} weight="bold" /> Total Interviews
              </p>
              <p className="font-display text-5xl font-extrabold text-on-surface">
                512
              </p>
            </div>
            <div className="space-y-1 border-l border-outline-variant/20 pl-10 sm:pl-14">
              <p className="text-[10px] uppercase tracking-[0.2em] text-on-surface-variant font-bold flex items-center gap-2">
                <BrainIcon size={12} weight="bold" /> Global AI Score
              </p>
              <p className="font-display text-5xl font-extrabold text-primary">
                84
                <span className="text-xl text-on-surface-variant ml-1 font-medium">/100</span>
              </p>
            </div>
            <div className="space-y-1 border-l border-outline-variant/20 pl-10 sm:pl-14">
              <p className="text-[10px] uppercase tracking-[0.2em] text-on-surface-variant font-bold flex items-center gap-2">
                <ClockIcon size={12} weight="bold" /> Avg Session
              </p>
              <p className="font-display text-5xl font-extrabold text-on-surface">
                24<span className="text-2xl font-light text-on-surface-variant">m</span>
              </p>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
