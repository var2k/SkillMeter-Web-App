import React from "react";
import Link from "next/link";
import {
  FileSpreadsheet,
  FileCode,
  Database,
  BarChart3,
  Atom,
  Sparkles,
  ArrowRight,
  Clock,
  HelpCircle,
} from "lucide-react";
import { ALL_SKILLS } from "@/lib/constants/skills-data";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const iconMap: Record<string, React.ElementType> = {
  Table: FileSpreadsheet,
  FileCode: FileCode,
  Database: Database,
  BarChart3: BarChart3,
  Atom: Atom,
  Sparkles: Sparkles,
};

export function PopularSkillsSection() {
  const popularSkills = ALL_SKILLS.filter((s) => s.popular).slice(0, 6);

  return (
    <section className="py-16 sm:py-20 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-purple-600 mb-2">
              Most Requested Evaluations
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Popular Skill Assessments
            </h2>
            <p className="mt-3 text-base text-slate-600 max-w-2xl">
              Get an instant baseline of your technical readiness with our most active, comprehensive 20-question skill exams.
            </p>
          </div>
          <div className="mt-4 md:mt-0">
            <Link href="/skills">
              <Button variant="outline" size="sm" className="gap-1.5">
                View All Assessments
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {popularSkills.map((skill) => {
            const Icon = iconMap[skill.iconName] || FileCode;

            return (
              <Card
                key={skill.id}
                className="flex flex-col justify-between border-slate-200/80 hover:border-slate-300 hover:shadow-card transition-all"
              >
                <CardHeader className="p-6 pb-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="h-10 w-10 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center">
                      <Icon className="h-5 w-5" />
                    </div>
                    <Badge variant="purple" className="text-[11px]">
                      {skill.categoryName}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl text-slate-900">{skill.name}</CardTitle>
                  <CardDescription className="text-xs leading-relaxed mt-2 text-slate-600">
                    {skill.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="px-6 py-2">
                  <div className="flex items-center gap-4 text-xs text-slate-500 py-3 border-y border-slate-100">
                    <span className="flex items-center gap-1.5 font-medium">
                      <HelpCircle className="h-3.5 w-3.5 text-blue-500" />
                      {skill.totalQuestions} Questions
                    </span>
                    <span className="flex items-center gap-1.5 font-medium">
                      <Clock className="h-3.5 w-3.5 text-amber-500" />
                      ~{skill.durationMinutes} Minutes
                    </span>
                  </div>

                  <div className="mt-3">
                    <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
                      Key Topics Tested:
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {skill.topics.slice(0, 3).map((topic, i) => (
                        <span
                          key={i}
                          className="text-[10px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-medium"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>
                </CardContent>

                <CardFooter className="p-6 pt-4">
                  <Link href={`/assessment/${skill.id}`} className="w-full">
                    <Button className="w-full gap-2 shadow-sm justify-center">
                      Start Assessment
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

