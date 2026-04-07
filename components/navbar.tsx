import Link from "next/link";

import { ThemeToggle } from "./theme-toggle";

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-surface/80 backdrop-blur-xl border-b border-outline-variant/10">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 lg:px-12 py-4 gap-4">
        <div className="flex items-center gap-8">
          <span className="text-xl font-bold tracking-tighter text-on-surface font-display">
            The Intelligent Atelier
          </span>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/admin/login"
            className="hidden sm:inline-flex items-center rounded-full border border-outline-variant/20 bg-surface-container px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-on-surface transition-colors hover:border-primary/40 hover:text-primary"
          >
            Admin Access
          </Link>
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}
