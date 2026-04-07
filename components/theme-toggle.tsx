"use client";

import { SunIcon, MoonIcon } from "@phosphor-icons/react/dist/ssr";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

function subscribe() {
  return () => {};
}

function getClientSnapshot() {
  return true;
}

function getServerSnapshot() {
  return false;
}

export function ThemeToggle() {
  const { setTheme, resolvedTheme } = useTheme();
  const mounted = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);

  if (!mounted) {
    return <div className="w-10 h-10" />;
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="relative flex items-center justify-center w-10 h-10 rounded-full bg-surface-container-lowest border border-outline-variant/30 hover:bg-surface-container-high transition-all group overflow-hidden shadow-sm"
      aria-label="Toggle theme"
    >
      <SunIcon 
        size={20} 
        weight="duotone"
        className={`absolute transition-all duration-500 ease-in-out text-primary ${
          isDark ? "rotate-0 opacity-100 scale-100" : "-rotate-90 opacity-0 scale-50"
        }`} 
      />
      <MoonIcon 
        size={20} 
        weight="duotone"
        className={`absolute transition-all duration-500 ease-in-out text-on-surface-variant ${
          isDark ? "rotate-90 opacity-0 scale-50" : "rotate-0 opacity-100 scale-100 group-hover:text-primary"
        }`} 
      />
    </button>
  );
}
