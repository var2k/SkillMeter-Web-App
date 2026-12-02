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
  Clock,
  HelpCircle,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { Skill } from "@/types/skill";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const iconMap: Record<string, React.ElementType> = {
  FileSpreadsheet,
  Table: FileSpreadsheet,
  Layers: FileSpreadsheet,
  Sheet: FileSpreadsheet,
  Code2,
  FileCode: Code2,
  Coffee: Code2,
  Code: Code2,
  Binary: Code2,
  Terminal: Code2,
  Zap: Code2,
  Database,
  HardDrive: Database,
  DatabaseZap: Database,
  Globe,
  Layout: Globe,
  Palette: Globe,
  Atom: Globe,
  Server: Globe,
  MessageSquare,
  Languages: MessageSquare,
  CheckSquare: MessageSquare,
  BookOpen: MessageSquare,
  Presentation: MessageSquare,
  UserCheck: MessageSquare,
  BrainCircuit,
  Calculator: BrainCircuit,
  Search: BrainCircuit,
  Lightbulb: BrainCircuit,
  Cpu,
  Bot: Cpu,
  Network: Cpu,
  Sparkles: Cpu,
  Wand2: Cpu,
  ShieldCheck: Cpu,
  Cloud: Cpu,
};

interface SkillCardProps {
  skill: Skill;
}

export function SkillCard({ skill }: SkillCardProps) {
  const IconComponent = iconMap[skill.iconName] || Code2;

  return (
    <Card className="flex flex-col justify-between border-slate-200/90 hover:border-blue-400 hover:shadow-card transition-all duration-200 bg-white">
      <CardHeader className="p-6 pb-3">
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="h-10 w-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
            <IconComponent className="h-5 w-5" />
          </div>
          <div className="flex items-center gap-1.5 flex-wrap justify-end">
            {skill.popular && (
              <Badge variant="warning" className="text-[10px] gap-1">
                <Sparkles className="h-2.5 w-2.5" /> Popular
              </Badge>
            )}
            <Badge variant="secondary" className="text-[10px] font-medium">
              {skill.categoryName}
            </Badge>
          </div>
        </div>

        <CardTitle className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
          {skill.name}
        </CardTitle>

        <CardDescription className="text-xs text-slate-600 mt-2 line-clamp-2 leading-relaxed">
          {skill.description}
        </CardDescription>
      </CardHeader>

      <CardContent className="p-6 pt-0">
        <div className="flex items-center gap-4 text-xs text-slate-500 py-3 my-2 border-y border-slate-100">
          <span className="flex items-center gap-1 font-medium">
            <HelpCircle className="h-3.5 w-3.5 text-blue-500" />
            {skill.totalQuestions} Questions
          </span>
          <span className="flex items-center gap-1 font-medium">
            <Clock className="h-3.5 w-3.5 text-amber-500" />
            {skill.durationMinutes} Mins
          </span>
          <span className="text-slate-300">|</span>
          <span className="text-[11px] font-semibold text-emerald-600">
            Pass: {skill.passingScore}%
          </span>
        </div>

        <div>
          <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block mb-1.5">
            Key Evaluation Topics
          </span>
          <div className="flex flex-wrap gap-1">
            {skill.topics.slice(0, 3).map((topic, i) => (
              <span
                key={i}
                className="text-[11px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-medium"
              >
                {topic}
              </span>
            ))}
            {skill.topics.length > 3 && (
              <span className="text-[11px] text-slate-400 self-center">
                +{skill.topics.length - 3} more
              </span>
            )}
          </div>
        </div>
      </CardContent>

      <CardFooter className="p-6 pt-2 flex items-center gap-2">
        <Link href={`/assessment/${skill.id}`} className="flex-1">
          <Button className="w-full gap-2 shadow-xs justify-center text-xs">
            Start Assessment
            <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </Link>
        <Link href={`/roadmap/${skill.id}`}>
          <Button variant="outline" size="sm" className="text-xs px-2.5" title="View Learning Roadmap">
            Roadmap
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}

