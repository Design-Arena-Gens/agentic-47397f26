import { NextRequest, NextResponse } from "next/server";
import { optimizeSettlements } from "@/lib/gemini";

export async function POST(req: NextRequest) {
  try {
    const { balances } = await req.json();

    const optimized = await optimizeSettlements(balances);

    return NextResponse.json({ settlements: optimized });
  } catch (error) {
    console.error("Settlement optimization error:", error);
    return NextResponse.json(
      { error: "Failed to optimize settlements" },
      { status: 500 }
    );
  }
}
