import { fetchPublicJob, fetchPublicJobs } from "@/lib/api";

export type Job = {
  id: string;
  title: string;
  department: string;
  description: string;
  location: string;
  type: string;
  salary: string;
  postedTime: string;
  aiInsight?: string;
  btnVariant: "primary" | "tertiary";
  details: {
    missionHighlight: string;
    responsibilities: string[];
    technicalCore: string;
    designLiteracy: string;
    benefits: {
      category: string;
      value: string;
    }[];
  };
};

function mapJob(job: Awaited<ReturnType<typeof fetchPublicJob>>): Job {
  return {
    id: job.id,
    title: job.title,
    department: job.department || "General",
    description: job.description || "AI-powered opportunity",
    location: job.location,
    type: job.employment_type,
    salary: job.salary_range,
    postedTime: job.posted_time,
    aiInsight: job.ai_insight || undefined,
    btnVariant: job.ai_insight ? "tertiary" : "primary",
    details: {
      missionHighlight: job.mission_highlight,
      responsibilities: job.responsibilities,
      technicalCore: job.technical_core,
      designLiteracy: job.design_literacy,
      benefits: job.benefits,
    },
  };
}

export async function getJobs(): Promise<Job[]> {
  const jobs = await fetchPublicJobs();
  return jobs.map((job) =>
    mapJob({
      ...job,
      question_count: 0,
      mission_highlight:
        job.description ||
        `Join ${job.department || "our team"} and help shape the future of AI interviewing.`,
      responsibilities: [
        `Own outcomes as a ${job.title}.`,
        "Collaborate across design, product, and engineering.",
        "Communicate clearly with stakeholders and peers.",
      ],
      technical_core: (job.skills_required || []).join(", ") || "Communication and execution",
      design_literacy:
        "Thoughtful communication, structure, and candidate empathy are strongly valued.",
      benefits: [
        { category: "Flexibility", value: "Remote-friendly collaboration" },
        { category: "Impact", value: "Direct work on AI-native workflows" },
      ],
    }),
  );
}

export async function getJobById(id: string): Promise<Job | undefined> {
  try {
    return mapJob(await fetchPublicJob(id));
  } catch {
    return undefined;
  }
}
