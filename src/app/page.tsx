
import Hero from "@/app/components/hero";
import { PopularCityList } from "@/app/components/popularCityList";
import Features from "@/app/components/features";
import HowItWorks from "@/app/components/howItWorks";
import Testimonials from "@/app/components/testimonials";
import Footer from "@/app/components/footer";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export default function Home() {
  return (
    <>
      <Hero />
      <PopularCityList />
      <Features />
      <HowItWorks />
      <Testimonials />
      
      {/* Bottom Call to Action Section */}
      <section className="py-20 relative overflow-hidden bg-neutral-900 dark:bg-black text-white">
        {/* Glow Effects */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-sm font-bold mb-6 border border-emerald-500/20">
            <Sparkles className="w-4 h-4" />
            <span>Plan Your Dream Getaway</span>
          </div>
          
          <h2 className="text-4xl sm:text-6xl font-black mb-6 tracking-tight">
            Ready to Start Your <br className="hidden sm:inline" /> Next Adventure?
          </h2>
          
          <p className="text-neutral-400 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-light">
            Skip the hours of planning. Let our artificial intelligence curate a personalized journey tailored precisely to you in seconds.
          </p>
          
          <div className="flex justify-center">
            <Link
              href="/create-new-trip"
              className="inline-flex items-center gap-2 px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-neutral-950 font-bold rounded-full transition-all hover:scale-105 shadow-lg shadow-emerald-500/20"
            >
              Start Planning Now <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
