import { MicrophoneStageIcon, PlayIcon } from "@phosphor-icons/react/dist/ssr";

export function VoiceVisualizer() {
  return (
    <div
      className="relative z-30 flex justify-center mt-8 animate-fade-in-up"
      style={{ animationDelay: "200ms" }}
    >
      {/* Hold To Speak Button (White Version, Lifted) */}
      <button className="z-20 bg-white text-black px-12 py-5 rounded-4xl font-bold font-sans text-sm uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-gray-100 transition-all active:scale-95 shadow-2xl shrink-0 border border-white/20">
        <PlayIcon size={24} weight="fill" className="text-black" />
        Start record
      </button>
    </div>
  );
}
