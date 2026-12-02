import { NextResponse } from "next/server";
import { ScoringService } from "@/services/scoring.service";
import { UserAnswerInput } from "@/types/assessment";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { skillId, answers, userId, totalTimeSpentSeconds, conceptDay } = body;

    if (!skillId || !Array.isArray(answers)) {
      return NextResponse.json(
        { success: false, error: "Invalid submission payload" },
        { status: 400 }
      );
    }

    const report = ScoringService.evaluate(
      skillId,
      answers as UserAnswerInput[],
      userId,
      totalTimeSpentSeconds || 0,
      typeof conceptDay === "number" && conceptDay > 0 ? conceptDay : 1
    );

    return NextResponse.json({
      success: true,
      report,
    });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err.message || "Failed to process submission" },
      { status: 500 }
    );
  }
}
