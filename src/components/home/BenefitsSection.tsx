import React from "react";
import {
  Target,
  CheckCircle,
  AlertTriangle,
  Award,
  Zap,
  Briefcase,
} from "lucide-react";

export function BenefitsSection() {
  const benefits = [
    {
      icon: Target,
      title: "Eliminate Imposter Syndrome & Guesswork",
      description:
        "Understand exactly what percentile of practical ability you command. Our 4-tier benchmark eliminates ambiguity on your resume and LinkedIn profiles.",
    },
    {
      icon: AlertTriangle,
      title: "Pinpoint Hidden Knowledge Gaps",
      description:
        "Standard test scores only give a raw percentage. SkillMeter analyzes whether missed questions stem from syntax ignorance, logical flaws, or conceptual misunderstandings.",
    },
    {
      icon: Award,
      title: "Auditable Practical Competency",
      description:
        "Multiple-choice memorization will not grant an Expert badge. Candidates must prove competency through real scenario synthesis and debugging challenges.",
    },
    {
      icon: Briefcase,
      title: "Technical Interview Preparedness",
      description:
        "Questions are engineered in collaboration with hiring managers to mirror actual technical screenings, live coding evaluations, and case studies.",
    },
    {
      icon: Zap,
      title: "Instant Personalized Roadmaps",
      description:
        "No more browsing hundreds of random tutorials. Receive a targeted curriculum that focuses exclusively on topics where you scored below proficient.",
    },
    {
      icon: CheckCircle,
      title: "Granular Topic & Difficulty Insights",
      description:
        "Interactive radar and bar breakdowns allow you to see how your accuracy holds up as questions scale from Beginner foundations to Expert architectures.",
    },
  ];

  return (
    <section className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-2">
            Why SkillMeter
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Benefits of Verified Skill Assessment
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Engineered for job seekers, software developers, corporate teams, and academic candidates seeking genuine verification.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((b, idx) => {
            const Icon = b.icon;
            return (
              <div
                key={idx}
                className="bg-white p-7 rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-card transition-shadow flex flex-col"
              >
                <div className="h-11 w-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-5 shrink-0">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2.5">
                  {b.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {b.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

