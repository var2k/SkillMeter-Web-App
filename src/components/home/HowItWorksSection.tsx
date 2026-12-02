import React from "react";
import { CheckCircle2, PlayCircle, BarChart3, MapPin, ArrowRight } from "lucide-react";

export function HowItWorksSection() {
  const steps = [
    {
      step: "01",
      icon: PlayCircle,
      title: "Select Your Domain & Skill",
      description:
        "Choose from curated skill assessments across Office, Python, SQL, Cloud, Web Dev, or Aptitude. Each test contains a balanced 20-question matrix.",
      highlight: "Strict Anti-Cheat & Timed Sessions",
    },
    {
      step: "02",
      icon: CheckCircle2,
      title: "Solve Real-World Scenarios",
      description:
        "Tackle code outputs, architectural debugging, spreadsheet formulas, and practical tasks — not just memorized trivia definitions.",
      highlight: "MCQ + Practical Assignments",
    },
    {
      step: "03",
      icon: BarChart3,
      title: "Multi-Tier Proficiency Scoring",
      description:
        "Our engine evaluates your accuracy across topics, difficulty levels, and time efficiency to assign an authentic Beginner, Intermediate, Advanced, or Expert tier.",
      highlight: "Practical Gate Requirement for Expert",
    },
    {
      step: "04",
      icon: MapPin,
      title: "Diagnostic Mistake Review & Roadmap",
      description:
        "Unpack why each mistake happened (Conceptual, Syntax, Logical, or Application) and receive a tailored step-by-step learning guide with verified resources.",
      highlight: "Personalized Improvement Plan",
    },
  ];

  return (
    <section className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-2">
            The SkillMeter Pipeline
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            How The Assessment Engine Works
          </h2>
          <p className="mt-3 text-base text-slate-600">
            A scientifically designed evaluation methodology that measures true problem-solving competence rather than rote recall.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {steps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="relative bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm hover:shadow-card transition-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-3xl font-black text-slate-200">
                      {item.step}
                    </span>
                    <div className="h-10 w-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">
                    {item.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100">
                  <span className="text-[11px] font-semibold text-blue-600 flex items-center gap-1">
                    <CheckCircle2 className="h-3 w-3" />
                    {item.highlight}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

