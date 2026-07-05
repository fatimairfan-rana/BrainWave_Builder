import { GoogleGenAI } from "@google/genai";

// gemini-2.5-flash is the current supported model (gemini-1.5-flash returns 404)
export const MODEL = "gemini-2.5-flash";

const API_KEY = process.env.NEXT_PUBLIC_GEMINI_API_KEY;

const ai = API_KEY ? new GoogleGenAI({ apiKey: API_KEY }) : null;

export async function generateContent(prompt) {
  if (!API_KEY || !ai) {
    throw new Error("Gemini API key (NEXT_PUBLIC_GEMINI_API_KEY) is not configured. Add it to .env.local and restart the dev server.");
  }

  try {
    const response = await ai.models.generateContent({
      model: MODEL,
      contents: prompt,
      config: {
        temperature: 0.7,
        maxOutputTokens: 8192,
      },
    });

    const text = response?.text;
    if (!text) {
      console.error("Gemini API returned no text:", response);
      throw new Error("AI returned no content. Check server logs for details.");
    }

    return text;
  } catch (err) {
    console.error("Error calling Gemini API:", err);
    const msg = err?.message || String(err);
    if (msg.includes("API key")) throw new Error(msg);
    if (msg.includes("429") || msg.includes("quota") || msg.includes("RESOURCE_EXHAUSTED")) {
      throw new Error("Gemini API quota exceeded. Wait a minute and try again, or enable billing at https://ai.google.dev/gemini-api/docs/rate-limits");
    }
    throw new Error(`Gemini error: ${msg.slice(0, 200)}`);
  }
}
// ---------------- COURSE LAYOUT ----------------
export async function generateCourseLayout() {
  const prompt = `
Generate a course tutorial in JSON format:
Category: programming
Topic: python
Level: basic
Duration: 1 hour
Chapters: 5
Each chapter must include:
- chapter_name
- description
- duration
`;

  return await generateContent(prompt);
}

// ---------------- COURSE CHAPTERS ----------------
export async function generateCourseChapters() {
  const prompt = `
Explain in detail:
Topic: Python Basics
Chapter: Introduction to Python

Return JSON array with:
- title
- explanation
- code_examples
`;

  return await generateContent(prompt);
}