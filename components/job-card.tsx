import { MapPinIcon, ClockIcon, CurrencyDollarIcon } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";

export interface JobCardProps {
  id: string;
  title: string;
  description: string;
  location: string;
  type: string;
  salary: string;
  postedTime: string;
  aiInsight?: string;
  btnVariant?: "primary" | "tertiary";
}

export function JobCard({
  id,
  title,
  description,
  location,
  type,
  salary,
  postedTime,
  aiInsight,
  btnVariant = "primary",
}: JobCardProps) {
  return (
    <div className="group p-8 bg-surface-container hover:bg-surface-container-high transition-all rounded-xl relative overflow-hidden flex flex-col lg:flex-row justify-between gap-6 border border-transparent hover:border-outline-variant/10">
      {aiInsight && (
        <div className="absolute top-0 left-0 w-1 h-full bg-tertiary"></div>
      )}
      <div className="space-y-4 max-w-2xl w-full">
        <div className="flex flex-wrap gap-3 items-center">
          {aiInsight && (
            <span className="bg-secondary-container text-secondary text-[10px] font-sans uppercase tracking-widest px-2 py-1 rounded">
              AI Insight: {aiInsight}
            </span>
          )}
          <span className="text-on-surface-variant text-[10px] font-sans uppercase tracking-widest px-2 py-1">
            Posted {postedTime}
          </span>
        </div>
        <div className="space-y-2">
          <h3 className="text-2xl font-display font-bold text-on-surface group-hover:text-primary transition-colors">
            {title}
          </h3>
          <p className="text-on-surface-variant font-sans leading-relaxed line-clamp-2">
            {description}
          </p>
        </div>
        <div className="flex flex-wrap gap-6 items-center pt-2">
          <div className="flex items-center gap-2 text-on-surface-variant text-sm">
            <MapPinIcon className="text-lg" weight="duotone" />
            <span>{location}</span>
          </div>
          <div className="flex items-center gap-2 text-on-surface-variant text-sm">
            <ClockIcon className="text-lg" weight="duotone" />
            <span>{type}</span>
          </div>
          <div className="flex items-center gap-2 text-on-surface-variant text-sm">
            <CurrencyDollarIcon className="text-lg" weight="duotone" />
            <span>{salary}</span>
          </div>
        </div>
      </div>
      <div className="flex flex-row lg:flex-col justify-end gap-3 shrink-0">
        {btnVariant === "tertiary" ? (
          <Link href={`/jobs/${id}`} prefetch={true} className="inline-flex justify-center items-center bg-tertiary-fixed text-surface px-6 py-3 rounded-md font-semibold text-sm hover:bg-tertiary-fixed/90 transition-all active:scale-95">
            Apply Now
          </Link>
        ) : (
          <Link href={`/jobs/${id}`} prefetch={true} className="inline-flex justify-center items-center bg-primary text-on-primary px-6 py-3 rounded-md font-semibold text-sm hover:bg-primary/90 transition-all active:scale-95">
            Apply Now
          </Link>
        )}
      </div>
    </div>
  );
}
