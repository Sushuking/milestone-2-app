import { NextResponse } from "next/server";

function buildPlan(taskTitle: string) {
  const topic = taskTitle.trim() || "this task";
  return [
    `• List key concepts and formulas for ${topic}`,
    "• Solve 5–10 practice problems with a 25-minute timer",
    "• Review wrong answers and write a short summary",
  ].join("\n");
}

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const taskTitle = typeof body?.taskTitle === "string" ? body.taskTitle : "task";
    const apiKey = process.env.GEMINI_API_KEY?.trim();

    if (!apiKey || apiKey.startsWith("AQ.")) {
      return NextResponse.json({ plan: buildPlan(taskTitle) });
    }

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: `Break down this task into 3 short, actionable bullet points (max 10 words each): "${taskTitle}"`,
                },
              ],
            },
          ],
        }),
      }
    );

    const data = await response.json().catch(() => null);
    const aiText = data?.candidates?.[0]?.content?.parts?.[0]?.text;

    return NextResponse.json({
      plan: response.ok && aiText ? aiText : buildPlan(taskTitle),
    });
  } catch {
    return NextResponse.json({ plan: buildPlan("task") });
  }
}