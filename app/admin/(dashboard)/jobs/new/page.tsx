"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  SparkleIcon,
  InfoIcon,
  FileTextIcon,
  ListChecksIcon,
  XIcon,
  FloppyDiskIcon,
  ChartBarIcon,
  LightbulbIcon,
  MagicWandIcon,
  CaretRightIcon,
} from "@phosphor-icons/react/dist/ssr";

export default function NewJobConfigurator() {
  const router = useRouter();
  const [skills, setSkills] = useState(["TypeScript", "Docker"]);
  const [newSkill, setNewSkill] = useState("");

  const handleAddSkill = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && newSkill.trim()) {
      e.preventDefault();
      if (!skills.includes(newSkill.trim())) {
        setSkills([...skills, newSkill.trim()]);
      }
      setNewSkill("");
    }
  };

  const removeSkill = (skillToRemove: string) => {
    setSkills(skills.filter((s) => s !== skillToRemove));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/admin/jobs");
  };

  return (
    <div className="max-w-6xl mx-auto p-2 pb-12 animate-in fade-in zoom-in-95 duration-500">
      {/* Breadcrumbs / Context Header */}
      <div className="mb-12 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 text-on-surface-variant text-[10px] font-semibold uppercase tracking-[0.2em] mb-3">
            <Link
              href="/admin/jobs"
              className="hover:text-primary transition-colors"
            >
              Recruitment
            </Link>
            <CaretRightIcon size={10} weight="bold" />
            <Link
              href="/admin/jobs"
              className="hover:text-primary transition-colors"
            >
              Roles
            </Link>
            <CaretRightIcon size={10} weight="bold" />
            <span className="text-primary">New Config</span>
          </div>
          <h2 className="text-4xl font-extrabold font-display tracking-tighter text-on-surface">
            Configure New Role
          </h2>
          <p className="text-on-surface-variant mt-3 text-lg max-w-2xl leading-relaxed">
            Define the role parameters so our AI can precisely trace the perfect
            candidate match.
          </p>
        </div>
        <div className="hidden lg:block">
          <div className="bg-surface-bright/20 backdrop-blur-md p-6 rounded border border-outline-variant/15 flex items-center gap-4 shadow-lg shadow-black/5 dark:shadow-black/40">
            <div className="w-12 h-12 rounded bg-surface-container-high flex items-center justify-center">
              <SparkleIcon weight="fill" className="text-primary text-xl" />
            </div>
            <div>
              <p className="text-xs font-bold text-primary uppercase tracking-widest">
                Digital Assistant
              </p>
              <p className="text-sm text-on-surface-variant">
                Real-time market sync active
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-10">
        {/* Main Form Section */}
        <div className="col-span-12 lg:col-span-8 space-y-8">
          <div className="bg-surface-container-low p-10 rounded border border-outline-variant/15 relative overflow-hidden shadow-lg shadow-black/5 dark:shadow-black/40">
            <form className="space-y-10" onSubmit={handleSubmit}>
              {/* Basic InfoIconrmation Section */}
              <section>
                <div className="flex items-center gap-3 mb-8">
                  <span className="w-8 h-8 rounded bg-surface-container-high flex items-center justify-center border border-outline-variant/15 shadow-inner">
                    <InfoIcon weight="fill" className="text-primary text-sm" />
                  </span>
                  <h3 className="text-lg font-display font-bold uppercase tracking-tight">
                    Basic InfoIconrmation
                  </h3>
                </div>

                <div className="grid grid-cols-2 gap-8">
                  <div className="col-span-2 md:col-span-1 space-y-2">
                    <label className="block text-[11px] font-bold uppercase tracking-widest text-on-surface-variant ml-1">
                      Job Title
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full bg-surface border border-outline-variant/20 rounded px-4 py-3.5 text-on-surface focus:border-primary/40 focus:ring-1 focus:ring-primary/20 transition-all placeholder:text-outline-variant/30"
                      placeholder="Senior Fullstack Engineer"
                    />
                  </div>
                  <div className="col-span-2 md:col-span-1 space-y-2">
                    <label className="block text-[11px] font-bold uppercase tracking-widest text-on-surface-variant ml-1">
                      Department
                    </label>
                    <select
                      className="w-full bg-surface border border-outline-variant/20 rounded px-4 py-3.5 text-on-surface focus:border-primary/40 focus:ring-1 focus:ring-primary/20 transition-all"
                      defaultValue="Engineering"
                    >
                      <option value="Engineering">Engineering</option>
                      <option value="Design">Design</option>
                      <option value="Operations">Operations</option>
                      <option value="Marketing">Marketing</option>
                      <option value="Sales">Sales</option>
                    </select>
                  </div>
                </div>
              </section>

              {/* Role Details */}
              <section>
                <div className="flex items-center gap-3 mb-8">
                  <span className="w-8 h-8 rounded bg-surface-container-high flex items-center justify-center border border-outline-variant/15 shadow-inner">
                    <FileTextIcon
                      weight="fill"
                      className="text-primary text-sm"
                    />
                  </span>
                  <h3 className="text-lg font-display font-bold uppercase tracking-tight">
                    Role Description
                  </h3>
                </div>
                <div className="space-y-2">
                  <label className="block text-[11px] font-bold uppercase tracking-widest text-on-surface-variant ml-1">
                    Detailed Description
                  </label>
                  <textarea
                    className="w-full bg-surface border border-outline-variant/20 rounded px-4 py-3.5 text-on-surface focus:border-primary/40 focus:ring-1 focus:ring-primary/20 transition-all placeholder:text-outline-variant/30 leading-relaxed"
                    placeholder="Describe the key responsibilities..."
                    rows={5}
                    required
                  ></textarea>
                </div>
              </section>

              {/* Requirements */}
              <section>
                <div className="flex items-center gap-3 mb-8">
                  <span className="w-8 h-8 rounded bg-surface-container-high flex items-center justify-center border border-outline-variant/15 shadow-inner">
                    <ListChecksIcon
                      weight="fill"
                      className="text-primary text-sm"
                    />
                  </span>
                  <h3 className="text-lg font-display font-bold uppercase tracking-tight">
                    Requirements & Skills
                  </h3>
                </div>

                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="block text-[11px] font-bold uppercase tracking-widest text-on-surface-variant ml-1">
                      Mandatory Requirements
                    </label>
                    <textarea
                      className="w-full bg-surface border border-outline-variant/20 rounded px-4 py-3.5 text-on-surface focus:border-primary/40 focus:ring-1 focus:ring-primary/20 transition-all placeholder:text-outline-variant/30 font-mono text-xs leading-loose"
                      placeholder="• Minimum 5 years of experience..."
                      rows={4}
                    ></textarea>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-[11px] font-bold uppercase tracking-widest text-on-surface-variant ml-1">
                      Technical Skills
                    </label>
                    <div className="flex flex-wrap gap-2 p-3 bg-surface border border-outline-variant/20 rounded min-h-[56px] items-center focus-within:border-primary/40 focus-within:ring-1 focus-within:ring-primary/20 transition-all">
                      {skills.map((skill) => (
                        <span
                          key={skill}
                          className="bg-surface-container-high text-on-surface px-3 py-1.5 rounded text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 border border-outline-variant/15"
                        >
                          {skill}
                          <XIcon
                            size={12}
                            weight="bold"
                            className="cursor-pointer hover:text-error transition-colors"
                            onClick={() => removeSkill(skill)}
                          />
                        </span>
                      ))}
                      <input
                        type="text"
                        value={newSkill}
                        onChange={(e) => setNewSkill(e.target.value)}
                        onKeyDown={handleAddSkill}
                        className="bg-transparent border-none p-0 text-xs focus:ring-0 flex-1 min-w-[120px] text-on-surface ml-2 placeholder:text-outline-variant/30 uppercase tracking-widest font-bold"
                        placeholder="ADD REQUIREMENT + ENTER"
                      />
                    </div>
                  </div>
                </div>
              </section>

              {/* Actions */}
              <div className="pt-8 border-t border-outline-variant/15 flex items-center justify-end gap-6">
                <Link
                  href="/admin/jobs"
                  className="text-[11px] font-bold uppercase tracking-[0.2em] text-on-surface-variant hover:text-on-surface transition-all active:scale-95"
                >
                  Cancel
                </Link>
                <button
                  type="submit"
                  className="px-10 py-4 rounded bg-primary text-surface text-[11px] font-bold uppercase tracking-[0.2em] shadow-md shadow-black/5 dark:shadow-black/20 hover:opacity-90 transition-all active:scale-[0.98] flex items-center gap-2"
                >
                  <FloppyDiskIcon size={16} weight="fill" />
                  Save Role
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Right Sidebar: Contextual Insights */}
        <div className="col-span-12 lg:col-span-4 space-y-6">
          {/* Insight Card 1: Salary */}
          <div className="bg-surface-container p-8 rounded border border-outline-variant/15 shadow-lg shadow-black/5 dark:shadow-black/40">
            <div className="flex items-center gap-3 mb-6">
              <ChartBarIcon
                weight="fill"
                className="text-on-surface-variant text-lg"
              />
              <h4 className="text-xs font-bold uppercase tracking-widest text-on-surface">
                Salary Estimate
              </h4>
            </div>
            <div className="space-y-4">
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-extrabold text-primary tracking-tighter">
                  $75k - $95k
                </span>
                <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">
                  USD/Year
                </span>
              </div>
              <p className="text-[11px] text-on-surface-variant leading-relaxed">
                Analytic projection for{" "}
                <span className="text-primary italic">Senior Roles</span> in the
                current ecosystem.
              </p>
              <div className="h-[2px] w-full bg-surface-container-high rounded-full overflow-hidden">
                <div className="h-full bg-primary w-[65%] rounded-full"></div>
              </div>
            </div>
          </div>

          {/* Insight Card 2: AI Matching Tip */}
          <div className="bg-surface-bright/5 p-8 rounded border border-primary/20 relative overflow-hidden group shadow-lg shadow-black/5 dark:shadow-black/40">
            <div className="absolute -right-8 -top-8 w-24 h-24 bg-primary/10 rounded-full blur-3xl transition-all group-hover:bg-primary/20"></div>
            <h4 className="text-xs font-bold text-primary mb-4 flex items-center gap-2 uppercase tracking-widest relative z-10">
              <LightbulbIcon weight="fill" className="text-lg" />
              Optimization
            </h4>
            <p className="text-sm text-on-surface leading-relaxed italic relative z-10">
              &quot;Inclusion of{" "}
              <span className="text-primary font-bold">Kubernetes</span>{" "}
              certification increases matching precision by 18%.&quot;
            </p>
          </div>

          {/* Insight Card 3: Preview */}
          <div className="bg-surface-container-low p-8 rounded border border-outline-variant/10 shadow-lg shadow-black/5 dark:shadow-black/40">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-on-surface-variant mb-6">
              Preview State
            </h4>
            <div className="space-y-5">
              <div className="aspect-video w-full rounded overflow-hidden grayscale contrast-[1.1] brightness-75 border border-outline-variant/15">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAFIIPRVgO4J3qCYOn9Ufk2pKhd0EcYiFItHEuhEUt_iJEKpi36PBDitJti1swdiqT-WKLcB8zGDNt-rFGNKKriiQ0E-iN3t_Nrl6flCRUlWfxfSYoVnIOAMjLgoKSJW9XtzEPjZ_I_A-EzWfSrvOf0JPq2ClhDMcUbH8mV1LI4owplPv1nKwH37ncdLHjwbAqYxSOQsFVNec6mOsePwd-4CfTTyiZJmCOZxzRfJc2yH4zVck2Bm-ToclHyoyppsB1GcfIk2rC20Q"
                  alt="Technology workspace preview"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="space-y-2">
                <div className="h-px w-full bg-outline-variant/20"></div>
                <div className="h-2 w-1/2 bg-outline-variant/10 rounded-full"></div>
              </div>
            </div>
          </div>

          {/* Floating Action Help */}
          <div className="flex justify-center pt-4">
            <button className="flex items-center gap-2 text-[10px] font-bold text-on-surface-variant hover:text-primary tracking-[0.2em] transition-colors uppercase">
              <MagicWandIcon size={14} weight="bold" />
              AI Autocomplete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
