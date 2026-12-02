import { ALL_SKILLS } from "@/lib/constants/skills-data";
import { getQuestionsForDay } from "@/utils/question-selector";
import {
  PerformanceReport,
  TopicBreakdown,
  DifficultyBreakdown,
  MistakeAnalysisItem,
  LearningRecommendationItem,
  UserAnswerInput,
} from "@/types/assessment";
import { ProficiencyLevel } from "@/types/skill";

export class ScoringService {
  /**
   * Evaluates assessment submission server-side.
   * Compares user answers with the secure question bank for the given conceptDay and calculates
   * multi-dimensional scores, practical gating, mistake analysis, and recommendations.
   */
  public static evaluate(
    skillId: string,
    answers: UserAnswerInput[],
    userId?: string,
    totalTimeSpentSeconds: number = 0,
    conceptDay: number = 1
  ): PerformanceReport {
    const skill = ALL_SKILLS.find((s) => s.id === skillId) || {
      id: skillId,
      name: "Technical Assessment",
      slug: skillId,
      topics: [],
    };

    const { questions, concept } = getQuestionsForDay(skillId, conceptDay);
    const totalQuestions = questions.length || 20;

    let correctCount = 0;
    let incorrectCount = 0;
    let unansweredCount = 0;

    // Trackers for practical gate
    let practicalTotal = 0;
    let practicalCorrect = 0;

    // Trackers for topic breakdown
    const topicMap: Record<
      string,
      { total: number; correct: number }
    > = {};

    // Trackers for difficulty breakdown
    const difficultyMap: Record<
      ProficiencyLevel,
      { total: number; correct: number }
    > = {
      Beginner: { total: 0, correct: 0 },
      Intermediate: { total: 0, correct: 0 },
      Advanced: { total: 0, correct: 0 },
      Expert: { total: 0, correct: 0 },
    };

    const mistakes: MistakeAnalysisItem[] = [];

    // Map answers by questionId for fast lookup
    const answerMap = new Map<string, UserAnswerInput>();
    answers.forEach((ans) => answerMap.set(ans.questionId, ans));

    questions.forEach((q, index) => {
      // Initialize topic bucket
      if (!topicMap[q.topic]) {
        topicMap[q.topic] = { total: 0, correct: 0 };
      }
      topicMap[q.topic].total += 1;

      // Initialize difficulty bucket
      difficultyMap[q.difficulty].total += 1;

      // Check if this is a practical / debugging / scenario question
      const isPracticalKind =
        q.type === "practical" ||
        q.type === "debugging" ||
        q.type === "scenario" ||
        q.type === "code_output" ||
        q.type === "problem_solving";

      if (isPracticalKind) {
        practicalTotal += 1;
      }

      const userAns = answerMap.get(q.id);
      const isSelected = !!userAns?.selectedOptionId;

      if (!isSelected) {
        unansweredCount += 1;
        // Counted as mistake / omitted
        const correctOpt = q.options.find((o) => o.id === q.correctOptionId);
        mistakes.push({
          questionNumber: index + 1,
          questionId: q.id,
          questionPrompt: q.prompt,
          scenarioContext: q.scenarioContext,
          codeSnippet: q.codeSnippet,
          topic: q.topic,
          difficulty: q.difficulty,
          questionType: q.type,
          selectedOptionId: "none",
          selectedOptionText: "Question was skipped / unanswered",
          correctOptionId: q.correctOptionId,
          correctOptionText: correctOpt?.text || "Correct Answer",
          explanation: q.explanation,
          whySelectedIsIncorrect: "No answer was submitted for this question.",
          mistakeCategory: q.mistakeCategory,
          suggestedResource: q.suggestedResource,
        });
      } else {
        const isCorrect = userAns.selectedOptionId === q.correctOptionId;

        if (isCorrect) {
          correctCount += 1;
          topicMap[q.topic].correct += 1;
          difficultyMap[q.difficulty].correct += 1;
          if (isPracticalKind) {
            practicalCorrect += 1;
          }
        } else {
          incorrectCount += 1;
          const userSelectedOpt = q.options.find(
            (o) => o.id === userAns.selectedOptionId
          );
          const correctOpt = q.options.find(
            (o) => o.id === q.correctOptionId
          );

          mistakes.push({
            questionNumber: index + 1,
            questionId: q.id,
            questionPrompt: q.prompt,
            scenarioContext: q.scenarioContext,
            codeSnippet: q.codeSnippet,
            topic: q.topic,
            difficulty: q.difficulty,
            questionType: q.type,
            selectedOptionId: userAns.selectedOptionId,
            selectedOptionText: userSelectedOpt?.text || "Unknown Option",
            correctOptionId: q.correctOptionId,
            correctOptionText: correctOpt?.text || "Correct Option",
            explanation: q.explanation,
            whySelectedIsIncorrect:
              userSelectedOpt?.explanation ||
              `The option selected reflects a ${q.mistakeCategory.toLowerCase()} and fails to address the requirement.`,
            mistakeCategory: q.mistakeCategory,
            suggestedResource: q.suggestedResource,
          });
        }
      }
    });

    const rawScorePercentage =
      totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

    // Practical Gate: Expert requires at least 80% on practical tasks
    const practicalAccuracy =
      practicalTotal > 0
        ? Math.round((practicalCorrect / practicalTotal) * 100)
        : 100;
    const passedPracticalGate = practicalAccuracy >= 80;

    // Determine provisional skill tier based on score thresholds
    let skillLevel: ProficiencyLevel = "Beginner";
    let levelExplanation = "";
    let practicalGateNote: string | undefined;

    if (rawScorePercentage >= 85) {
      if (passedPracticalGate) {
        skillLevel = "Expert";
        levelExplanation =
          "Outstanding mastery! You surpassed the 85% benchmark and satisfied the Practical Competency Gate (>=80% accuracy on scenarios and debugging).";
      } else {
        // Capped at Advanced due to failing practical gate
        skillLevel = "Advanced";
        practicalGateNote = `Your overall score is ${rawScorePercentage}%, but your practical/debugging accuracy was ${practicalAccuracy}% (minimum required for Expert is 80%). You are classified as Advanced until practical competency requirements are met.`;
        levelExplanation = practicalGateNote;
      }
    } else if (rawScorePercentage >= 65) {
      skillLevel = "Advanced";
      levelExplanation =
        "Strong practitioner competence! You demonstrated reliable problem-solving and solid conceptual mastery across core topics.";
    } else if (rawScorePercentage >= 40) {
      skillLevel = "Intermediate";
      levelExplanation =
        "Working knowledge demonstrated. You can handle standard patterns but show difficulty with non-trivial edge cases and advanced optimization.";
    } else {
      skillLevel = "Beginner";
      levelExplanation =
        "Foundational awareness. Recommended to review core syntax, basic principles, and guided exercises before retaking.";
    }

    // Build topic breakdowns
    const topicBreakdowns: TopicBreakdown[] = Object.keys(topicMap).map(
      (topic) => {
        const item = topicMap[topic];
        const accuracy =
          item.total > 0 ? Math.round((item.correct / item.total) * 100) : 0;
        let status: "strength" | "moderate" | "weakness" = "moderate";
        if (accuracy >= 75) status = "strength";
        else if (accuracy < 50) status = "weakness";

        return {
          topic,
          totalQuestions: item.total,
          correctQuestions: item.correct,
          accuracyPercentage: accuracy,
          status,
        };
      }
    );

    // Build difficulty breakdowns
    const difficultyBreakdowns: DifficultyBreakdown[] = (
      ["Beginner", "Intermediate", "Advanced", "Expert"] as ProficiencyLevel[]
    ).map((diff) => {
      const item = difficultyMap[diff];
      const accuracy =
        item.total > 0 ? Math.round((item.correct / item.total) * 100) : 0;
      return {
        difficulty: diff,
        totalQuestions: item.total,
        correctQuestions: item.correct,
        accuracyPercentage: accuracy,
      };
    });

    // Identify strengths and weaknesses
    const strengths = topicBreakdowns
      .filter((t) => t.status === "strength")
      .map((t) => `${t.topic} (${t.accuracyPercentage}% accuracy)`);

    const weaknesses = topicBreakdowns
      .filter((t) => t.status === "weakness")
      .map((t) => `${t.topic} (${t.accuracyPercentage}% accuracy)`);

    const knowledgeGaps = mistakes.slice(0, 5).map((m) => {
      return `${m.topic}: ${m.mistakeCategory} on Q#${m.questionNumber}`;
    });

    // Generate personalized learning recommendations
    const recommendations: LearningRecommendationItem[] =
      this.generateRecommendations(skillId, topicBreakdowns, mistakes);

    const attemptId = `att-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;

    return {
      attemptId,
      userId,
      skillId,
      skillName: skill.name,
      skillSlug: skill.slug,
      startedAt: new Date(Date.now() - totalTimeSpentSeconds * 1000).toISOString(),
      completedAt: new Date().toISOString(),
      totalTimeSpentSeconds,
      totalQuestions,
      correctCount,
      incorrectCount,
      unansweredCount,
      rawScorePercentage,
      skillLevel,
      levelExplanation,
      passedPracticalGate,
      practicalGateNote,
      topicBreakdowns,
      difficultyBreakdowns,
      strengths: strengths.length ? strengths : ["Foundational concepts in progress"],
      weaknesses: weaknesses.length ? weaknesses : ["No critical weaknesses detected"],
      knowledgeGaps,
      mistakes,
      recommendations,
      conceptDay: concept.day,
      conceptTitle: concept.title,
    };
  }

  /**
   * Generates tailored learning roadmap items based on low-scoring topics and mistakes.
   */
  private static generateRecommendations(
    skillId: string,
    topics: TopicBreakdown[],
    mistakes: MistakeAnalysisItem[]
  ): LearningRecommendationItem[] {
    const weakOrModerate = topics.filter((t) => t.accuracyPercentage < 75);
    const targetTopics = weakOrModerate.length > 0 ? weakOrModerate : topics.slice(0, 2);

    return targetTopics.map((tb, idx) => {
      const relatedMistakes = mistakes.filter((m) => m.topic === tb.topic);
      const resources = relatedMistakes
        .map((m) => m.suggestedResource)
        .filter(Boolean) as { title: string; url: string; type: string }[];

      return {
        id: `rec-${idx + 1}`,
        topic: tb.topic,
        title: `Mastery Sprint: ${tb.topic}`,
        learningObjectives: [
          `Review core rules and common pitfalls in ${tb.topic}.`,
          `Practice 5-10 targeted exercises to elevate accuracy from ${tb.accuracyPercentage}% to 85%+.`,
          `Complete debugging challenges covering subtle edge cases.`,
        ],
        estimatedStudyTime: tb.accuracyPercentage < 50 ? "3.5 Hours" : "2 Hours",
        practiceTasks: [
          `Reproduce and fix the missed questions from your diagnostic report.`,
          `Implement a mini hands-on sample using real-world data patterns.`,
          `Retake the ${tb.topic} focused assessment.`,
        ],
        recommendedResources:
          resources.length > 0
            ? resources.slice(0, 2)
            : [
                {
                  title: `${tb.topic} Official Documentation & Best Practices`,
                  url: "https://developer.mozilla.org",
                  type: "documentation",
                },
              ],
        isCompleted: false,
      };
    });
  }
}
