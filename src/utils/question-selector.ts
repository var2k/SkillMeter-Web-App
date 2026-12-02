import { QUESTION_BANK } from "@/lib/constants/question-bank";
import {
  DAY_2_QUESTION_BANK,
  getDayConceptMetadata,
} from "@/lib/constants/day-concept-questions";
import { ALL_SKILLS } from "@/lib/constants/skills-data";
import { Question } from "@/types/question";
import { DayConceptMetadata } from "@/types/streak";

/**
 * Resolves which core question bank maps to a given skillId.
 */
export function resolveBankId(skillId: string): string {
  if (QUESTION_BANK[skillId]) {
    return skillId;
  }

  const skill = ALL_SKILLS.find((s) => s.id === skillId);
  if (skill) {
    if (skill.categoryId === "cat-databases") return "skill-sql";
    if (skill.categoryId === "cat-office-data") return "skill-excel";
    if (
      skill.categoryId === "cat-programming" ||
      skill.categoryId === "cat-web-dev" ||
      skill.categoryId === "cat-emerging-tech"
    ) {
      return "skill-python";
    }
  }

  return "skill-excel";
}

/**
 * Selects the exact 20-question set for a given skill and user concept day.
 * - Day 1 (cycleDay 1): Primary Day 1 question set (e.g. ex-1..20)
 * - Day 2 (cycleDay 2): Completely distinct Day 2 question set (e.g. ex-d2-1..20)
 * - Day 3 (cycleDay 3): Interleaved synthesis set across Day 1 & Day 2
 */
export function getQuestionsForDay(
  skillId: string,
  conceptDay: number = 1
): {
  questions: Question[];
  concept: DayConceptMetadata;
} {
  const bankId = resolveBankId(skillId);
  const day1Set = QUESTION_BANK[bankId] || QUESTION_BANK["skill-excel"];
  const day2Set = DAY_2_QUESTION_BANK[bankId] || DAY_2_QUESTION_BANK["skill-excel"];

  const safeDay = Math.max(1, conceptDay);
  const cycleDay = ((safeDay - 1) % 3) + 1;

  let selectedQuestions: Question[];
  if (cycleDay === 1) {
    selectedQuestions = day1Set;
  } else if (cycleDay === 2) {
    selectedQuestions = day2Set;
  } else {
    // Day 3+: Interleaved synthesis taking odd-indexed Day 2 and even-indexed Day 1
    const mixed: Question[] = [];
    const maxLen = Math.max(day1Set.length, day2Set.length);
    for (let i = 0; i < maxLen && mixed.length < 20; i++) {
      if (i % 2 === 0 && day2Set[i]) mixed.push(day2Set[i]);
      else if (day1Set[i]) mixed.push(day1Set[i]);
    }
    selectedQuestions = mixed;
  }

  return {
    questions: selectedQuestions,
    concept: getDayConceptMetadata(skillId, safeDay),
  };
}
