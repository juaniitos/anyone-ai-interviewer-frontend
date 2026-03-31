"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ThemeToggle } from "@/components/theme-toggle";

export default function AdminLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/admin");
  };

  return (
    <div className="bg-surface text-on-surface font-sans selection:bg-tertiary/30 selection:text-tertiary min-h-screen flex flex-col">
      
      {/* Independent Floating Theme Toggle */}
      <div className="absolute top-6 right-8 z-50">
        <ThemeToggle />
      </div>

      {/* Main Content Canvas */}
      <main 
        className="flex-grow flex items-center justify-center relative px-6 py-12 md:py-20 overflow-hidden"
        style={{ backgroundImage: "radial-gradient(circle at center, var(--color-surface-container) 0%, var(--color-surface) 100%)" }}
      >
        
        {/* Background Texture (Subtle blur orbs) */}
        <div className="absolute inset-0 opacity-20 dark:opacity-10 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/20 blur-[120px]"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] rounded-full bg-tertiary/10 blur-[100px]"></div>
        </div>

        {/* Login Container */}
        <div className="w-full max-w-md relative z-10 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <div className="bg-surface-bright/20 dark:bg-surface-bright/40 backdrop-blur-[20px] p-10 md:p-12 rounded-xl shadow-ambient border border-outline-variant/15">
            
            {/* Brand Section */}
            <div className="mb-12 text-center">
              <h1 
                className="font-display text-3xl font-extrabold tracking-tighter text-on-surface mb-2 uppercase drop-shadow-[0_0_20px_rgba(var(--color-on-surface),0.1)]"
              >
                ATELIER
              </h1>
              <p className="font-sans text-xs tracking-[0.2em] text-on-surface-variant uppercase">
                Administrative Access
              </p>
            </div>

            {/* Form Section */}
            <form onSubmit={handleLogin} className="space-y-8">
              <div className="space-y-6">
                
                {/* Email Input */}
                <div className="space-y-2">
                  <label className="font-sans text-[10px] tracking-widest text-on-surface-variant uppercase ml-2">Email Address</label>
                  <div className="relative group">
                    <input 
                      type="email" 
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-transparent border-0 border-b border-outline-variant/30 focus:border-outline focus:ring-0 text-on-surface font-display px-2 py-3 transition-colors duration-300 placeholder:text-outline/30" 
                      placeholder="admin@intelligent-atelier.com" 
                    />
                  </div>
                </div>

                {/* Password Input */}
                <div className="space-y-2">
                  <label className="font-sans text-[10px] tracking-widest text-on-surface-variant uppercase ml-2">Password</label>
                  <div className="relative group">
                    <input 
                      type="password" 
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-transparent border-0 border-b border-outline-variant/30 focus:border-outline focus:ring-0 text-on-surface font-display px-2 py-3 transition-colors duration-300 placeholder:text-outline/30" 
                      placeholder="••••••••" 
                    />
                  </div>
                </div>
              </div>

              <div className="pt-4 flex flex-col gap-6">
                {/* Login Button */}
                <button 
                  type="submit"
                  className="w-full py-4 bg-on-surface text-surface font-display font-bold text-sm tracking-tight rounded-md hover:opacity-90 transition-all duration-300 active:scale-[0.98] shadow-lg shadow-black/10 dark:shadow-black/20"
                >
                  Sign In
                </button>

                {/* Forgot Password */}
                <div className="text-center">
                  <a href="#" className="font-sans text-xs text-on-surface-variant hover:text-on-surface transition-colors duration-200 underline-offset-4 hover:underline">
                    Forgot your password?
                  </a>
                </div>
              </div>
            </form>
          </div>
        </div>
      </main>
      
    </div>
  );
}
