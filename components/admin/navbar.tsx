import { 
  MagnifyingGlass, 
  Bell, 
  Question 
} from "@phosphor-icons/react/dist/ssr";
import { ThemeToggle } from "@/components/theme-toggle";

export function AdminNavbar() {
  return (
    <header className="fixed top-0 left-0 w-full h-16 z-40 bg-surface/80 backdrop-blur-xl border-b border-outline-variant/15 flex items-center justify-between px-8 pl-72 shadow-md shadow-black/5 dark:shadow-2xl dark:shadow-black/40 font-display tracking-tight">
      
      {/* Search Section */}
      <div className="flex items-center gap-4 flex-1">
        <div className="relative w-full max-w-md group">
          <MagnifyingGlass 
            size={18} 
            weight="bold" 
            className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-primary transition-colors" 
          />
          <input 
            type="text" 
            className="w-full bg-surface-container border-none rounded py-2 pl-10 pr-4 text-sm text-on-surface focus:ring-1 focus:ring-primary/40 transition-all placeholder:text-on-surface-variant/50" 
            placeholder="Search jobs or departments..." 
          />
        </div>
      </div>

      {/* Utilities & Profile Section */}
      <div className="flex items-center gap-5">
        <ThemeToggle />
        
        <button className="p-2 text-on-surface-variant hover:text-on-surface transition-colors">
          <Bell size={20} weight="regular" />
        </button>
        <button className="p-2 text-on-surface-variant hover:text-on-surface transition-colors">
          <Question size={20} weight="regular" />
        </button>
        
        <div className="h-6 w-px bg-outline-variant/30"></div>
        
        <div className="flex items-center gap-3 group cursor-pointer hover:opacity-80 transition-opacity">
          <div className="flex flex-col items-end">
            <p className="text-xs font-bold text-on-surface">Admin Global</p>
            <p className="text-[10px] text-on-surface-variant">admin@stratum.ai</p>
          </div>
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCvuK6t1sFO6qVdiEuKejB1ofdi3HqXxzJBhY25nKtZMfWUTYxsAWK_XIUxSFGij_mLbH2OI6WMNR5bPQ1vKIwYUlcONPvaq1epkocNvQ2Ip8SkjgqdQOi-OER8IBvtbSXJ7N5ezstGgcOBAe0Fh5xqD3g8ixTrQp17gkjTlDyGQc64eeZmxRP95b0n3eezsQOO-aly7FkGJONcEDt4DuPawj-PXoOwdqWDXaN4tYNuaG4xVUdvl8N6AmAoJxeU4-jjPo958FOEww" 
            alt="Administrator profile" 
            className="w-9 h-9 rounded-full border border-primary/20 object-cover" 
          />
        </div>
      </div>
      
    </header>
  );
}
