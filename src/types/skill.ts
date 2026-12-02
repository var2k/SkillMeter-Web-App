export type ProficiencyLevel = "Beginner" | "Intermediate" | "Advanced" | "Expert";

export interface SkillCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  iconName: string;
  displayOrder: number;
}

export interface Skill {
  id: string;
  name: string;
  slug: string;
  categoryId: string;
  categoryName?: string;
  description: string;
  iconName: string;
  popular?: boolean;
  totalQuestions: number;
  durationMinutes: number;
  topics: string[];
  passingScore: number;
}

export interface SkillLevelDefinition {
  level: ProficiencyLevel;
  minScore: number;
  maxScore: number;
  title: string;
  description: string;
  practicalRequirementNote: string;
}

