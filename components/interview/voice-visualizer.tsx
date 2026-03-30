import { MicrophoneStageIcon } from "@phosphor-icons/react/dist/ssr";

export function VoiceVisualizer() {
  return (
    <div className="relative w-full pt-4 pb-12 md:pt-6 md:pb-20 shrink-0 z-30 bg-surface-container-low/90 backdrop-blur-xl border-t border-outline-variant/5 hidden md:flex justify-center">
      
      {/* Hold To Speak Button (White Version, Centered and Lifted) */}
      <button className="z-20 bg-white text-black px-12 py-5 rounded-[2rem] font-bold font-sans text-sm uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-gray-100 transition-all active:scale-95 shadow-2xl shrink-0 border border-white/20">
        <MicrophoneStageIcon size={24} weight="fill" className="text-black" />
        Hold to Speak
      </button>

    </div>
  );
}
