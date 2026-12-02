import { ClientQuestion, Question } from "@/types/question";
import { PerformanceReport, UserAnswerInput } from "@/types/assessment";
import { DayConceptMetadata } from "@/types/streak";
import { getQuestionsForDay } from "@/utils/question-selector";
import { ScoringService } from "./scoring.service";
import { StreakService } from "./streak.service";

export class AssessmentService {
  /**
   * Retrieves client-safe questions for a skill test and specific user concept day.
   * Crucial Security Rule: Strips correctOptionId, explanation, and why_incorrect
   * so candidates cannot inspect answers in devtools before submitting.
   */
  public static getClientQuestions(
    skillId: string,
    conceptDay: number = 1
  ): ClientQuestion[] {
    const { questions }: { questions: Question[] } = getQuestionsForDay(
      skillId,
      conceptDay
    );

    return questions.map((q) => ({
      id: q.id,
      skillId: q.skillId,
      topic: q.topic,
      difficulty: q.difficulty,
      type: q.type,
      prompt: q.prompt,
      codeSnippet: q.codeSnippet,
      scenarioContext: q.scenarioContext,
      options: q.options.map((opt) => ({
        id: opt.id,
        text: opt.text,
      })),
    }));
  }

  /**
   * Returns the daily concept metadata for a skill and day number.
   */
  public static getDayConcept(
    skillId: string,
    conceptDay: number = 1
  ): DayConceptMetadata {
    return getQuestionsForDay(skillId, conceptDay).concept;
  }

  /**
   * Submits answers, generates performance evaluation for the user's active concept day,
   * and updates the user's Streak Policy state.
   */
  public static submitAssessment(
    skillId: string,
    answers: UserAnswerInput[],
    userId?: string,
    totalTimeSeconds: number = 0,
    explicitConceptDay?: number
  ): PerformanceReport {
    const uid = userId || "guest";
    const activeDay =
      explicitConceptDay ?? StreakService.getUserStreak(uid).activeConceptDay;

    const report = ScoringService.evaluate(
      skillId,
      answers,
      uid,
      totalTimeSeconds,
      activeDay
    );

    // Record test completion under Streak Policy
    const updatedStreak = StreakService.recordTestCompletion(uid, {
      conceptDay: report.conceptDay || activeDay,
      skillId: report.skillId,
      skillName: report.skillName,
      conceptTitle: report.conceptTitle || "Daily Assessment",
      scorePercentage: report.rawScorePercentage,
      attemptId: report.attemptId,
    });

    report.streakAfterCompletion = updatedStreak.currentStreak;

    // Save report in local storage for instant retrieval in client demos & history
    if (typeof window !== "undefined") {
      try {
        const storedReports = JSON.parse(
          localStorage.getItem("skillmeter_reports") || "[]"
        );
        storedReports.unshift(report);
        localStorage.setItem(
          "skillmeter_reports",
          JSON.stringify(storedReports.slice(0, 100))
        );
        localStorage.setItem(
          `skillmeter_report_${report.attemptId}`,
          JSON.stringify(report)
        );
      } catch (e) {
        console.error("Local report storage error:", e);
      }
    }

    return report;
  }

  /**
   * Retrieves an assessment report by attempt ID from localStorage
   */
  public static getReport(attemptId: string): PerformanceReport | null {
    if (typeof window === "undefined") return null;

    try {
      const single = localStorage.getItem(`skillmeter_report_${attemptId}`);
      if (single) return JSON.parse(single);

      const all = JSON.parse(
        localStorage.getItem("skillmeter_reports") || "[]"
      );
      return all.find((r: PerformanceReport) => r.attemptId === attemptId) || null;
    } catch {
      return null;
    }
  }

  /**
   * Retrieves all historical reports, filtered by userId when provided
   */
  public static getAllReports(userId?: string): PerformanceReport[] {
    if (typeof window === "undefined") return [];

    try {
      const all: PerformanceReport[] = JSON.parse(
        localStorage.getItem("skillmeter_reports") || "[]"
      );
      if (!userId) return all;
      return all.filter((r) => r.userId === userId);
    } catch {
      return [];
    }
  }
}
