import { notFound } from "next/navigation";
import { getJobById } from "@/lib/data/jobs";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { JobApplicationForm } from "@/components/job-application-form";
import { MapPinIcon, CurrencyDollarIcon, BriefcaseIcon } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import { ArrowLeftIcon } from "@phosphor-icons/react/dist/ssr";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function JobDetailsPage({ params }: PageProps) {
  const resolvedParams = await params;
  const job = await getJobById(resolvedParams.id);

  if (!job) {
    notFound();
  }

  return (
    <div className="flex flex-col min-h-screen bg-surface selection:bg-tertiary selection:text-tertiary-fixed font-sans">
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 lg:px-12 py-32 w-full flex-1">
        
        {/* Breadcrumb / Back Link */}
        <Link 
          href="/"
          className="inline-flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors mb-12 font-medium text-sm"
        >
          <ArrowLeftIcon /> Back to Atelier
        </Link>
        
        <div className="flex flex-col lg:flex-row gap-16 lg:items-start w-full">
          {/* Left Column: Content Canvas */}
          <div className="flex-1 space-y-16">
            
            {/* Hero Header Section */}
            <section className="space-y-8">
              <div className="space-y-3">
                <span className="font-sans text-xs uppercase tracking-[0.2em] text-on-surface-variant font-semibold">
                  {job.department}
                </span>
                <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-on-surface leading-none">
                  {job.title}
                </h1>
              </div>

              <div className="flex flex-wrap gap-4 items-center">
                <div className="flex items-center gap-2 bg-surface-container px-5 py-2.5 rounded-full border border-outline-variant/10">
                  <MapPinIcon size={18} className="text-primary" weight="duotone" />
                  <span className="text-sm font-medium text-on-surface">{job.location}</span>
                </div>
                <div className="flex items-center gap-2 bg-surface-container px-5 py-2.5 rounded-full border border-outline-variant/10">
                  <CurrencyDollarIcon size={18} className="text-primary" weight="duotone" />
                  <span className="text-sm font-medium text-on-surface">{job.salary}</span>
                </div>
                <div className="flex items-center gap-2 bg-surface-container px-5 py-2.5 rounded-full border border-outline-variant/10">
                  <BriefcaseIcon size={18} className="text-primary" weight="duotone" />
                  <span className="text-sm font-medium text-on-surface">{job.type}</span>
                </div>
              </div>
            </section>

            {/* Detailed Job Description */}
            <article className="space-y-16 max-w-3xl">
              
              {/* Mission */}
              <div className="space-y-6">
                <h2 className="font-display text-2xl font-bold border-l-2 border-tertiary pl-6 text-on-surface">
                  Mission & Responsibilities
                </h2>
                <div className="space-y-6 text-on-surface-variant font-sans leading-relaxed text-lg">
                  <p>{job.details.missionHighlight}</p>
                  <ul className="space-y-4">
                    {job.details.responsibilities.map((task, idx) => (
                      <li key={idx} className="flex gap-4 items-start">
                        <span className="text-tertiary font-bold pt-1 leading-none">•</span>
                        <span>{task}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Requirements */}
              <div className="space-y-6">
                <h2 className="font-display text-2xl font-bold border-l-2 border-tertiary pl-6 text-on-surface">
                  Requirements
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-6 bg-surface-container lg:bg-transparent lg:border lg:border-outline-variant/20 rounded-[1.5rem] lg:rounded-2xl transition-colors hover:bg-surface-container-high">
                    <h3 className="text-on-surface font-semibold mb-3 font-display text-lg">
                      Technical Core
                    </h3>
                    <p className="text-sm text-on-surface-variant font-sans leading-relaxed">
                      {job.details.technicalCore}
                    </p>
                  </div>
                  <div className="p-6 bg-surface-container lg:bg-transparent lg:border lg:border-outline-variant/20 rounded-[1.5rem] lg:rounded-2xl transition-colors hover:bg-surface-container-high">
                    <h3 className="text-on-surface font-semibold mb-3 font-display text-lg">
                      Design Literacy
                    </h3>
                    <p className="text-sm text-on-surface-variant font-sans leading-relaxed">
                      {job.details.designLiteracy}
                    </p>
                  </div>
                </div>
              </div>

              {/* Human Benefits */}
              <div className="space-y-6">
                <h2 className="font-display text-2xl font-bold border-l-2 border-tertiary pl-6 text-on-surface">
                  Human Benefits
                </h2>
                <div className="flex flex-wrap gap-4">
                  {job.details.benefits.map((benefit, idx) => (
                    <div key={idx} className="bg-surface-container-high px-6 py-4 rounded-xl flex flex-col gap-1 border-l-2 border-tertiary shadow-sm">
                      <span className="text-xs uppercase tracking-tighter text-on-surface-variant font-semibold">
                        {benefit.category}
                      </span>
                      <span className="text-on-surface font-medium text-sm">
                        {benefit.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

            </article>
          </div>

          {/* Right Column: Quick Application Panel */}
          <div className="lg:w-[400px] shrink-0">
            <JobApplicationForm jobId={resolvedParams.id} />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
