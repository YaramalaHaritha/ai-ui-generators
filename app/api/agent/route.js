import { plannerPrompt, generatorPrompt } from "@/lib/prompts";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { message, previousPlan } = await req.json();

    // 🧠 Build Planner Input (Supports Incremental Updates)
    const plannerInput = previousPlan
      ? `
Existing UI Plan:
${JSON.stringify(previousPlan, null, 2)}

Modify the above UI according to this request:
"${message}"

IMPORTANT RULES:
- Do NOT remove existing components unless explicitly asked.
- Keep all existing components.
- Only update necessary parts.
- Return FULL updated JSON plan.
`
      : message;

    // ===============================
    // STEP 1: Planner Agent
    // ===============================
    const plannerRes = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "openai/gpt-4o-mini",
          messages: [
            {
              role: "user",
              content: plannerPrompt(plannerInput),
            },
          ],
        }),
      }
    );

    const plannerData = await plannerRes.json();
    const rawPlan = plannerData.choices?.[0]?.message?.content;

    let plan;

    try {
      plan = JSON.parse(rawPlan);
    } catch (err) {
      console.error("Planner JSON parse error:", err);
      return NextResponse.json({
        error: "Planner returned invalid JSON",
        raw: rawPlan,
      });
    }

    // ===============================
    // STEP 2: Generator Agent
    // ===============================
    const generatorRes = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "openai/gpt-4o-mini",
          messages: [
            {
              role: "user",
              content: generatorPrompt(JSON.stringify(plan, null, 2)),
            },
          ],
        }),
      }
    );

    const generatorData = await generatorRes.json();
    const code = generatorData.choices?.[0]?.message?.content;

    // ===============================
    // Explanation Logic
    // ===============================
    const explanation = previousPlan
      ? "Modified existing UI based on new instruction."
      : "Created new UI from scratch.";

    // ===============================
    // Final Response
    // ===============================
    return NextResponse.json({
      plan,
      code,
      explanation,
    });

  } catch (error) {
    console.error("Server Error:", error);
    return NextResponse.json({
      error: "Something went wrong",
    });
  }
}
