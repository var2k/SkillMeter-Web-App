"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Sparkles,
  ArrowRight,
  Search,
  CheckCircle2,
  TrendingUp,
  Brain,
  ShieldAlert,
  Layers,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ALL_SKILLS } from "@/lib/constants/skills-data";

export function HeroSection() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredQuickSkills = searchQuery.trim()
    ? ALL_SKILLS.filter(
        (s) =>
          s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          s.categoryName?.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5)
    : [];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/skills?q=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      router.push("/skills");
    }
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-slate-50/60 to-slate-100/50 py-16 sm:py-24 border-b border-slate-200/70">
      {/* Background ambient decorative shapes */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none overflow-hidden">
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-blue-100/50 rounded-full blur-3xl" />
        <div className="absolute top-1/4 -right-24 w-96 h-96 bg-purple-100/40 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          {/* Trust pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-semibold mb-6 shadow-xs animate-in fade-in duration-700">
            <Sparkles className="h-3.5 w-3.5 text-blue-600" />
            <span>Beyond Standard Quizzes: Rigorous Multi-Tier Skill Evaluation</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.15]">
            Discover Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">True Skill Level</span>.
          </h1>

          {/* Subtitle */}
          <p className="mt-6 text-lg sm:text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto">
            SkillMeter combines scenario-based questions, code debugging, and practical problem solving to classify your proficiency into <span className="font-semibold text-slate-900">Beginner</span>, <span className="font-semibold text-slate-900">Intermediate</span>, <span className="font-semibold text-slate-900">Advanced</span>, or <span className="font-semibold text-slate-900">Expert</span> — backed by exhaustive mistake diagnostics and personalized learning roadmaps.
          </p>

          {/* Action buttons */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link href="/skills" className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto gap-2 shadow-md bg-blue-600 hover:bg-blue-700 text-base">
                Start Assessment
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/about" className="w-full sm:w-auto">
              <Button size="lg" variant="outline" className="w-full sm:w-auto text-base">
                How Evaluation Works
              </Button>
            </Link>
          </div>

          {/* Search Bar */}
          <div className="mt-10 max-w-xl mx-auto relative">
            <form onSubmit={handleSearchSubmit} className="relative flex items-center">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Search className="h-5 w-5" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search any skill (e.g., Excel, Python, SQL, React, Power BI)..."
                className="w-full pl-11 pr-28 py-3.5 rounded-xl border border-slate-300 bg-white text-slate-900 text-sm shadow-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
              <div className="absolute inset-y-1.5 right-1.5 flex items-center">
                <Button type="submit" size="sm" className="h-8 px-3 text-xs">
                  Search
                </Button>
              </div>
            </form>

            {/* Live Search Autocomplete Dropdown */}
            {filteredQuickSkills.length > 0 && (
              <div className="absolute top-full mt-2 w-full bg-white rounded-xl border border-slate-200 shadow-xl z-20 overflow-hidden text-left py-2">
                <div className="px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Matching Skills
                </div>
                {filteredQuickSkills.map((skill) => (
                  <Link
                    key={skill.id}
                    href={`/assessment/${skill.id}`}
                    className="flex items-center justify-between px-3.5 py-2 hover:bg-slate-50 transition-colors group"
                  >
                    <div>
                      <div className="text-sm font-semibold text-slate-800 group-hover:text-blue-600">
                        {skill.name}
                      </div>
                      <div className="text-xs text-slate-400">{skill.categoryName}</div>
                    </div>
                    <span className="text-xs text-blue-600 font-medium opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                      Assess Now <ArrowRight className="h-3 w-3" />
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Value Badges */}
          <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4 text-left pt-8 border-t border-slate-200/80">
            <div className="flex items-start gap-2.5">
              <div className="p-1.5 rounded-lg bg-blue-100 text-blue-700 shrink-0 mt-0.5">
                <ShieldAlert className="h-4 w-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-900">Practical Gating</h4>
                <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                  Expert tier requires passing real practical challenges.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <div className="p-1.5 rounded-lg bg-purple-100 text-purple-700 shrink-0 mt-0.5">
                <Brain className="h-4 w-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-900">Mistake Diagnostic</h4>
                <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                  Pinpoints conceptual vs syntax vs logic flaws.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <div className="p-1.5 rounded-lg bg-emerald-100 text-emerald-700 shrink-0 mt-0.5">
                <TrendingUp className="h-4 w-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-900">Adaptive Insights</h4>
                <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                  Calculates topic & difficulty-wise performance.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <div className="p-1.5 rounded-lg bg-amber-100 text-amber-700 shrink-0 mt-0.5">
                <Layers className="h-4 w-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-900">Custom Roadmap</h4>
                <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                  Curated exercises to close identified gaps.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

