import { AiVisualizer } from "@/components/interview/ai-visualizer";
import { VoiceVisualizer } from "@/components/interview/voice-visualizer";
import { ArrowLeftIcon, MicrophoneStageIcon } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function InterviewPage({ params }: PageProps) {
  const resolvedParams = await params;

  return (
    <div className="flex h-screen overflow-hidden bg-surface text-on-surface font-sans selection:bg-tertiary-fixed selection:text-tertiary">
      
      {/* Main Content Canvas (No Sidebar) */}
      <main className="flex-1 flex flex-col relative bg-surface-container-low min-w-0">
        
        {/* Top App Bar : Secondary Navigation */}
        <header className="w-full z-40 bg-surface-container-low/80 backdrop-blur-md border-b border-outline-variant/5">
          <div className="max-w-5xl mx-auto flex justify-between items-center px-6 md:px-12 py-6 w-full">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
              <Link 
                href={`/jobs/${resolvedParams.id}`} 
                className="group flex items-center gap-2 text-on-surface-variant hover:text-on-surface transition-colors"
              >
                <ArrowLeftIcon size={18} weight="bold" />
                <span className="font-sans text-xs uppercase tracking-[0.1em] font-medium">
                  Back to Dossier
                </span>
              </Link>
              <div className="hidden sm:block h-4 w-[1px] bg-outline-variant/30"></div>
              <h1 className="font-display font-bold text-2xl tracking-tighter text-on-surface">
                Neural Assessor
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-2 px-4 py-2 rounded-full bg-surface-container-high border border-outline-variant/10 shadow-sm">
                <span className="w-2.5 h-2.5 rounded-full bg-error animate-pulse shadow-[0_0_8px_rgba(246,243,238,0.5)]"></span>
                <span className="text-[10px] uppercase font-bold tracking-widest text-on-surface-variant">
                  Live Session
                </span>
              </span>
            </div>
          </div>
        </header>

        {/* Interaction Area */}
        <div className="flex-1 flex flex-col md:flex-row w-full max-w-7xl mx-auto h-full relative z-20 items-center justify-center gap-12 md:gap-24 lg:gap-32 px-8">
          {/* Left: AI Speaker Visualizer */}
          <div className="flex items-center justify-center w-full md:w-auto md:flex-1 md:pb-24">
            <div className="scale-125 md:scale-150">
              <AiVisualizer />
            </div>
          </div>

          {/* Right: AI Transcription & Controls */}
          <div className="flex flex-col items-center justify-center w-full md:w-auto md:flex-1 md:pb-24">
            <div className="text-on-surface font-sans leading-relaxed text-xl lg:text-2xl font-light text-center max-w-2xl animate-fade-in-up md:mb-4">
              Fascinating. Before we dive into the specific algorithms you implemented, how did you handle state synchronization across distributed worker nodes?
            </div>
            
            {/* User Interaction Controls */}
            <div className="w-full flex justify-center">
              <VoiceVisualizer />
            </div>
          </div>
        </div>

        {/* Mobile Nav (Bottom Bar Alternative for Mobile) */}
        <nav className="md:hidden fixed bottom-0 left-0 w-full flex justify-around items-center px-4 py-3 pb-safe bg-surface-container-highest/90 backdrop-blur-2xl z-50 border-t border-outline-variant/10">
          <Link href={`/jobs/${resolvedParams.id}`} className="flex flex-col items-center text-on-surface-variant opacity-80 hover:text-on-surface">
            <ArrowLeftIcon size={24} />
            <span className="text-[10px] uppercase tracking-[0.05em] mt-1">Exit</span>
          </Link>
          <button className="flex flex-col items-center text-surface font-bold bg-tertiary-fixed rounded-xl px-5 py-3 scale-110 shadow-lg">
            <MicrophoneStageIcon size={24} weight="fill" />
            <span className="text-[10px] uppercase tracking-[0.05em] mt-1 leading-none">Talk</span>
          </button>
        </nav>

        {/* Decorative Gradient Mesh Background */}
        <div className="absolute inset-0 pointer-events-none z-0 opacity-40 mix-blend-screen dark:mix-blend-lighten">
          <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[70%] bg-primary/20 rounded-[100%] blur-[120px]"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[60%] bg-tertiary/10 rounded-[100%] blur-[120px]"></div>
        </div>

      </main>
    </div>
  );
}
