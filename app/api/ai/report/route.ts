import { NextRequest, NextResponse } from "next/server";
import { generateMonthlyReport } from "@/lib/gemini";

export async function POST(req: NextRequest) {
  try {
    const { expenses, settlements, userLanguage } = await req.json();

    const report = await generateMonthlyReport(
      expenses,
      settlements,
      userLanguage
    );

    return NextResponse.json({ report });
  } catch (error) {
    console.error("Report generation error:", error);
    return NextResponse.json(
      { error: "Failed to generate report" },
      { status: 500 }
    );
  }
}
