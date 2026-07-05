import { NextResponse } from "next/server";
import { generateContent } from "@/configs/AiModel";

function extractJson(text) {
  if (!text || typeof text !== "string") return null;
  let cleaned = text.trim();
  const jsonMatch = cleaned.match(/```(?:json)?\s*([\s\S]*?)```/);
  if (jsonMatch) cleaned = jsonMatch[1].trim();
  try {
    return JSON.parse(cleaned);
  } catch {
    return null;
  }
}

export async function POST(req) {
  try {
    const { prompt } = await req.json();

    if (!prompt || typeof prompt !== "string") {
      return NextResponse.json(
        { message: "Prompt is required" },
        { status: 400 }
      );
    }

    const aiText = await generateContent(prompt);

    let layout = extractJson(aiText);
    if (!layout) {
      try {
        layout = JSON.parse(aiText);
      } catch {
        console.error("AI did not return valid JSON:", aiText?.slice(0, 500));
        return NextResponse.json(
          { message: "AI did not return valid JSON" },
          { status: 500 }
        );
      }
    }

    return NextResponse.json({ layout }, { status: 200 });
  } catch (error) {
    let msg = error?.message || "Failed to generate course";
    if (msg.length > 300) msg = msg.slice(0, 300) + "...";
    console.error("generate-course error", error);
    return NextResponse.json(
      { message: msg },
      { status: 500 }
    );
  }
}