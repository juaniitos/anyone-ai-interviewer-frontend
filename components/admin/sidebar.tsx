import Link from "next/link";
import { 
  Brain, 
  Briefcase, 
  ListChecks, 
  Robot, 
  Gear, 
  Question, 
  SignOut 
} from "@phosphor-icons/react/dist/ssr";

export function AdminSidebar() {
  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-surface-container-low border-r border-outline-variant/15 flex flex-col pt-20 pb-8 px-4 z-50 transition-all duration-300 ease-in-out font-display text-sm tracking-wide uppercase">
      
      {/* Brand Header */}
      <div className="mb-10 px-4 flex items-center gap-3">
        <div className="w-8 h-8 rounded bg-primary flex items-center justify-center">
          <Brain weight="fill" className="text-surface text-xl" />
        </div>
        <div className="flex flex-col">
          <h1 className="text-sm font-extrabold tracking-tighter text-on-surface">Digital Curator</h1>
          <p className="text-[9px] text-on-surface-variant font-bold tracking-[0.2em]">AI Administration</p>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 space-y-1">
        {/* Active Tab: Cargos (Jobs) */}
        <Link 
          href="/admin/jobs" 
          className="flex items-center gap-3 px-4 py-3 rounded text-on-surface bg-surface-container-high border-l-2 border-primary transition-all shadow-md shadow-black/5 dark:shadow-black/40"
        >
          <Briefcase size={20} weight="regular" />
          <span className="font-semibold">Jobs</span>
        </Link>
        <Link 
          href="/admin/surveys" 
          className="flex items-center gap-3 px-4 py-3 rounded text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-all"
        >
          <ListChecks size={20} weight="regular" />
          <span>Surveys</span>
        </Link>
        <Link 
          href="/admin/interviews" 
          className="flex items-center gap-3 px-4 py-3 rounded text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-all"
        >
          <Robot size={20} weight="regular" />
          <span>AI Interviews</span>
        </Link>
        <Link 
          href="/admin/settings" 
          className="flex items-center gap-3 px-4 py-3 rounded text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-all"
        >
          <Gear size={20} weight="regular" />
          <span>Settings</span>
        </Link>
      </nav>

      {/* Footer Navigation */}
      <div className="mt-auto pt-6 border-t border-outline-variant/15 space-y-1">
        <Link 
          href="/admin/support" 
          className="flex items-center gap-3 px-4 py-2 rounded text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-all"
        >
          <Question size={18} weight="regular" />
          <span className="text-xs">Support</span>
        </Link>
        <Link 
          href="/admin/login" 
          className="flex items-center gap-3 px-4 py-2 rounded text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-all group"
        >
          <SignOut size={18} weight="regular" className="group-hover:text-red-400" />
          <span className="text-xs group-hover:text-red-400">Logout</span>
        </Link>
      </div>

    </aside>
  );
}
