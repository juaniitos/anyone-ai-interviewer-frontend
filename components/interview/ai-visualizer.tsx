import React from "react";

export function AiVisualizer({ active = true }: { active?: boolean }) {
  return (
    <div className="flex justify-center items-center h-16 relative">
      
      {/* Soft Amorphous Glow (Subtle and local) */}
      <div className={`absolute z-0 w-24 h-12 bg-primary/10 blur-xl rounded-full transition-all duration-1000 mix-blend-screen dark:mix-blend-lighten pointer-events-none ${active ? "animate-pulse opacity-100" : "opacity-40"}`}></div>

      {/* Abstract Waveform (Thin and Aligned Center as a subtle message) */}
      <div className={`relative z-30 flex items-center justify-center gap-1.5 pointer-events-none transition-opacity duration-300 ${active ? "opacity-80" : "opacity-40"}`}>
        <div className={`w-1.5 bg-primary/80 rounded-full shadow-sm ${active ? "animate-wave-10" : "h-4"}`} style={{ animationDelay: "0ms" }}></div>
        <div className={`w-1.5 bg-primary/80 rounded-full shadow-sm ${active ? "animate-wave-16" : "h-5"}`} style={{ animationDelay: "200ms" }}></div>
        <div className={`w-2 bg-secondary/90 rounded-full shadow-sm ${active ? "animate-wave-24" : "h-6"}`} style={{ animationDelay: "400ms" }}></div>
        <div className={`w-1.5 bg-tertiary-fixed/90 rounded-full shadow-sm ${active ? "animate-wave-14" : "h-5"}`} style={{ animationDelay: "250ms" }}></div>
        <div className={`w-2 bg-primary rounded-full shadow-sm ${active ? "animate-wave-32" : "h-7"}`} style={{ animationDelay: "600ms" }}></div>
        <div className={`w-1.5 bg-secondary/90 rounded-full shadow-sm ${active ? "animate-wave-16" : "h-5"}`} style={{ animationDelay: "150ms" }}></div>
        <div className={`w-2 bg-tertiary-fixed/80 rounded-full shadow-sm ${active ? "animate-wave-20" : "h-6"}`} style={{ animationDelay: "350ms" }}></div>
        <div className={`w-1.5 bg-primary/80 rounded-full shadow-sm ${active ? "animate-wave-12" : "h-4"}`} style={{ animationDelay: "100ms" }}></div>
        <div className={`w-1.5 bg-secondary/80 rounded-full shadow-sm ${active ? "animate-wave-8" : "h-3"}`} style={{ animationDelay: "500ms" }}></div>
      </div>
      
    </div>
  );
}
