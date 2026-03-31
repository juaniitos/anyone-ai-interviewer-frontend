"use client";

import {
  PlusIcon,
  PencilSimpleIcon,
  TrashIcon,
  EyeIcon,
  CaretLeftIcon,
  CaretRightIcon,
  WarningIcon,
  ChatTeardropTextIcon,
  TrendUpIcon,
} from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";

export default function AdminSurveysDashboard() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <h2 className="font-display text-4xl font-extrabold text-on-surface tracking-tight mb-2">
            Survey Management
          </h2>
          <p className="text-on-surface-variant max-w-xl text-lg font-light">
            Manage your screening questionnaires and behavioral assessments.
          </p>
        </div>
        {/* Placeholder link for New Survey (no route yet) */}
        <Link
          href="#"
          className="flex items-center gap-3 px-8 py-4 bg-primary text-surface font-extrabold rounded shadow-md shadow-black/5 dark:shadow-black/20 hover:opacity-90 transition-all active:scale-[0.98]"
        >
          <PlusIcon size={20} weight="bold" />
          <span>New Survey</span>
        </Link>
      </div>

      {/* Data Table Section */}
      <div className="bg-surface-container rounded-xl overflow-hidden border border-outline-variant/15 shadow-2xl shadow-black/5 dark:shadow-black/40">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-high/50">
                <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-[0.2em] text-on-surface-variant">
                  Survey Name
                </th>
                <th className="px-6 py-6 text-[10px] font-bold uppercase tracking-[0.2em] text-on-surface-variant">
                  Context
                </th>
                <th className="px-6 py-6 text-[10px] font-bold uppercase tracking-[0.2em] text-on-surface-variant">
                  Questions
                </th>
                <th className="px-6 py-6 text-[10px] font-bold uppercase tracking-[0.2em] text-on-surface-variant text-center">
                  Completion Rate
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
              <tr className="hover:bg-white/3 transition-colors group">
                <td className="px-8 py-6">
                  <div className="flex flex-col">
                    <span className="font-bold text-on-surface text-base group-hover:text-primary transition-colors">
                      Senior Dev Pre-Screen
                    </span>
                    <span className="text-[10px] text-on-surface-variant mt-1 font-medium tracking-tight">
                      Last edited 2d ago
                    </span>
                  </div>
                </td>
                <td className="px-6 py-6">
                  <span className="inline-flex items-center px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-widest bg-surface-container-high border border-outline-variant/20 text-on-surface">
                    Linked: Fullstack Eng
                  </span>
                </td>
                <td className="px-6 py-6 flex items-center gap-2">
                  <span className="text-sm font-bold text-on-surface">15</span>
                  <span className="text-[10px] text-primary bg-primary/10 px-1.5 rounded font-bold uppercase">
                    (3 Audio)
                  </span>
                </td>
                <td className="px-6 py-6">
                  <div className="flex items-center justify-center gap-3">
                    <span className="text-sm font-bold text-on-surface">
                      88%
                    </span>
                    <div className="w-20 h-1 bg-surface-container-high rounded-full overflow-hidden">
                      <div className="bg-primary h-full w-[88%]"></div>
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
                      className="p-2 text-on-surface-variant hover:text-error hover:bg-error/10 rounded transition-all"
                      aria-label="Delete"
                    >
                      <TrashIcon size={20} weight="regular" />
                    </button>
                  </div>
                </td>
              </tr>

              {/* Row 2 */}
              <tr className="hover:bg-white/3 transition-colors group">
                <td className="px-8 py-6">
                  <div className="flex flex-col">
                    <span className="font-bold text-on-surface text-base group-hover:text-primary transition-colors">
                      Cultural Fit Assessment
                    </span>
                    <span className="text-[10px] text-on-surface-variant mt-1 font-medium tracking-tight">
                      Standard Onboarding
                    </span>
                  </div>
                </td>
                <td className="px-6 py-6">
                  <span className="inline-flex items-center px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-widest bg-primary/5 border border-primary/10 text-primary">
                    GLOBAL TEMPLATE
                  </span>
                </td>
                <td className="px-6 py-6">
                  <span className="text-sm font-bold text-on-surface">10</span>
                </td>
                <td className="px-6 py-6">
                  <div className="flex items-center justify-center gap-3">
                    <span className="text-sm font-bold text-on-surface">
                      98%
                    </span>
                    <div className="w-20 h-1 bg-surface-container-high rounded-full overflow-hidden">
                      <div className="bg-on-surface h-full w-[98%]"></div>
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
                      className="p-2 text-on-surface-variant hover:text-error hover:bg-error/10 rounded transition-all"
                      aria-label="Delete"
                    >
                      <TrashIcon size={20} weight="regular" />
                    </button>
                  </div>
                </td>
              </tr>

              {/* Row 3 */}
              <tr className="hover:bg-white/3 transition-colors group">
                <td className="px-8 py-6">
                  <div className="flex flex-col">
                    <span className="font-bold text-on-surface text-base group-hover:text-primary transition-colors">
                      English Fluency Check
                    </span>
                    <span className="text-[10px] text-on-surface-variant mt-1 font-medium tracking-tight">
                      Audio Analysis Engine
                    </span>
                  </div>
                </td>
                <td className="px-6 py-6">
                  <span className="inline-flex items-center px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-widest bg-surface-container-high border border-outline-variant/20 text-on-surface">
                    Linked: UI/UX Designer
                  </span>
                </td>
                <td className="px-6 py-6 flex items-center gap-2">
                  <span className="text-sm font-bold text-on-surface">5</span>
                  <span className="text-[10px] text-error bg-error/10 px-1.5 rounded font-bold uppercase">
                    (All Audio)
                  </span>
                </td>
                <td className="px-6 py-6">
                  <div className="flex items-center justify-center gap-3">
                    <span className="text-sm font-bold text-on-surface">
                      71%
                    </span>
                    <div className="w-20 h-1 bg-surface-container-high rounded-full overflow-hidden">
                      <div className="bg-error/60 h-full w-[71%]"></div>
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
                      aria-label="Preview"
                    >
                      <EyeIcon size={20} weight="regular" />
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
            Showing 3 of 12 registered surveys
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
            <button
              className="p-2 rounded border border-outline-variant/30 text-on-surface-variant hover:bg-white/5 transition-all disabled:opacity-20"
              disabled
            >
              <CaretRightIcon size={16} weight="bold" />
            </button>
          </div>
        </div>
      </div>

      {/* Secondary Insights Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-14">
        {/* Drop-off Critical */}
        <div className="bg-surface-bright/20 backdrop-blur-3xl p-8 rounded-xl border border-outline-variant/15 shadow-lg shadow-black/5 dark:shadow-black/40 relative overflow-hidden">
          <div className="absolute -left-12 -bottom-12 w-40 h-40 bg-error/5 blur-3xl rounded-full"></div>
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-6">
              <WarningIcon size={24} weight="regular" className="text-error" />
              <h4 className="font-display font-bold text-lg text-on-surface">
                Drop-off Point
              </h4>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-on-surface-variant uppercase tracking-widest">
                  Question #12
                </span>
                <span className="text-error">System Design Audio</span>
              </div>
              <p className="text-sm text-on-surface leading-snug font-medium">
                42% of applicants abandon the Technical Assessment when
                requested to answer by voice.
              </p>
            </div>
          </div>
        </div>

        {/* Format Distribution */}
        <div className="bg-surface-bright/20 backdrop-blur-3xl p-8 rounded-xl border border-outline-variant/15 shadow-lg shadow-black/5 dark:shadow-black/40">
          <div className="flex items-center gap-3 mb-6">
            <ChatTeardropTextIcon
              size={24}
              weight="regular"
              className="text-primary"
            />
            <h4 className="font-display font-bold text-lg text-on-surface">
              Format Distribution
            </h4>
          </div>
          <div className="h-32 flex flex-col justify-center gap-4">
            <div className="space-y-1">
              <div className="flex justify-between text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">
                <span>Multiple Choice</span>
                <span>70%</span>
              </div>
              <div className="h-1.5 w-full bg-surface-container-high rounded-full">
                <div className="h-full bg-on-surface w-[70%] rounded-full"></div>
              </div>
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">
                <span>Open Text</span>
                <span className="text-primary">20%</span>
              </div>
              <div className="h-1.5 w-full bg-surface-container-high rounded-full">
                <div className="h-full bg-primary w-[20%] rounded-full"></div>
              </div>
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">
                <span>Audio Match</span>
                <span className="text-error">10%</span>
              </div>
              <div className="h-1.5 w-full bg-surface-container-high rounded-full">
                <div className="h-full bg-error w-[10%] rounded-full"></div>
              </div>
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
              Live Responses
            </h4>
          </div>
          <div className="space-y-4">
            <div className="flex gap-4 items-start">
              <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0 animate-pulse"></div>
              <p className="text-xs text-on-surface-variant leading-snug">
                Assessment completed by{" "}
                <span className="text-on-surface font-bold">
                  j.doe@example.com
                </span>
                <span className="block mt-1 text-[9px] uppercase tracking-widest text-[#acabab] font-bold">
                  1 min ago
                </span>
              </p>
            </div>
            <div className="flex gap-4 items-start mt-3">
              <div className="w-1.5 h-1.5 rounded-full bg-outline-variant mt-1.5 shrink-0"></div>
              <p className="text-xs text-on-surface-variant leading-snug">
                Survey{" "}
                <span className="text-on-surface font-bold">Cultural Fit</span>{" "}
                was edited
                <span className="block mt-1 text-[9px] uppercase tracking-widest text-[#acabab] font-bold">
                  2 hours ago
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
