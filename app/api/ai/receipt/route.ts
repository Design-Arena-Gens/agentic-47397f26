import { NextRequest, NextResponse } from "next/server";
import { extractReceiptData } from "@/lib/gemini";

export async function POST(req: NextRequest) {
  try {
    const { imageBase64 } = await req.json();

    const data = await extractReceiptData(imageBase64);

    return NextResponse.json({ data });
  } catch (error) {
    console.error("Receipt extraction error:", error);
    return NextResponse.json(
      { error: "Failed to extract receipt data" },
      { status: 500 }
    );
  }
}
