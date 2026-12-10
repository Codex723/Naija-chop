import { generateImageDataUri } from "./gemini.ts";

const STOCK: Record<string, string> = {
  jollof: "photo-1574484284002-952d92456975",
  rice: "photo-1536304929831-ee1ca9d44906",
  chicken: "photo-1598103442097-8b74394b95c6",
  egg: "photo-1525351484163-7529414344d8",
  soup: "photo-1547592166-23ac45744acd",
  stew: "photo-1534939561126-855b8675edd7",
  yam: "photo-1506354666786-959d6d497f1a",
  beans: "photo-1551326844-4df70f78d0e9",
  fish: "photo-1467003909585-2f8a72700288",
  beef: "photo-1546833999-b9f581a1996d",
  pap: "photo-1517673400267-0251440c45dc",
  akara: "photo-1565299624946-b28f40a0ae38",
};
const DEFAULT_STOCK = "photo-1504674900247-0877df9cc836";

const stockUrl = (id: string) => `https://images.unsplash.com/${id}?w=400&h=300&fit=crop&q=80`;

export const getFallbackImage = (mealName: string): string => {
  const name = mealName.toLowerCase();
  for (const [key, id] of Object.entries(STOCK)) {
    if (name.includes(key)) return stockUrl(id);
  }
  return stockUrl(DEFAULT_STOCK);
};

// Stock photos by default. Set MEAL_IMAGES=ai to generate images with Gemini (slower, costs more).
const useAiImages = () => (Deno.env.get("MEAL_IMAGES") ?? "stock") === "ai";

export const generateMealImage = async (mealName: string, country: string): Promise<string> => {
  if (!useAiImages()) return getFallbackImage(mealName);
  try {
    const prompt = `Professional food photography of ${mealName}, traditional ${country} cuisine, served on a plate, natural light, appetizing, 4:3 landscape framing. No text or watermarks.`;
    const image = await generateImageDataUri(prompt);
    return image ?? getFallbackImage(mealName);
  } catch (error) {
    console.error(`Image generation failed for ${mealName}:`, error);
    return getFallbackImage(mealName);
  }
};

/** Run async work over items with a concurrency cap so we stay inside Gemini rate limits. */
export const mapWithLimit = async <T, R>(items: T[], limit: number, fn: (item: T) => Promise<R>): Promise<R[]> => {
  const results = new Array<R>(items.length);
  let next = 0;
  const worker = async () => {
    while (next < items.length) {
      const i = next++;
      results[i] = await fn(items[i]);
    }
  };
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return results;
};
