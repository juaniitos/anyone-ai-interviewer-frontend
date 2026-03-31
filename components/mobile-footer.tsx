import { BriefcaseIcon, MicrophoneIcon, SparkleIcon } from "@phosphor-icons/react/dist/ssr";

export function MobileFooter() {
  return (
    <footer className="md:hidden fixed bottom-0 left-0 w-full flex justify-around items-center px-4 py-3 pb-safe bg-surface-container-high/90 backdrop-blur-lg z-50 border-t border-outline-variant/20">
      <a
        className="flex flex-col items-center text-primary font-bold bg-surface-bright rounded-xl px-4 py-2 scale-110 transition-transform"
        href="#"
      >
        <BriefcaseIcon size={20} weight="fill" />
        <span className="text-[10px] uppercase tracking-[0.05em] font-sans mt-1">
          Jobs
        </span>
      </a>
      <a
        className="flex flex-col items-center text-on-surface-variant opacity-80 hover:opacity-100 hover:text-on-surface transition-colors"
        href="#"
      >
        <MicrophoneIcon size={20} weight="duotone" />
        <span className="text-[10px] uppercase tracking-[0.05em] font-sans mt-1">
          Chat
        </span>
      </a>
      <a
        className="flex flex-col items-center text-on-surface-variant opacity-80 hover:opacity-100 hover:text-on-surface transition-colors"
        href="#"
      >
        <SparkleIcon size={20} weight="duotone" />
        <span className="text-[10px] uppercase tracking-[0.05em] font-sans mt-1">
          Insights
        </span>
      </a>
    </footer>
  );
}
