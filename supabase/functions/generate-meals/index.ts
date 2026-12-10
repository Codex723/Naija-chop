import { corsHeaders, errorResponse, extractJson, generateText, jsonResponse, requireUser } from "../_shared/gemini.ts";

interface MealRequest {
  country: string;
  language: string;
  calorieGoal: number;
  dietType: string;
  mealsPerDay: number;
  allergies: string[];
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  const denied = await requireUser(req);
  if (denied) return denied;

  try {
    let { country, language, calorieGoal, dietType, mealsPerDay, allergies } = (await req.json()) as MealRequest;
    country = "Nigeria";
    language = "English";

    console.log(`Generating meals for country: ${country}, language: ${language}`);

    const systemPrompt = `You are a culinary expert specializing in traditional and modern cuisine from ${country}. 
You must respond ONLY in ${language} language. All meal names, ingredients, and instructions must be in ${language}.
Generate meals commonly eaten in ${country}. Use only Nigerian dishes.

IMPORTANT: Your entire response must be in ${language}, including meal names, ingredient names, and cooking instructions.`;

    const userPrompt = `Generate a weekly meal plan of Nigerian dishes only.

Requirements:
- Daily calorie target: approximately ${calorieGoal} calories
- Diet type: ${dietType}
- Meals per day: ${mealsPerDay} (include breakfast, lunch, dinner${mealsPerDay >= 4 ? ', and snacks' : ''})
- Allergies to avoid: ${allergies.length > 0 ? allergies.join(', ') : 'None'}
- Generate 7 days of unique meals (no repetition)

For each meal, provide:
1. name (in ${language})
2. calories (number)
3. mealTime (breakfast/lunch/dinner/snack)
4. prepTime (in minutes)
5. ingredients (array of strings in ${language})
6. instructions (at most 6 short beginner-friendly steps in ${language}, with times and temperatures)
7. macros: protein (g), carbs (g), fat (g), fiber (g)
8. tags (array of relevant tags)

Return a JSON array of 7 day objects, each with:
{
  "dayName": "Day name in ${language}",
  "meals": [array of meal objects]
}`;

    const content = await generateText({
      system: systemPrompt,
      prompt: userPrompt,
      temperature: 0.7,
      json: true,
    });

    const jsonStr = extractJson(content, "array");

    let weeklyPlan;
    try {
      weeklyPlan = JSON.parse(jsonStr);
    } catch (_parseError) {
      console.log("Initial parse failed, attempting to repair truncated JSON...");
      let fixed = jsonStr;
      const lastDay = fixed.lastIndexOf("}]},");
      if (lastDay > 0) {
        fixed = fixed.substring(0, lastDay + 3) + "]";
      } else {
        const lastMeals = fixed.lastIndexOf("}]}");
        if (lastMeals > 0) fixed = fixed.substring(0, lastMeals + 3) + "]";
      }
      try {
        weeklyPlan = JSON.parse(fixed);
      } catch (secondError) {
        console.error("JSON repair failed:", secondError);
        throw new Error("Failed to parse meal plan from AI response");
      }
    }

    if (!Array.isArray(weeklyPlan) || weeklyPlan.length === 0) {
      throw new Error("Invalid meal plan structure received");
    }

    console.log(`Generated meal plan with ${weeklyPlan.length} days`);
    return jsonResponse({ success: true, weeklyPlan });
  } catch (error) {
    console.error("Error generating meals:", error);
    return errorResponse(error, "Failed to generate meals");
  }
});
