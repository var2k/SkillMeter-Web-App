import React from "react";
import Link from "next/link";
import {
  FileSpreadsheet,
  Code2,
  Database,
  Globe,
  MessageSquare,
  BrainCircuit,
  Cpu,
  ArrowRight,
} from "lucide-react";
import { SKILL_CATEGORIES, ALL_SKILLS } from "@/lib/constants/skills-data";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const iconMap: Record<string, React.ElementType> = {
  FileSpreadsheet,
  Code2,
  Database,
  Globe,
  MessageSquare,
  BrainCircuit,
  Cpu,
};

export function SkillCategoriesSection() {
  return (
    <section className="py-16 sm:py-20 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-2">
              Comprehensive Coverage
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Standardized Skill Domains
            </h2>
            <p className="mt-3 text-base text-slate-600 max-w-2xl">
              Curated assessment banks spanning practical software engineering, cloud infrastructures, business spreadsheets, and cognitive aptitude.
            </p>
          </div>
          <div className="mt-4 md:mt-0">
            <Link
              href="/skills"
              className="inline-flex items-center text-sm font-semibold text-blue-600 hover:text-blue-700 group"
            >
              Browse all {ALL_SKILLS.length} skills
              <ArrowRight className="ml-1.5 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {SKILL_CATEGORIES.map((category) => {
            const IconComponent = iconMap[category.iconName] || Code2;
            const categorySkills = ALL_SKILLS.filter((s) => s.categoryId === category.id);

            return (
              <Link
                key={category.id}
                href={`/skills?category=${category.slug}`}
                className="group focus:outline-none"
              >
                <Card className="h-full border border-slate-200/80 hover:border-blue-400 hover:shadow-card transition-all duration-200 flex flex-col justify-between">
                  <CardHeader className="p-5 pb-3">
                    <div className="flex items-center justify-between mb-3">
                      <div className="h-10 w-10 rounded-xl bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white flex items-center justify-center transition-colors">
                        <IconComponent className="h-5 w-5" />
                      </div>
                      <Badge variant="secondary" className="font-mono text-[11px]">
                        {categorySkills.length} Skills
                      </Badge>
                    </div>
                    <CardTitle className="text-lg group-hover:text-blue-600 transition-colors">
                      {category.name}
                    </CardTitle>
                    <CardDescription className="text-xs line-clamp-2 mt-1">
                      {category.description}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="p-5 pt-0">
                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-100">
                      {categorySkills.slice(0, 4).map((skill) => (
                        <span
                          key={skill.id}
                          className="inline-block text-[11px] px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-medium group-hover:bg-blue-50 group-hover:text-blue-700 transition-colors"
                        >
                          {skill.name}
                        </span>
                      ))}
                      {categorySkills.length > 4 && (
                        <span className="inline-block text-[11px] px-1.5 py-0.5 rounded bg-slate-50 text-slate-500 font-medium">
                          +{categorySkills.length - 4} more
                        </span>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

