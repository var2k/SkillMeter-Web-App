import { NextResponse } from "next/server";
import { ScoringService } from "@/services/scoring.service";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const attemptId = searchParams.get("id");

  return NextResponse.json({
    success: true,
    message: "Report query endpoint ready.",
    attemptId,
  });
}
