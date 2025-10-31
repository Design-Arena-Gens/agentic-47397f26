import { NextRequest, NextResponse } from "next/server";
import { chatbotResponse } from "@/lib/gemini";

export async function POST(req: NextRequest) {
  try {
    const { message, context } = await req.json();

    const response = await chatbotResponse(message, context);

    return NextResponse.json({ response });
  } catch (error) {
    console.error("Chat error:", error);
    return NextResponse.json(
      { error: "Failed to generate response" },
      { status: 500 }
    );
  }
}
