import { NextResponse } from "next/server";
import { ALL_SKILLS, SKILL_CATEGORIES } from "@/lib/constants/skills-data";
import { AssessmentService } from "@/services/assessment.service";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const skillId = searchParams.get("skillId");
  const dayParam = Number(searchParams.get("day") || "1");
  const conceptDay = Number.isFinite(dayParam) && dayParam > 0 ? dayParam : 1;

  if (skillId) {
    const questions = AssessmentService.getClientQuestions(skillId, conceptDay);
    const concept = AssessmentService.getDayConcept(skillId, conceptDay);
    return NextResponse.json({
      success: true,
      skillId,
      conceptDay,
      concept,
      questions,
    });
  }

  return NextResponse.json({
    success: true,
    totalSkills: ALL_SKILLS.length,
    skills: ALL_SKILLS,
    categories: SKILL_CATEGORIES,
  });
}
