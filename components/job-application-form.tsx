"use client";

import { BrainIcon, ShieldCheckIcon } from "@phosphor-icons/react";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

import { submitApplication } from "@/lib/api";

export function JobApplicationForm({ jobId }: { jobId: string }) {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [cvSummary, setCvSummary] = useState("");
  const [skills, setSkills] = useState("");
  const [yearsExperience, setYearsExperience] = useState("");
  const [interviewLanguage, setInterviewLanguage] = useState<"en" | "es">("en");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await submitApplication({
        job_role_id: jobId,
        full_name: fullName,
        email,
        phone: phone || undefined,
        cv_summary: cvSummary || undefined,
        skills: skills
          .split(",")
          .map((skill) => skill.trim())
          .filter(Boolean),
        years_experience: yearsExperience ? Number(yearsExperience) : undefined,
        interview_language: interviewLanguage,
      });

      router.push(
        `/jobs/${jobId}/interview?session=${response.interview.id}&token=${encodeURIComponent(
          response.interview_token,
        )}&lang=${interviewLanguage}`,
      );
    } catch (submissionError) {
      setError(
        submissionError instanceof Error
          ? submissionError.message
          : "We could not start the interview. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <aside className="w-full lg:w-[400px] shrink-0">
      <div className="bg-surface/40 backdrop-blur-2xl p-8 md:p-10 rounded-[2rem] border border-outline-variant/20 shadow-2xl sticky top-32">
        <div className="mb-10 text-center space-y-3">
          <h3 className="font-display text-3xl font-extrabold text-tertiary">
            Quick Application
          </h3>
          <p className="text-sm text-on-surface-variant font-sans">
            Start the live AI interview as soon as your profile is submitted.
          </p>
        </div>

        <form className="space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest text-on-surface-variant pl-1 font-sans">
              Full Name
            </label>
            <input
              className="w-full bg-surface-container-lowest border border-outline-variant/10 focus:ring-1 focus:ring-primary focus:border-primary py-4 px-5 text-on-surface placeholder:text-outline-variant rounded-xl transition-all outline-none font-sans text-sm"
              placeholder="Julianne V. Blackwood"
              type="text"
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest text-on-surface-variant pl-1 font-sans">
              Email Address
            </label>
            <input
              className="w-full bg-surface-container-lowest border border-outline-variant/10 focus:ring-1 focus:ring-primary focus:border-primary py-4 px-5 text-on-surface placeholder:text-outline-variant rounded-xl transition-all outline-none font-sans text-sm"
              placeholder="julianne@atelier.design"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest text-on-surface-variant pl-1 font-sans">
              Phone
            </label>
            <input
              className="w-full bg-surface-container-lowest border border-outline-variant/10 focus:ring-1 focus:ring-primary focus:border-primary py-4 px-5 text-on-surface placeholder:text-outline-variant rounded-xl transition-all outline-none font-sans text-sm"
              placeholder="+593 99 999 9999"
              type="tel"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest text-on-surface-variant pl-1 font-sans">
              Years of Experience
            </label>
            <input
              className="w-full bg-surface-container-lowest border border-outline-variant/10 focus:ring-1 focus:ring-primary focus:border-primary py-4 px-5 text-on-surface placeholder:text-outline-variant rounded-xl transition-all outline-none font-sans text-sm"
              placeholder="5"
              type="number"
              min="0"
              value={yearsExperience}
              onChange={(event) => setYearsExperience(event.target.value)}
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest text-on-surface-variant pl-1 font-sans">
              Core Skills
            </label>
            <input
              className="w-full bg-surface-container-lowest border border-outline-variant/10 focus:ring-1 focus:ring-primary focus:border-primary py-4 px-5 text-on-surface placeholder:text-outline-variant rounded-xl transition-all outline-none font-sans text-sm"
              placeholder="Python, LangGraph, FastAPI"
              type="text"
              value={skills}
              onChange={(event) => setSkills(event.target.value)}
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest text-on-surface-variant pl-1 font-sans">
              Interview Language
            </label>
            <select
              className="w-full bg-surface-container-lowest border border-outline-variant/10 focus:ring-1 focus:ring-primary focus:border-primary py-4 px-5 text-on-surface rounded-xl transition-all outline-none font-sans text-sm"
              value={interviewLanguage}
              onChange={(event) => setInterviewLanguage(event.target.value as "en" | "es")}
            >
              <option value="en">English</option>
              <option value="es">Español</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest text-on-surface-variant pl-1 font-sans">
              Profile Summary
            </label>
            <textarea
              className="w-full min-h-28 bg-surface-container-lowest border border-outline-variant/10 focus:ring-1 focus:ring-primary focus:border-primary py-4 px-5 text-on-surface placeholder:text-outline-variant rounded-xl transition-all outline-none font-sans text-sm resize-y"
              placeholder="Tell us the highlights we should know before your interview."
              value={cvSummary}
              onChange={(event) => setCvSummary(event.target.value)}
            />
          </div>

          {error ? (
            <div className="rounded-xl border border-red-400/20 bg-red-400/10 px-4 py-3 text-sm text-red-200">
              {error}
            </div>
          ) : null}

          <div className="pt-6 space-y-4">
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary hover:bg-primary/90 text-on-primary font-bold py-5 rounded-xl flex items-center justify-center gap-3 transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
            >
              <BrainIcon size={24} weight="fill" />
              {loading ? "Preparing Interview..." : "Start AI Interview"}
            </button>
            <p className="text-[10px] text-center text-on-surface-variant/80 leading-tight font-sans">
              Your session link is created instantly and tied to your candidate profile.
            </p>
          </div>
        </form>

        <div className="mt-10 pt-10 border-t border-outline-variant/10 flex items-center gap-5">
          <div className="w-12 h-12 rounded-full bg-surface-container-highest flex items-center justify-center shrink-0">
            <ShieldCheckIcon size={24} className="text-tertiary" />
          </div>
          <div>
            <p className="text-xs font-bold text-on-surface">Precision Guaranteed</p>
            <p className="text-[11px] text-on-surface-variant mt-0.5">
              Your interview flow is generated from real backend data, not demo placeholders.
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
