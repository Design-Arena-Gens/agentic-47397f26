import { NextRequest, NextResponse } from "next/server";
import { generateSpendingInsights } from "@/lib/gemini";

export async function POST(req: NextRequest) {
  try {
    const { expenses, userLanguage } = await req.json();

    const insights = await generateSpendingInsights(expenses, userLanguage);

    return NextResponse.json({ insights });
  } catch (error) {
    console.error("Insights error:", error);
    return NextResponse.json(
      { error: "Failed to generate insights" },
      { status: 500 }
    );
  }
}
