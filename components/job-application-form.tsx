import { BrainIcon, ShieldCheckIcon } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";

export function JobApplicationForm({ jobId }: { jobId: string }) {
  return (
    <aside className="w-full lg:w-[400px] shrink-0">
      <div className="bg-surface/40 backdrop-blur-2xl p-8 md:p-10 rounded-[2rem] border border-outline-variant/20 shadow-2xl sticky top-32">
        <div className="mb-10 text-center space-y-3">
          <h3 className="font-display text-3xl font-extrabold text-tertiary">Quick Application</h3>
          <p className="text-sm text-on-surface-variant font-sans">
            Initiate your journey with our AI curator in less than 2 minutes.
          </p>
        </div>
        
        <form className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest text-on-surface-variant pl-1 font-sans">
              Full Name
            </label>
            <input 
              className="w-full bg-surface-container-lowest border border-outline-variant/10 focus:ring-1 focus:ring-primary focus:border-primary py-4 px-5 text-on-surface placeholder:text-outline-variant rounded-xl transition-all outline-none font-sans text-sm" 
              placeholder="Julianne V. Blackwood" 
              type="text"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest text-on-surface-variant pl-1 font-sans">
              Email Address
            </label>
            <input 
              className="w-full bg-surface-container-lowest border border-outline-variant/10 focus:ring-1 focus:ring-primary focus:border-primary py-4 px-5 text-on-surface placeholder:text-outline-variant rounded-xl transition-all outline-none font-sans text-sm" 
              placeholder="julianne@atelier.design" 
              type="email"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest text-on-surface-variant pl-1 font-sans">
              LinkedIn Profile URL
            </label>
            <input 
              className="w-full bg-surface-container-lowest border border-outline-variant/10 focus:ring-1 focus:ring-primary focus:border-primary py-4 px-5 text-on-surface placeholder:text-outline-variant rounded-xl transition-all outline-none font-sans text-sm" 
              placeholder="linkedin.com/in/username" 
              type="url"
            />
          </div>
          <div className="pt-6 space-y-4">
            <Link 
              href={`/jobs/${jobId}/interview`}
              className="w-full bg-primary hover:bg-primary/90 text-on-primary font-bold py-5 rounded-xl flex items-center justify-center gap-3 transition-all active:scale-[0.98]" 
            >
              <BrainIcon size={24} weight="fill" />
              Start AI Interview
            </Link>
            <p className="text-[10px] text-center text-on-surface-variant/80 leading-tight font-sans">
              By continuing, you consent to the processing of your dossier by our editorial-grade neural evaluation system.
            </p>
          </div>
        </form>

        {/* Trust Factor/AI Highlight */}
        <div className="mt-10 pt-10 border-t border-outline-variant/10 flex items-center gap-5">
          <div className="w-12 h-12 rounded-full bg-surface-container-highest flex items-center justify-center shrink-0">
            <ShieldCheckIcon size={24} className="text-tertiary" />
          </div>
          <div>
            <p className="text-xs font-bold text-on-surface">Precision Guaranteed</p>
            <p className="text-[11px] text-on-surface-variant mt-0.5">
              98% match accuracy using our proprietary ATELIER Engine.
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
