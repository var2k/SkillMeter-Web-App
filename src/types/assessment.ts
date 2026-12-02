import { ProficiencyLevel } from "./skill";
import { MistakeCategory, QuestionType } from "./question";

export interface UserAnswerInput {
  questionId: string;
  selectedOptionId: string;
  timeSpentSeconds: number;
}

export interface MistakeAnalysisItem {
  questionNumber: number;
  questionId: string;
  questionPrompt: string;
  scenarioContext?: string;
  codeSnippet?: string;
  topic: string;
  difficulty: ProficiencyLevel;
  questionType: QuestionType;
  selectedOptionId: string;
  selectedOptionText: string;
  correctOptionId: string;
  correctOptionText: string;
  explanation: string;
  whySelectedIsIncorrect: string;
  mistakeCategory: MistakeCategory;
  suggestedResource?: {
    title: string;
    url: string;
    type: "documentation" | "tutorial" | "article" | "practice";
  };
}

export interface TopicBreakdown {
  topic: string;
  totalQuestions: number;
  correctQuestions: number;
  accuracyPercentage: number;
  status: "strength" | "moderate" | "weakness";
}

export interface DifficultyBreakdown {
  difficulty: ProficiencyLevel;
  totalQuestions: number;
  correctQuestions: number;
  accuracyPercentage: number;
}

export interface LearningRecommendationItem {
  id: string;
  topic: string;
  title: string;
  learningObjectives: string[];
  estimatedStudyTime: string;
  practiceTasks: string[];
  recommendedResources: {
    title: string;
    url: string;
    type: string;
  }[];
  isCompleted?: boolean;
}

export interface PerformanceReport {
  attemptId: string;
  userId?: string;
  skillId: string;
  skillName: string;
  skillSlug: string;
  startedAt: string;
  completedAt: string;
  totalTimeSpentSeconds: number;
  totalQuestions: number;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  rawScorePercentage: number;
  skillLevel: ProficiencyLevel;
  levelExplanation: string;
  passedPracticalGate: boolean;
  practicalGateNote?: string;
  topicBreakdowns: TopicBreakdown[];
  difficultyBreakdowns: DifficultyBreakdown[];
  strengths: string[];
  weaknesses: string[];
  knowledgeGaps: string[];
  mistakes: MistakeAnalysisItem[];
  recommendations: LearningRecommendationItem[];
  conceptDay?: number;
  conceptTitle?: string;
  streakAfterCompletion?: number;
}

