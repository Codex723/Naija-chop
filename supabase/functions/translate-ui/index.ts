import { corsHeaders, errorResponse, extractJson, generateText, jsonResponse, requireUser } from "../_shared/gemini.ts";

// Default English UI strings
const defaultStrings = {
  // App title
  appTitle: "Meal Planner",
  appSubtitle: "Plan your meals for the week",
  
  // Onboarding
  whereLocated: "Where are you located?",
  localCuisine: "We'll recommend authentic local cuisine",
  searchCountry: "Search for your country...",
  useAsCountry: "Use as my country",
  preferredLanguage: "Preferred language?",
  mealsInLanguage: "Meals and instructions in your language",
  searchLanguage: "Search for your language...",
  useAsLanguage: "Use as my language",
  dailyCalorieGoal: "What's your daily calorie goal?",
  buildMealsTarget: "We'll build meals around this target",
  cal: "cal",
  chooseDietStyle: "Choose your diet style",
  fitsLifestyle: "Select what fits your lifestyle best",
  howManyMeals: "How many meals per day?",
  planSchedule: "We'll plan your eating schedule",
  meals: "meals",
  anyAllergies: "Any food allergies?",
  excludeFromMeals: "We'll exclude these from your meals",
  optional: "Optional",
  back: "Back",
  continue: "Continue",
  generatePlan: "Generate Plan",
  
  // Diet types
  balanced: "Balanced",
  balancedDesc: "Traditional local mix",
  vegan: "Vegan",
  veganDesc: "Plant-based dishes",
  vegetarian: "Vegetarian",
  vegetarianDesc: "No meat or fish",
  lowCarb: "Low Carb",
  lowCarbDesc: "Protein-focused meals",
  proteinRich: "Protein Rich",
  proteinRichDesc: "Meat & fish heavy",
  lightFresh: "Light & Fresh",
  lightFreshDesc: "Lighter options",
  
  // Dashboard
  regenerate: "Regenerate",
  generating: "Generating...",
  mealsTab: "Meals",
  snapTab: "Snap",
  groceryTab: "Grocery",
  summaryTab: "Summary",
  creatingMeals: "Creating meals...",
  mayTakeMoment: "This may take a moment...",
  
  // Meal times
  breakfast: "Breakfast",
  lunch: "Lunch", 
  dinner: "Dinner",
  snack: "Snack",
  
  // Meal card
  min: "min",
  viewRecipe: "View recipe",
  hideDetails: "Hide details",
  ingredients: "Ingredients",
  instructions: "Instructions",
  shareRecipe: "Share Recipe",
  
  // Share modal
  shareRecipeTitle: "Share Recipe",
  copyToClipboard: "Copy",
  copied: "Copied!",
  shareMessage: "Share this delicious recipe with friends and family!",
  
  // Nutrition
  protein: "Protein",
  carbs: "Carbs",
  fat: "Fat",
  fiber: "Fiber",
  calories: "Calories",
  dailyGoal: "Daily Goal",
  macroBreakdown: "Macro Breakdown",
  
  // Grocery list
  weeklyGroceryList: "Weekly Grocery List",
  itemsPurchased: "items purchased",
  totalEstimate: "Weekly Estimate",
  remaining: "Remaining",
  all: "All",
  noItemsInList: "No items in your grocery list",
  
  // Grocery categories
  proteins: "Proteins",
  grainsStarches: "Grains & Starches",
  vegetables: "Vegetables",
  fruits: "Fruits",
  oilsFats: "Oils & Fats",
  dairyEggs: "Dairy & Eggs",
  spicesSeasonings: "Spices & Seasonings",
  other: "Other",
  
  // Weekly summary
  weeklySummary: "Weekly Summary",
  avgCalories: "Avg Calories",
  totalMeals: "Total Meals",
  avgPerDay: "avg per day",
  weeklyOverview: "Weekly Overview",
  
  // Meal history/Snap
  mealHistory: "Meal History",
  snapMeal: "Snap Your Meal",
  takePicture: "Take a picture of what you cooked",
  capture: "Capture",
  mealName: "Meal name",
  addNotes: "Add notes (optional)",
  save: "Save",
  cancel: "Cancel",
  noPhotosYet: "No photos yet",
  startSnapping: "Start snapping your meals!",
  delete: "Delete",
  
  // Day names
  monday: "Monday",
  tuesday: "Tuesday",
  wednesday: "Wednesday",
  thursday: "Thursday",
  friday: "Friday",
  saturday: "Saturday",
  sunday: "Sunday",
  today: "Today",
  
  // Allergies
  dairy: "Dairy",
  gluten: "Gluten",
  peanuts: "Peanuts",
  eggs: "Eggs",
  soy: "Soy",
  shellfish: "Shellfish",
  fish: "Fish",
  treeNuts: "Tree Nuts",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  const denied = await requireUser(req);
  if (denied) return denied;

  try {
    const { language } = await req.json();

    if (language.toLowerCase() === "english") {
      return jsonResponse({ translations: defaultStrings });
    }

    console.log(`Translating UI to ${language}...`);

    const prompt = `Translate the following JSON object containing UI strings from English to ${language}.
Keep the JSON keys exactly the same, only translate the values.
Make sure translations are natural and appropriate for a meal planning app.
Return ONLY the JSON object, no markdown or explanation.

${JSON.stringify(defaultStrings, null, 2)}`;

    const content = await generateText({
      system: `You are a professional translator. Translate UI text to ${language}. Return only valid JSON.`,
      prompt,
      temperature: 0.3,
      json: true,
    });

    const translations = JSON.parse(extractJson(content, "object"));
    return jsonResponse({ translations });
  } catch (error) {
    console.error("Error translating UI:", error);
    // Always hand back English strings so the UI stays usable.
    return errorResponse(error, "Translation failed", { translations: defaultStrings });
  }
});
