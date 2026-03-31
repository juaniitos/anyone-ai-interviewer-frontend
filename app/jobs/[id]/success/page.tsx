import { CheckCircleIcon, ArrowLeftIcon } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function SuccessPage() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center w-full min-h-[85vh] py-12 md:py-24 animate-in fade-in duration-1000">
      
      {/* Decorative Background Aura */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden flex items-center justify-center">
         <div className="w-125 h-125 bg-primary/5 blur-[120px] rounded-full mix-blend-screen dark:mix-blend-lighten opacity-20"></div>
      </div>

      {/* Dashboard Body / Main Content */}
      <div className="px-6 md:px-12 max-w-4xl mx-auto w-full text-center space-y-12 relative z-10">
        
        {/* Success Content Section */}
        <section className="flex flex-col items-center gap-8">
          {/* Success Icon */}
          <div className="w-24 h-24 rounded-full bg-surface-container-highest flex items-center justify-center border border-outline-variant/10 shadow-lg relative">
            <div className="absolute inset-0 bg-primary/5 blur-lg rounded-full animate-pulse transition-opacity"></div>
            <CheckCircleIcon size={48} weight="fill" className="text-secondary-fixed relative z-10 drop-shadow-md" />
          </div>

          <div className="max-w-2xl">
            <span className="text-secondary font-sans text-xs uppercase tracking-[0.3em] font-bold block mb-6">
              Submission Confirmed
            </span>
            <h2 className="text-display-lg font-display text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tighter text-on-surface leading-tight">
              Thank you for completing the assessment!
            </h2>
            <div className="mt-8 space-y-4">
              <p className="text-on-surface-variant text-lg font-sans leading-relaxed px-4">
                Your AI-assisted interview has been processed successfully. We&apos;ve sent a confirmation email to your inbox.
              </p>
              <p className="text-surface-tint text-base font-sans leading-relaxed italic px-4">
                Our team will review the detailed results and get in touch with you in the next few days.
              </p>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <div className="pt-12 border-t border-outline-variant/10">
          <div className="bg-surface-container-low rounded-3xl p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-8 border border-outline-variant/5 shadow-xl">
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-display font-bold text-on-surface">Explore more opportunities</h3>
              <p className="text-on-surface-variant text-sm mt-2">Discover other roles that match your unique profile.</p>
            </div>
            
            <div className="flex w-full md:w-auto">
              <Link 
                href="/" 
                className="w-full bg-white text-black px-8 py-4 rounded-full font-bold font-sans text-sm uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-gray-200 transition-all active:scale-95 shadow-lg border border-white/20"
              >
                <ArrowLeftIcon size={20} weight="bold" />
                Back to Home
              </Link>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
