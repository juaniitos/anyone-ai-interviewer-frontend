import { MicrophoneStageIcon } from "@phosphor-icons/react/dist/ssr";

export function VoiceVisualizer() {
  return (
    <div className="relative w-full p-6 md:p-8 shrink-0 z-30 bg-surface-container-low/80 backdrop-blur-xl border-t border-outline-variant/5">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 relative">
        
        {/* Voice Visualizer / Ambient Aura Container */}
        <div className="relative flex justify-center items-center h-24 w-48 shrink-0">
          
          {/* Soft Amorphous Glow */}
          <div className="absolute z-0 w-48 h-24 bg-primary/10 blur-2xl rounded-full animate-pulse transition-all duration-1000 mix-blend-screen dark:mix-blend-lighten"></div>
          <div className="absolute z-0 w-24 h-12 bg-tertiary-fixed/10 blur-xl rounded-full animate-pulse scale-x-150 transition-all duration-700"></div>

          {/* Abstract Waveform (Thin and beside the button) */}
          <div className="relative z-30 flex items-center justify-center gap-1.5 md:gap-2 opacity-90 pointer-events-none drop-shadow-md">
            <div className="w-1.5 md:w-2 bg-primary/80 rounded-full animate-wave-10 shadow-sm" style={{ animationDelay: "0ms" }}></div>
            <div className="w-1.5 md:w-2 bg-primary/90 rounded-full animate-wave-16 shadow-sm" style={{ animationDelay: "200ms" }}></div>
            <div className="w-2 md:w-2.5 bg-secondary rounded-full animate-wave-24 shadow-md" style={{ animationDelay: "400ms" }}></div>
            <div className="w-1.5 md:w-2 bg-tertiary-fixed rounded-full animate-wave-14 shadow-sm" style={{ animationDelay: "250ms" }}></div>
            <div className="w-2 md:w-3 bg-primary rounded-full animate-wave-32 shadow-lg" style={{ animationDelay: "600ms" }}></div>
            <div className="w-1.5 md:w-2 bg-secondary rounded-full animate-wave-16 shadow-sm" style={{ animationDelay: "150ms" }}></div>
            <div className="w-2 md:w-2.5 bg-tertiary-fixed/90 rounded-full animate-wave-20 shadow-md" style={{ animationDelay: "350ms" }}></div>
            <div className="w-1.5 md:w-2 bg-primary/90 rounded-full animate-wave-12 shadow-sm" style={{ animationDelay: "100ms" }}></div>
            <div className="w-1.5 bg-secondary/80 rounded-full animate-wave-8 shadow-sm" style={{ animationDelay: "500ms" }}></div>
          </div>
        </div>

        {/* Hold To Speak Button (White Version, Side by Side) */}
        <button className="z-20 bg-white text-black px-8 py-4 md:py-5 rounded-[2rem] font-bold font-sans text-xs md:text-sm uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-gray-100 transition-all active:scale-95 shadow-2xl shrink-0 border border-white/20">
          <MicrophoneStageIcon size={24} weight="fill" className="text-black" />
          Hold to Speak
        </button>

      </div>
    </div>
  );
}
