import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { JobFilters } from "@/components/job-filters";
import { JobListings } from "@/components/job-listings";
import { MobileFooter } from "@/components/mobile-footer";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-surface selection:bg-tertiary selection:text-tertiary-fixed font-sans">
      <Navbar />

      <Hero />

      <div className="pb-24 px-6 lg:px-12 max-w-7xl mx-auto flex flex-col md:flex-row gap-12 w-full">
        <JobFilters />
        <JobListings />
      </div>

      <Footer />
      <MobileFooter />
    </div>
  );
}
