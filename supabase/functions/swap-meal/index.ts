import { corsHeaders, errorResponse, extractJson, generateText, jsonResponse, requireUser } from "../_shared/gemini.ts";

interface SwapRequest {
  country: string;
  language: string;
  mealTime: string;
  currentMealName: string;
  calorieTarget: number;
  dietType: string;
  allergies: string[];
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  const denied = await requireUser(req);
  if (denied) return denied;

  try {
    let { country, language, mealTime, currentMealName, calorieTarget, dietType, allergies } =
      (await req.json()) as SwapRequest;
    country = "Nigeria";
    language = "English";

    console.log(`Generating alternative ${mealTime} for ${country}, excluding: ${currentMealName}`);

    const systemPrompt = `You are a culinary expert specializing in traditional cuisine from ${country}. 
You must respond ONLY in ${language} language. All meal names, ingredients, and instructions must be in ${language}.
Generate a Nigerian meal.`;

    const userPrompt = `Generate ONE alternative ${mealTime} meal that people eat in ${country}.

IMPORTANT: The meal MUST be DIFFERENT from "${currentMealName}". Generate a completely different dish.

Requirements:
- Approximate calories: ${calorieTarget} calories
- Diet type: ${dietType}
- Allergies to avoid: ${allergies.length > 0 ? allergies.join(', ') : 'None'}
- A Nigerian dish only

Provide the meal with:
1. name (in ${language})
2. calories (number)
3. mealTime: "${mealTime}"
4. prepTime (in minutes)
5. ingredients (array of strings in ${language})
6. instructions (array of detailed step-by-step strings in ${language}, written for beginners)
7. macros: { protein: number, carbs: number, fat: number, fiber: number }
8. tags (array of relevant tags)

Return ONLY a single JSON object (not an array):
{
  "name": "...",
  "calories": ...,
  "mealTime": "${mealTime}",
  "prepTime": ...,
  "ingredients": [...],
  "instructions": [...],
  "macros": { "protein": ..., "carbs": ..., "fat": ..., "fiber": ... },
  "tags": [...]
}`;

    const content = await generateText({
      system: systemPrompt,
      prompt: userPrompt,
      temperature: 0.9, // more variety for swaps
      json: true,
    });

    const meal = JSON.parse(extractJson(content, "object"));

    return jsonResponse({ success: true, meal: { ...meal, id: crypto.randomUUID() } });
  } catch (error) {
    console.error("Error swapping meal:", error);
    return errorResponse(error, "Failed to swap meal");
  }
});
