import { SparkleIcon, UserIcon } from "@phosphor-icons/react/dist/ssr";
import { AiVisualizer } from "@/components/interview/ai-visualizer";

export function ChatArea() {
  return (
    <div className="flex-1 flex flex-col min-h-0 w-full items-center z-20">
      <section className="w-full max-w-5xl h-full flex flex-col px-6 md:px-12 overflow-y-auto scrollbar-hide">
        <div className="w-full space-y-12 py-12 pb-16">
        
        {/* AI Message */}
        <div className="flex gap-6 group animate-fade-in-up">
          <div className="flex-shrink-0 mt-1">
            <div className="w-10 h-10 rounded-xl bg-surface/40 backdrop-blur-2xl flex items-center justify-center border border-outline-variant/20 shadow-lg">
              <SparkleIcon size={20} className="text-tertiary-fixed" weight="fill" />
            </div>
          </div>
          <div className="flex-1 space-y-4">
            <div className="text-on-surface font-sans leading-relaxed text-lg font-light max-w-2xl">
              Hello Julianne. I am the ATELIER Neural Engine. I have analyzed your portfolio, and it shows 
              a strong intersection between design and scalable systems. Shall we begin the technical evaluation?
            </div>
          </div>
        </div>

        {/* User Message */}
        <div className="flex gap-6 justify-end animate-fade-in-up" style={{ animationDelay: "200ms" }}>
          <div className="flex-1 text-right space-y-3">
            <div className="inline-block bg-surface-container-high px-8 py-5 rounded-[2rem] rounded-tr-none text-on-surface-variant font-sans leading-relaxed max-w-xl text-left border border-outline-variant/10 shadow-sm">
              Absolutely. I am ready to discuss my previous generative architecture projects.
            </div>
            <div className="text-[10px] text-outline uppercase tracking-widest mr-2 font-semibold">
              Acknowledged 1m ago
            </div>
          </div>
          <div className="flex-shrink-0 mt-1">
            <div className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center border border-outline-variant/10">
              <UserIcon size={20} className="text-on-surface-variant" weight="duotone" />
            </div>
          </div>
        </div>

        {/* AI Message (Follow UP) */}
        <div className="flex gap-6 group animate-fade-in-up" style={{ animationDelay: "400ms" }}>
          <div className="flex-shrink-0 mt-1">
            <div className="w-10 h-10 rounded-xl bg-surface/40 backdrop-blur-2xl flex items-center justify-center border border-outline-variant/20 shadow-lg">
              <SparkleIcon size={20} className="text-tertiary-fixed" weight="fill" />
            </div>
          </div>
          <div className="flex-1 space-y-4">
            <div className="text-on-surface font-sans leading-relaxed text-lg font-light max-w-2xl text-left">
              Fascinating. Before we dive into the specific algorithms you implemented, how did you handle state synchronization across distributed worker nodes?
            </div>
            <div className="text-[10px] text-outline uppercase tracking-widest font-semibold flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-outline rounded-full"></span> Assessor Note Added
            </div>
          </div>
        </div>

        {/* User Message */}
        <div className="flex gap-6 justify-end animate-fade-in-up" style={{ animationDelay: "600ms" }}>
          <div className="flex-1 text-right space-y-3">
            <div className="inline-block bg-surface-container-high px-8 py-5 rounded-[2rem] rounded-tr-none text-on-surface-variant font-sans leading-relaxed max-w-xl text-left border border-outline-variant/10 shadow-sm">
              We primarily used an event-sourcing pattern mixed with Redis for caching immediately available states. I can break down the exact flow if needed.
            </div>
          </div>
          <div className="flex-shrink-0 mt-1">
            <div className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center border border-outline-variant/10">
              <UserIcon size={20} className="text-on-surface-variant" weight="duotone" />
            </div>
          </div>
        </div>

        {/* AI Message */}
        <div className="flex gap-6 group animate-fade-in-up" style={{ animationDelay: "800ms" }}>
          <div className="flex-shrink-0 mt-1">
            <div className="w-10 h-10 rounded-xl bg-surface/40 backdrop-blur-2xl flex items-center justify-center border border-outline-variant/20 shadow-lg">
              <SparkleIcon size={20} className="text-tertiary-fixed" weight="fill" />
            </div>
          </div>
          <div className="flex-1 space-y-4">
            <div className="text-on-surface font-sans leading-relaxed text-lg font-light max-w-2xl text-left border-l-2 border-primary/20 pl-4 py-1 italic">
              &quot;We primarily used an event-sourcing pattern mixed with Redis...&quot;
            </div>
            <div className="text-on-surface font-sans leading-relaxed text-lg font-light max-w-2xl text-left">
              Yes, please do. I am specifically interested in how you managed eventual consistency during peak loads without blocking the main event loops.
            </div>
          </div>
        </div>

        {/* AI Message (Processing) */}
        <div className="flex gap-6 animate-fade-in-up" style={{ animationDelay: "1000ms" }}>
          <div className="flex-shrink-0 mt-1">
            <div className="w-10 h-10 rounded-xl bg-surface/40 backdrop-blur-2xl flex items-center justify-center border border-outline-variant/20 shadow-lg">
              <SparkleIcon size={20} className="text-tertiary-fixed-dim" weight="duotone" />
            </div>
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-1.5 h-10">
              <span className="w-2 h-2 rounded-full bg-tertiary animate-pulse duration-700"></span>
              <span className="w-2 h-2 rounded-full bg-tertiary animate-pulse duration-700" style={{ animationDelay: "150ms" }}></span>
              <span className="w-2 h-2 rounded-full bg-tertiary animate-pulse duration-700" style={{ animationDelay: "300ms" }}></span>
            </div>
          </div>
        </div>

        {/* AI Speaking Indicator (Placed right at the end of chat as a continuous active message) */}
        <div className="w-full flex justify-center pb-8 pt-4">
          <AiVisualizer />
        </div>

        </div>
      </section>
    </div>
  );
}
