import { NextResponse } from "next/server";
import { analyzeIntake, type IntakeAnalysisInput } from "../../../../lib/polar/analyze-intake";

export async function POST(request: Request) {
  let payload: IntakeAnalysisInput & { adultConfirmed?: unknown };

  try {
    payload = (await request.json()) as typeof payload;
  } catch {
    return NextResponse.json({ error: "Invalid intake payload." }, { status: 400 });
  }

  if (payload?.adultConfirmed !== "yes") {
    return NextResponse.json({ error: "Confirm you are 18 or older to send an intake." }, { status: 400 });
  }

  if (!payload.thing?.trim() || !payload.problem?.trim() || !payload.desiredOutcome?.trim()) {
    return NextResponse.json(
      { error: "Thing, problem, and desired outcome are required for POLAR analysis." },
      { status: 400 },
    );
  }

  return NextResponse.json({ analysis: analyzeIntake(payload) });
}
