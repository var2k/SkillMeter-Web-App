import React from "react";
import { Star, Quote, UserCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function TestimonialsSection() {
  const testimonials = [
    {
      name: "Priya Sharma",
      role: "Junior Data Analyst",
      institution: "Recent Graduate, University of Pune",
      skillEvaluated: "Microsoft Excel & SQL",
      levelAchieved: "Advanced (78%)",
      quote:
        "Standard online quizzes asked definitions of VLOOKUP. SkillMeter tested me on nested XLOOKUP edge cases and CTE window functions. The mistake diagnostic showed I was confused by table array sorting. The roadmap resolved it in 3 days.",
      avatarColor: "bg-blue-100 text-blue-700",
    },
    {
      name: "Alex Rivera",
      role: "Frontend Engineer",
      institution: "Mid-level Developer seeking Senior Role",
      skillEvaluated: "React & TypeScript",
      levelAchieved: "Advanced (82%)",
      quote:
        "The practical gate prevented me from getting an unearned 'Expert' score because I stumbled on complex useCallback memory leak scenarios. It was humbling and exactly what I needed before interviewing with top-tier product companies.",
      avatarColor: "bg-purple-100 text-purple-700",
    },
    {
      name: "David Chen",
      role: "Corporate Training Lead",
      institution: "Tech Talent Development Group",
      skillEvaluated: "Python & Data Structures",
      levelAchieved: "Expert (94%)",
      quote:
        "We pilot-tested SkillMeter across 40 new graduate hires. Having the mistake categorizer differentiate between syntax slips versus fundamental conceptual errors saved our mentors hundreds of hours of manual review.",
      avatarColor: "bg-emerald-100 text-emerald-700",
    },
  ];

  return (
    <section className="py-16 sm:py-20 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-semibold mb-3">
            <UserCheck className="h-3.5 w-3.5 text-blue-600" />
            <span>Candidate Case Studies</span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Candidate & Evaluator Experiences
          </h2>
          <p className="mt-3 text-sm text-slate-500">
            <span className="font-semibold text-slate-700">[Sample Testimonials]</span> — Simulated reviews from our initial candidate testing cohort demonstrating performance evaluation and roadmap progression.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="bg-slate-50 rounded-2xl p-6 border border-slate-200/80 shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <Badge variant="secondary" className="text-[10px]">
                    Sample Testimonial
                  </Badge>
                </div>

                <Quote className="h-6 w-6 text-slate-300 mb-2" />
                <p className="text-xs text-slate-700 leading-relaxed italic mb-6">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200/60">
                <div className="flex items-center gap-3">
                  <div className={`h-9 w-9 rounded-full ${t.avatarColor} font-bold text-xs flex items-center justify-center shrink-0`}>
                    {t.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 leading-snug">
                      {t.name}
                    </h4>
                    <p className="text-[11px] text-slate-500">{t.role}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[10px] text-blue-600 font-medium">
                        {t.skillEvaluated}
                      </span>
                      <span className="text-[10px] text-emerald-700 font-semibold bg-emerald-50 px-1.5 py-0.2 rounded">
                        {t.levelAchieved}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

