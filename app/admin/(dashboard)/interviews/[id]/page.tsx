import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ArrowLeftIcon, DownloadSimpleIcon } from "@phosphor-icons/react/dist/ssr";

import { fetchAdminInterviewDetail } from "@/lib/api";

function recommendationLabel(recommendation?: string | null) {
  if (!recommendation) return "Not available yet";
  if (recommendation === "strong_yes") return "Strong yes";
  if (recommendation === "consider") return "Consider";
  return "Needs review";
}

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function AdminInterviewDetailPage({ params }: PageProps) {
  const { id } = await params;
  const cookieStore = await cookies();
  const accessToken = cookieStore.get("admin_access_token")?.value;

  if (!accessToken) {
    redirect("/admin/login");
  }

  let interview;
  try {
    interview = await fetchAdminInterviewDetail(id, accessToken);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not load interview detail.";
    if (message.includes("401") || message.includes("403") || message.toLowerCase().includes("invalid token")) {
      redirect("/admin/login");
    }
    throw error;
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="space-y-2">
          <Link href="/admin/interviews" className="inline-flex items-center gap-2 text-sm text-on-surface-variant hover:text-on-surface transition-colors">
            <ArrowLeftIcon size={16} /> Back to interviews
          </Link>
          <h2 className="font-display text-4xl font-extrabold text-on-surface tracking-tight">
            {interview.candidate.full_name}
          </h2>
          <p className="text-on-surface-variant text-lg">
            {interview.job_role.name} · {interview.status}
          </p>
        </div>
        <Link
          href="/api/admin/interviews/export"
          className="inline-flex items-center gap-2 rounded-xl border border-outline-variant/15 px-4 py-3 text-sm font-semibold text-on-surface"
        >
          <DownloadSimpleIcon size={18} /> Export all interviews
        </Link>
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr),360px]">
        <section className="rounded-[2rem] border border-outline-variant/15 bg-surface/70 p-6 md:p-8 shadow-xl shadow-black/5 dark:shadow-black/40 space-y-6">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-on-surface-variant mb-2">Transcript</p>
            <h3 className="font-display text-2xl text-tertiary">Question by question review</h3>
          </div>

          <div className="space-y-5">
            {interview.answers.length === 0 ? (
              <div className="rounded-2xl border border-outline-variant/10 bg-surface-container-lowest p-5 text-sm text-on-surface-variant">
                No answers have been saved for this interview yet.
              </div>
            ) : (
              interview.answers.map((answer) => (
                <article key={answer.id} className="rounded-2xl border border-outline-variant/10 bg-surface-container-lowest p-5 space-y-4">
                  <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-[0.28em] text-on-surface-variant">Question {answer.question_number}</p>
                      <p className="text-sm text-on-surface-variant">Question ID: {answer.question_id}</p>
                    </div>
                    <div className="text-sm text-on-surface-variant">
                      {new Date(answer.created_at).toLocaleString()}
                    </div>
                  </div>
                  <div className="rounded-xl bg-background/30 px-4 py-4 text-sm leading-7 text-on-surface">
                    {answer.transcript}
                  </div>
                  <div className="flex flex-wrap gap-4 text-xs text-on-surface-variant">
                    <span>Duration: {answer.audio_duration_sec ?? "-"}</span>
                    <span>STT confidence: {answer.stt_confidence ?? "-"}</span>
                  </div>
                </article>
              ))
            )}
          </div>
        </section>

        <aside className="space-y-6">
          <section className="rounded-[2rem] border border-outline-variant/15 bg-surface/70 p-6 shadow-xl shadow-black/5 dark:shadow-black/40 space-y-4">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-on-surface-variant mb-2">Candidate</p>
              <h3 className="font-display text-2xl text-tertiary">Profile snapshot</h3>
            </div>
            <div className="space-y-2 text-sm text-on-surface-variant">
              <p><span className="text-on-surface font-semibold">Email:</span> {interview.candidate.email}</p>
              <p><span className="text-on-surface font-semibold">Phone:</span> {interview.candidate.phone ?? "Not provided"}</p>
              <p><span className="text-on-surface font-semibold">Years of experience:</span> {interview.candidate.years_experience ?? "-"}</p>
              <p><span className="text-on-surface font-semibold">Skills:</span> {interview.candidate.skills?.join(", ") || "Not provided"}</p>
            </div>
            {interview.candidate.cv_summary ? (
              <div className="rounded-xl bg-surface-container-lowest p-4 text-sm leading-7 text-on-surface">
                {interview.candidate.cv_summary}
              </div>
            ) : null}
          </section>

          <section className="rounded-[2rem] border border-outline-variant/15 bg-surface/70 p-6 shadow-xl shadow-black/5 dark:shadow-black/40 space-y-4">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-on-surface-variant mb-2">Evaluation</p>
              <h3 className="font-display text-2xl text-tertiary">Hiring recommendation</h3>
            </div>
            {interview.evaluation ? (
              <>
                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-xl bg-surface-container-lowest p-4">
                    <p className="text-xs uppercase tracking-[0.2em] text-on-surface-variant">Score</p>
                    <p className="font-display text-4xl text-primary">{interview.evaluation.score}</p>
                  </div>
                  <div className="rounded-xl bg-surface-container-lowest p-4">
                    <p className="text-xs uppercase tracking-[0.2em] text-on-surface-variant">Recommendation</p>
                    <p className="text-lg font-semibold text-on-surface">{recommendationLabel(interview.evaluation.recommendation)}</p>
                  </div>
                </div>
                <div className="rounded-xl bg-surface-container-lowest p-4 text-sm leading-7 text-on-surface">
                  {interview.evaluation.summary}
                </div>
                <div className="space-y-2 text-sm text-on-surface-variant">
                  <p><span className="text-on-surface font-semibold">Strengths:</span> {interview.evaluation.strengths ?? "-"}</p>
                  <p><span className="text-on-surface font-semibold">Areas of improvement:</span> {interview.evaluation.areas_of_improvement ?? "-"}</p>
                  <p><span className="text-on-surface font-semibold">Model:</span> {interview.evaluation.model_used}</p>
                </div>
              </>
            ) : (
              <div className="rounded-xl bg-surface-container-lowest p-4 text-sm text-on-surface-variant">
                This interview does not have a final evaluation yet.
              </div>
            )}
          </section>
        </aside>
      </div>
    </div>
  );
}
