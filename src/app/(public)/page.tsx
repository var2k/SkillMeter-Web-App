import React from "react";
import { HeroSection } from "@/components/home/HeroSection";
import { SkillCategoriesSection } from "@/components/home/SkillCategoriesSection";
import { HowItWorksSection } from "@/components/home/HowItWorksSection";
import { PopularSkillsSection } from "@/components/home/PopularSkillsSection";
import { BenefitsSection } from "@/components/home/BenefitsSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, ShieldCheck } from "lucide-react";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <HeroSection />
      <PopularSkillsSection />
      <SkillCategoriesSection />
      <HowItWorksSection />
      <BenefitsSection />
      <TestimonialsSection />

      {/* Call to action banner */}
      <section className="py-16 bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-800 text-white relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm text-blue-100 text-xs font-semibold mb-6">
            <ShieldCheck className="h-4 w-4" />
            <span>Ready for Honest, Unbiased Assessment?</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
            Take Your Free Assessment Today
          </h2>
          <p className="text-blue-100 max-w-2xl mx-auto text-base mb-8 leading-relaxed">
            Test your proficiency in Excel, Python, or SQL in 25 minutes. Receive an instant breakdown of your strengths, blindspots, and personalized roadmap.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/skills" className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto bg-white text-blue-800 hover:bg-blue-50 font-semibold gap-2 shadow-lg">
                Explore All 35+ Skills
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/about" className="w-full sm:w-auto">
              <Button size="lg" variant="outline" className="w-full sm:w-auto border-white/30 text-white hover:bg-white/10">
                Methodology & Criteria
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

