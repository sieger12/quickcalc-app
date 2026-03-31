"use server";
import OpenAI from "openai";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function getAIComment(calcType: string, result: Record<string, string | number>): Promise<string> {
  const prompt = `You are a helpful expert. Given this ${calcType} result, write 2–3 short, practical, encouraging sentences of interpretation. Be specific, clear, and friendly. No markdown, no headers, plain text only.\n\nResult: ${JSON.stringify(result)}`;

  const res = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
    max_tokens: 150,
    temperature: 0.7,
  });

  return res.choices[0]?.message?.content?.trim() ?? "Could not generate interpretation.";
}
