import { InterviewExperience } from "@/components/interview/interview-experience";

type PageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ session?: string; token?: string; lang?: "en" | "es" }>;
};

export default async function InterviewPage({
  params,
  searchParams,
}: PageProps) {
  const resolvedParams = await params;
  const resolvedSearchParams = await searchParams;

  return (
    <InterviewExperience
      backHref={`/jobs/${resolvedParams.id}`}
      interviewId={resolvedSearchParams.session}
      token={resolvedSearchParams.token}
      initialLanguage={resolvedSearchParams.lang}
    />
  );
}
