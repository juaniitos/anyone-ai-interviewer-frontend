import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  BrainIcon,
  DownloadSimpleIcon,
  FileTextIcon,
  FunnelIcon,
  RobotIcon,
} from "@phosphor-icons/react/dist/ssr";

import { fetchAdminInterviews, type AdminInterviewSummary } from "@/lib/api";

function statusLabel(status: string) {
  if (status === "completed") return "Completed";
  if (status === "in_progress") return "In Progress";
  return "Pending";
}

function recommendationLabel(recommendation?: string | null) {
  if (!recommendation) return "Not available yet";
  if (recommendation === "strong_yes") return "Strong yes";
  if (recommendation === "consider") return "Consider";
  return "Needs review";
}

type PageProps = {
  searchParams?: Promise<{
    status?: string;
    role?: string;
    search?: string;
    scoreMin?: string;
    scoreMax?: string;
  }>;
};

export default async function AdminInterviewsDashboard({ searchParams }: PageProps) {
  const filters = (await searchParams) ?? {};
  const cookieStore = await cookies();
  const accessToken = cookieStore.get("admin_access_token")?.value;

  if (!accessToken) {
    redirect("/admin/login");
  }

  let interviews: AdminInterviewSummary[] = [];
  let error: string | null = null;

  try {
    interviews = await fetchAdminInterviews(accessToken, {
      status: filters.status || undefined,
      role: filters.role || undefined,
      search: filters.search || undefined,
      scoreMin: filters.scoreMin ? Number(filters.scoreMin) : undefined,
      scoreMax: filters.scoreMax ? Number(filters.scoreMax) : undefined,
    });
  } catch (fetchError) {
    const message =
      fetchError instanceof Error
        ? fetchError.message
        : "Could not fetch interview data.";

    if (message.includes("401") || message.includes("403") || message.toLowerCase().includes("invalid token")) {
      redirect("/admin/login");
    }

    error = message;
  }

  const completed = interviews.filter((item) => item.status === "completed");
  const averageScore =
    completed.length > 0
      ? (
          completed.reduce((sum, item) => sum + (item.score || 0), 0) /
          completed.length
        ).toFixed(1)
      : "0.0";

  const exportParams = new URLSearchParams();
  if (filters.status) exportParams.set("status", filters.status);
  if (filters.role) exportParams.set("role", filters.role);
  if (filters.search) exportParams.set("search", filters.search);
  if (filters.scoreMin) exportParams.set("scoreMin", filters.scoreMin);
  if (filters.scoreMax) exportParams.set("scoreMax", filters.scoreMax);

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="font-display text-4xl font-extrabold text-on-surface tracking-tight mb-2">
            AI Interviews
          </h2>
          <p className="text-on-surface-variant max-w-2xl text-lg font-light">
            Review sessions, filter by hiring signals, open full transcripts, and export data for async review.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href={`/api/admin/interviews/export${exportParams.size ? `?${exportParams.toString()}` : ""}`}
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-on-primary"
          >
            <DownloadSimpleIcon size={18} /> Export CSV
          </Link>
          <Link
            href={`/api/admin/interviews/export-pdf${exportParams.size ? `?${exportParams.toString()}` : ""}`}
            className="inline-flex items-center gap-2 rounded-xl border border-outline-variant/15 px-5 py-3 text-sm font-semibold text-on-surface"
          >
            <DownloadSimpleIcon size={18} /> Export PDF
          </Link>
        </div>
      </div>

      <form className="rounded-2xl border border-outline-variant/15 bg-surface/70 p-5 md:p-6 shadow-lg shadow-black/5 dark:shadow-black/40">
        <div className="flex items-center gap-2 text-xs uppercase tracking-[0.28em] text-on-surface-variant mb-4">
          <FunnelIcon size={14} /> Filters
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          <input
            type="search"
            name="search"
            defaultValue={filters.search ?? ""}
            placeholder="Candidate name or email"
            className="rounded-xl border border-outline-variant/15 bg-surface-container-lowest px-4 py-3 text-sm outline-none"
          />
          <input
            type="text"
            name="role"
            defaultValue={filters.role ?? ""}
            placeholder="Role"
            className="rounded-xl border border-outline-variant/15 bg-surface-container-lowest px-4 py-3 text-sm outline-none"
          />
          <select
            name="status"
            defaultValue={filters.status ?? ""}
            className="rounded-xl border border-outline-variant/15 bg-surface-container-lowest px-4 py-3 text-sm outline-none"
          >
            <option value="">Any status</option>
            <option value="pending">Pending</option>
            <option value="in_progress">In progress</option>
            <option value="completed">Completed</option>
          </select>
          <input
            type="number"
            step="0.1"
            min="0"
            max="10"
            name="scoreMin"
            defaultValue={filters.scoreMin ?? ""}
            placeholder="Min score"
            className="rounded-xl border border-outline-variant/15 bg-surface-container-lowest px-4 py-3 text-sm outline-none"
          />
          <input
            type="number"
            step="0.1"
            min="0"
            max="10"
            name="scoreMax"
            defaultValue={filters.scoreMax ?? ""}
            placeholder="Max score"
            className="rounded-xl border border-outline-variant/15 bg-surface-container-lowest px-4 py-3 text-sm outline-none"
          />
        </div>
        <div className="flex gap-3 mt-4">
          <button
            type="submit"
            className="rounded-xl bg-secondary px-4 py-3 text-sm font-semibold text-on-primary"
          >
            Apply filters
          </button>
          <Link
            href="/admin/interviews"
            className="rounded-xl border border-outline-variant/15 px-4 py-3 text-sm font-semibold text-on-surface"
          >
            Clear
          </Link>
        </div>
      </form>

      <div className="flex justify-start">
        <div className="bg-surface-bright/20 backdrop-blur-3xl rounded-xl p-8 border border-outline-variant/15 flex items-center shadow-lg shadow-black/5 dark:shadow-black/40">
          <div className="flex flex-wrap gap-10 sm:gap-14">
            <div className="space-y-1">
              <p className="text-[10px] uppercase tracking-[0.2em] text-on-surface-variant font-bold flex items-center gap-2">
                <RobotIcon size={12} weight="bold" /> Total Interviews
              </p>
              <p className="font-display text-5xl font-extrabold text-on-surface">
                {interviews.length}
              </p>
            </div>
            <div className="space-y-1 border-l border-outline-variant/20 pl-10 sm:pl-14">
              <p className="text-[10px] uppercase tracking-[0.2em] text-on-surface-variant font-bold flex items-center gap-2">
                <BrainIcon size={12} weight="bold" /> Average Score
              </p>
              <p className="font-display text-5xl font-extrabold text-primary">
                {averageScore}
              </p>
            </div>
            <div className="space-y-1 border-l border-outline-variant/20 pl-10 sm:pl-14">
              <p className="text-[10px] uppercase tracking-[0.2em] text-on-surface-variant font-bold flex items-center gap-2">
                <FileTextIcon size={12} weight="bold" /> Completed
              </p>
              <p className="font-display text-5xl font-extrabold text-on-surface">
                {completed.length}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-surface-container rounded-xl overflow-hidden border border-outline-variant/15 shadow-xl shadow-black/5 dark:shadow-black/40">
        {error ? (
          <div className="p-8 text-red-300 text-sm">{error}</div>
        ) : interviews.length === 0 ? (
          <div className="p-8 text-sm text-on-surface-variant">
            No interview sessions matched the current filters.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-high/50">
                  <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-[0.2em] text-on-surface-variant">Candidate</th>
                  <th className="px-6 py-6 text-[10px] font-bold uppercase tracking-[0.2em] text-on-surface-variant">Target Role</th>
                  <th className="px-6 py-6 text-[10px] font-bold uppercase tracking-[0.2em] text-on-surface-variant">Status</th>
                  <th className="px-6 py-6 text-[10px] font-bold uppercase tracking-[0.2em] text-on-surface-variant text-center">Score</th>
                  <th className="px-6 py-6 text-[10px] font-bold uppercase tracking-[0.2em] text-on-surface-variant">Answers</th>
                  <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-[0.2em] text-on-surface-variant">Recommendation</th>
                  <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-[0.2em] text-on-surface-variant">Open</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/10">
                {interviews.map((item) => (
                  <tr key={item.id} className="hover:bg-white/3 transition-colors group">
                    <td className="px-8 py-6">
                      <div className="flex flex-col">
                        <span className="font-bold text-on-surface text-base">{item.candidate_name}</span>
                        <span className="text-[10px] text-on-surface-variant mt-0.5 font-medium tracking-wide">{item.candidate_email}</span>
                      </div>
                    </td>
                    <td className="px-6 py-6 text-sm font-medium text-on-surface">{item.role_name}</td>
                    <td className="px-6 py-6 text-sm text-on-surface-variant">{statusLabel(item.status)}</td>
                    <td className="px-6 py-6 text-center">
                      <span className="font-display text-2xl font-bold text-primary">{item.score ?? "-"}</span>
                    </td>
                    <td className="px-6 py-6 text-sm text-on-surface-variant">{item.answers_count}</td>
                    <td className="px-8 py-6 text-sm text-on-surface-variant">{recommendationLabel(item.recommendation)}</td>
                    <td className="px-8 py-6 text-sm text-on-surface-variant">
                      <Link href={`/admin/interviews/${item.id}`} className="font-semibold text-tertiary hover:text-primary transition-colors">
                        View details
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
