"use client";

import Link from "next/link";
import {
  SparkleIcon,
  PlusIcon,
  DotsSixVerticalIcon,
  CheckCircleIcon,
  TextAlignLeftIcon,
  UploadSimpleIcon,
  WaveformIcon,
  ClockIcon,
  EyeIcon,
  MicrophoneIcon,
  CaretRightIcon,
} from "@phosphor-icons/react/dist/ssr";

export default function NewSurveyConfigurator() {
  return (
    <div className="max-w-7xl mx-auto p-2 pb-12 animate-in fade-in zoom-in-95 duration-500">
      
      {/* Breadcrumbs / Page Header */}
      <div className="flex flex-col mb-10">
        <div className="flex items-center gap-2 text-on-surface-variant mb-4 text-[10px] font-bold uppercase tracking-widest">
          <Link href="/admin/surveys" className="hover:text-primary transition-colors">Surveys</Link>
          <CaretRightIcon size={10} weight="bold" />
          <span className="text-primary">New Config</span>
        </div>
        
        <div className="flex items-center gap-2 text-primary mb-2">
          <SparkleIcon size={16} weight="fill" />
          <span className="text-xs font-bold tracking-widest uppercase">Intelligence Configuration</span>
        </div>
        <h2 className="font-display text-4xl font-extrabold tracking-tight text-on-surface mb-2">
          AI Assessment Configurator
        </h2>
        <p className="text-on-surface-variant max-w-2xl leading-relaxed text-sm">
          Customize the recruitment flow through dynamic surveys and vocal interview parameters, optimized by Lumina AI.
        </p>
      </div>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-12 gap-8">
        
        {/* Left Column: Survey Builder */}
        <div className="col-span-12 lg:col-span-7 space-y-6">
          <section className="bg-surface-container-low p-8 rounded-xl border border-outline-variant/15 relative overflow-hidden shadow-lg shadow-black/5 dark:shadow-black/40">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="font-display text-xl font-bold text-on-surface mb-1">Pre-Screening Questionnaire</h3>
                <p className="text-xs text-on-surface-variant">Pre-qualification queries for the candidate.</p>
              </div>
              <button className="flex items-center gap-2 bg-primary text-surface px-4 py-2 rounded text-sm font-bold hover:bg-white transition-all shadow-sm">
                <PlusIcon size={16} weight="bold" />
                Add Question
              </button>
            </div>

            {/* Question List */}
            <div className="space-y-4">
              {/* Question Card 1 */}
              <div className="bg-surface-container p-5 rounded-lg border border-outline-variant/5 group hover:border-primary/20 transition-all">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex gap-4">
                    <div className="bg-surface-container-high w-8 h-8 rounded flex items-center justify-center text-primary font-bold text-xs border border-outline-variant/20">
                      01
                    </div>
                    <div>
                      <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest mb-1">Technical Inquiry</p>
                      <p className="text-on-surface font-medium leading-snug">How many years of real-world experience do you have with cloud computing?</p>
                    </div>
                  </div>
                  <DotsSixVerticalIcon size={20} weight="bold" className="text-outline group-hover:text-primary transition-colors cursor-grab active:cursor-grabbing" />
                </div>
                <div className="flex gap-3 mt-4">
                  <span className="px-3 py-1 bg-surface text-[10px] rounded text-on-surface-variant border border-outline-variant/20 italic uppercase tracking-tighter">
                    Type: Single Choice
                  </span>
                  <span className="px-3 py-1 bg-surface text-[10px] rounded text-on-surface-variant border border-outline-variant/20 italic uppercase tracking-tighter">
                    Required
                  </span>
                </div>
              </div>

              {/* Question Card 2 */}
              <div className="bg-surface-container p-5 rounded-lg border border-outline-variant/5 group hover:border-primary/20 transition-all">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex gap-4">
                    <div className="bg-surface-container-high w-8 h-8 rounded flex items-center justify-center text-primary font-bold text-xs border border-outline-variant/20">
                      02
                    </div>
                    <div>
                      <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest mb-1">Culture & Fit</p>
                      <p className="text-on-surface font-medium leading-snug">Describe a complex technical challenge you recently solved and the business impact.</p>
                    </div>
                  </div>
                  <DotsSixVerticalIcon size={20} weight="bold" className="text-outline group-hover:text-primary transition-colors cursor-grab active:cursor-grabbing" />
                </div>
                <div className="flex gap-3 mt-4">
                  <span className="px-3 py-1 bg-surface text-[10px] rounded text-on-surface-variant border border-outline-variant/20 italic uppercase tracking-tighter">
                    Type: Open Text
                  </span>
                  <span className="px-3 py-1 bg-surface text-[10px] rounded text-on-surface-variant border border-outline-variant/20 italic uppercase tracking-tighter">
                    AI-Scored
                  </span>
                </div>
              </div>
            </div>

            {/* Add Question Types Picker */}
            <div className="mt-8 pt-6 border-t border-outline-variant/15 grid grid-cols-3 gap-3">
              <button className="flex flex-col items-center gap-2 p-4 bg-surface-container rounded-lg border border-outline-variant/15 hover:bg-surface-container-high transition-all group">
                <CheckCircleIcon size={24} weight="regular" className="text-primary opacity-70 group-hover:opacity-100 transition-opacity" />
                <span className="text-[9px] font-bold uppercase text-on-surface-variant group-hover:text-on-surface">Multiple Choice</span>
              </button>
              <button className="flex flex-col items-center gap-2 p-4 bg-surface-container rounded-lg border border-outline-variant/15 hover:bg-surface-container-high transition-all group">
                <TextAlignLeftIcon size={24} weight="regular" className="text-primary opacity-70 group-hover:opacity-100 transition-opacity" />
                <span className="text-[9px] font-bold uppercase text-on-surface-variant group-hover:text-on-surface">Free Text</span>
              </button>
              <button className="flex flex-col items-center gap-2 p-4 bg-surface-container rounded-lg border border-outline-variant/15 hover:bg-surface-container-high transition-all group">
                <UploadSimpleIcon size={24} weight="regular" className="text-primary opacity-70 group-hover:opacity-100 transition-opacity" />
                <span className="text-[9px] font-bold uppercase text-on-surface-variant group-hover:text-on-surface">File Upload</span>
              </button>
            </div>
          </section>
        </div>

        {/* Right Column: AI Voice Parameters */}
        <div className="col-span-12 lg:col-span-5 space-y-6">
          <section className="bg-surface-bright/5 backdrop-blur-md p-8 rounded-xl border border-outline-variant/15 relative shadow-xl shadow-black/5 dark:shadow-black/40 overflow-hidden">
            <div className="absolute top-0 right-0 p-4">
              <div className="bg-primary/10 px-3 py-1 rounded-full flex items-center gap-1.5 border border-primary/20">
                <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse"></span>
                <span className="text-[9px] font-bold text-primary uppercase tracking-tighter">Lumina v2.4 Active</span>
              </div>
            </div>

            <div className="mb-8">
              <h3 className="font-display text-xl font-bold text-on-surface mb-1">AI Vocal Identity</h3>
              <p className="text-xs text-on-surface-variant leading-relaxed">Define the voice personality and technical parameters of the automated interview.</p>
            </div>

            <div className="space-y-8">
              {/* Voice Selector */}
              <div>
                <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-4 block">Voice Model</label>
                <div className="grid grid-cols-2 gap-3">
                  <button className="flex items-center gap-3 p-3 bg-surface-container-high border border-primary rounded-lg transition-all">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                      <WaveformIcon size={16} weight="bold" className="text-primary" />
                    </div>
                    <div className="text-left">
                      <p className="text-xs font-bold text-on-surface">Elena</p>
                      <p className="text-[8px] text-on-surface-variant uppercase">Professional / Warm</p>
                    </div>
                  </button>
                  <button className="flex items-center gap-3 p-3 bg-surface-container border border-outline-variant/20 rounded-lg hover:border-on-surface-variant/50 transition-all">
                    <div className="w-8 h-8 rounded-full bg-surface flex items-center justify-center">
                      <WaveformIcon size={16} weight="regular" className="text-outline" />
                    </div>
                    <div className="text-left">
                      <p className="text-xs font-bold text-on-surface-variant">Javier</p>
                      <p className="text-[8px] text-outline uppercase">Direct / Technical</p>
                    </div>
                  </button>
                </div>
              </div>

              {/* Tone Slider */}
              <div>
                <div className="flex justify-between mb-3">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Interview Tone</label>
                  <span className="text-[10px] font-bold text-primary">Formal (85%)</span>
                </div>
                <div className="relative h-1 w-full bg-surface-container rounded-full overflow-hidden">
                  <div className="absolute top-0 left-0 h-full w-[85%] bg-primary rounded-full"></div>
                </div>
                <div className="flex justify-between mt-2 px-1">
                  <span className="text-[8px] font-medium text-outline uppercase">Casual</span>
                  <span className="text-[8px] font-medium text-outline uppercase">Executive</span>
                </div>
              </div>

              {/* Duration Setting */}
              <div className="bg-surface p-5 rounded-lg border border-outline-variant/15">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <ClockIcon size={20} weight="regular" className="text-primary/70" />
                    <div>
                      <p className="text-xs font-bold text-on-surface">Session Duration</p>
                      <p className="text-[10px] text-on-surface-variant">Max time per candidate</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="w-6 h-6 rounded bg-surface-container-high flex items-center justify-center text-on-surface-variant hover:text-on-surface transition-colors border border-outline-variant/20">-</button>
                    <span className="text-sm font-bold text-on-surface w-8 text-center">15</span>
                    <button className="w-6 h-6 rounded bg-surface-container-high flex items-center justify-center text-on-surface-variant hover:text-on-surface transition-colors border border-outline-variant/20">+</button>
                    <span className="text-[9px] font-bold text-outline ml-1">MIN</span>
                  </div>
                </div>
              </div>

              {/* Match Meter Insight (Specialized Component) */}
              <div className="bg-surface-container-high p-6 rounded-lg border border-outline-variant/20">
                <div className="flex gap-4 items-center">
                  <div className="relative w-12 h-12 shrink-0">
                    <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                      <circle className="stroke-surface" cx="18" cy="18" fill="none" r="16" strokeWidth="2.5"></circle>
                      <circle className="stroke-primary" cx="18" cy="18" fill="none" r="16" strokeDasharray="100" strokeDashoffset="25" strokeWidth="2.5"></circle>
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-primary">75%</div>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-on-surface mb-1">Match Optimizer</h4>
                    <p className="text-[10px] text-on-surface-variant leading-relaxed">Based on current thresholds, the AI engine projects a filtering accuracy of 75% before human intervention.</p>
                  </div>
                </div>
              </div>

            </div>
          </section>

          {/* Preview Card */}
          <div className="bg-surface-container p-6 rounded-xl border border-outline-variant/15 shadow-lg shadow-black/5 dark:shadow-black/40">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-2 bg-primary/10 rounded border border-primary/20">
                <EyeIcon size={16} weight="regular" className="text-primary" />
              </div>
              <h4 className="text-sm font-bold text-on-surface">Interface Live Preview</h4>
            </div>
            <div className="aspect-video bg-surface-container-lowest rounded-lg relative overflow-hidden flex items-center justify-center group border border-outline-variant/20">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBMB8xFs4_YYGmO0pSgvIGTIqG6QMid1pnbzFVRlnpcPO1suaf92udXNRN62fc3V4PjEVSBFvfk7C7E5H6deAyLZno42bzKzsdtkmhdmWAqf5JabkMBNtiQaGQn8YMjquhdO_etH4B8cdS56Xjr32MuinBpISwdVeHF9fmeGUQaDPePfkYNeiVDYBesJcRnWHkaEHg2_cUZgzAIeFW8rvWgQFn2DBSP4xxl3Nlxt3PF4WwLI-FPUssbpjzMPsF_H6EzMJFJliDMPA" 
                alt="Preview Background" 
                className="absolute inset-0 w-full h-full object-cover opacity-20 grayscale transition-transform duration-700 group-hover:scale-105"
              />
              <div className="relative z-10 flex flex-col items-center">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center animate-pulse mb-3 shadow-lg shadow-primary/20">
                  <MicrophoneIcon size={24} weight="fill" className="text-surface" />
                </div>
                <p className="text-[9px] font-bold text-primary tracking-widest uppercase mb-1">Listening...</p>
                <div className="flex gap-1 h-3 items-end">
                  <div className="w-1 h-full bg-primary rounded-full"></div>
                  <div className="w-1 h-1/2 bg-primary/60 rounded-full"></div>
                  <div className="w-1 h-3/4 bg-primary/80 rounded-full"></div>
                  <div className="w-1 h-1/3 bg-primary/40 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Global Actions */}
      <div className="mt-12 flex justify-end gap-6 pt-6 border-t border-outline-variant/15">
        <Link 
          href="/admin/surveys" 
          className="px-6 py-2.5 rounded text-sm font-bold text-on-surface-variant hover:text-on-surface transition-colors flex items-center"
        >
          Discard Changes
        </Link>
        <button className="px-8 py-2.5 bg-primary text-surface rounded text-sm font-bold shadow-xl shadow-black/5 dark:shadow-black/20 hover:scale-[1.01] active:scale-[0.98] transition-all">
          Save Configuration
        </button>
      </div>

    </div>
  );
}
