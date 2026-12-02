import { ProficiencyLevel } from "./skill";

export type QuestionType =
  | "mcq"
  | "scenario"
  | "code_output"
  | "debugging"
  | "practical"
  | "problem_solving";

export type MistakeCategory =
  | "Conceptual mistakes"
  | "Logical mistakes"
  | "Syntax mistakes"
  | "Application mistakes"
  | "Calculation mistakes";

export interface QuestionOption {
  id: string;
  text: string;
  explanation?: string; // Why this option is correct or incorrect
}

export interface Question {
  id: string;
  skillId: string;
  topic: string;
  difficulty: ProficiencyLevel;
  type: QuestionType;
  prompt: string;
  codeSnippet?: string;
  scenarioContext?: string;
  options: QuestionOption[];
  correctOptionId: string;
  explanation: string;
  mistakeCategory: MistakeCategory;
  suggestedResource?: {
    title: string;
    url: string;
    type: "documentation" | "tutorial" | "article" | "practice";
  };
}

// Client-safe version of Question that strips correctOptionId and explanations
export interface ClientQuestion {
  id: string;
  skillId: string;
  topic: string;
  difficulty: ProficiencyLevel;
  type: QuestionType;
  prompt: string;
  codeSnippet?: string;
  scenarioContext?: string;
  options: { id: string; text: string }[];
}

