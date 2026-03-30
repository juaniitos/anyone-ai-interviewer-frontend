import React from "react";

export function AiVisualizer() {
  return (
    <div className="flex justify-center items-center h-16 relative">
      
      {/* Soft Amorphous Glow (Subtle and local) */}
      <div className="absolute z-0 w-24 h-12 bg-primary/10 blur-xl rounded-full animate-pulse transition-all duration-1000 mix-blend-screen dark:mix-blend-lighten pointer-events-none"></div>

      {/* Abstract Waveform (Thin and Aligned Center as a subtle message) */}
      <div className="relative z-30 flex items-center justify-center gap-1.5 opacity-60 pointer-events-none">
        <div className="w-1.5 bg-primary/80 rounded-full animate-wave-10 shadow-sm" style={{ animationDelay: "0ms" }}></div>
        <div className="w-1.5 bg-primary/80 rounded-full animate-wave-16 shadow-sm" style={{ animationDelay: "200ms" }}></div>
        <div className="w-2 bg-secondary/90 rounded-full animate-wave-24 shadow-sm" style={{ animationDelay: "400ms" }}></div>
        <div className="w-1.5 bg-tertiary-fixed/90 rounded-full animate-wave-14 shadow-sm" style={{ animationDelay: "250ms" }}></div>
        <div className="w-2 bg-primary rounded-full animate-wave-32 shadow-sm" style={{ animationDelay: "600ms" }}></div>
        <div className="w-1.5 bg-secondary/90 rounded-full animate-wave-16 shadow-sm" style={{ animationDelay: "150ms" }}></div>
        <div className="w-2 bg-tertiary-fixed/80 rounded-full animate-wave-20 shadow-sm" style={{ animationDelay: "350ms" }}></div>
        <div className="w-1.5 bg-primary/80 rounded-full animate-wave-12 shadow-sm" style={{ animationDelay: "100ms" }}></div>
        <div className="w-1.5 bg-secondary/80 rounded-full animate-wave-8 shadow-sm" style={{ animationDelay: "500ms" }}></div>
      </div>
      
    </div>
  );
}
