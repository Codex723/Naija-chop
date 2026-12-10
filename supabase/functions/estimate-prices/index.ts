import { corsHeaders, errorResponse, extractJson, generateText, jsonResponse, requireUser } from "../_shared/gemini.ts";

interface PriceRequest {
  ingredients: { name: string; quantity: string; category: string }[];
  country: string;
  language: string;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  const denied = await requireUser(req);
  if (denied) return denied;

  try {
    const { ingredients, state } = (await req.json()) as { ingredients: { name: string; quantity: string }[]; state: string };
    const country = "Nigeria";

    console.log(`Estimating prices for ${ingredients.length} ingredients in ${country}`);

    const ingredientList = ingredients.map(i => `- ${i.name} (${i.quantity})`).join('\n');

    const systemPrompt = `You are a local market price expert for ${country}. You know current retail grocery prices in local markets and supermarkets.`;

    const userPrompt = `Search for current market prices in ${String(state).slice(0, 40)} State, Nigeria. For each item, give a price range in whole Naira for the quantity shown (a full week's need):

${ingredientList}

Return only JSON: {"prices": {"item exactly as listed": [low, high]}}`;

    const options = {
      system: systemPrompt,
      prompt: userPrompt,
      temperature: 0.3,
    };
    // Live search first; fall back to the model’s own estimate if search is unavailable.
    const content = await generateText({ ...options, search: true }).catch(() => generateText(options));

    const priceData = JSON.parse(extractJson(content, "object"));
    return jsonResponse({ success: true, ...priceData });
  } catch (error) {
    console.error("Error estimating prices:", error);
    return errorResponse(error, "Failed to estimate prices");
  }
});
