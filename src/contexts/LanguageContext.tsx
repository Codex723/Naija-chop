import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { supabase } from '@/integrations/supabase/client';

// Default English translations
export const defaultTranslations = {
  appTitle: "Meal Planner",
  appSubtitle: "Plan your meals for the week",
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
  regenerate: "Regenerate",
  generating: "Generating...",
  mealsTab: "Meals",
  snapTab: "Snap",
  groceryTab: "Grocery",
  summaryTab: "Summary",
  creatingMeals: "Creating meals...",
  mayTakeMoment: "This may take a moment...",
  breakfast: "Breakfast",
  lunch: "Lunch",
  dinner: "Dinner",
  snack: "Snack",
  min: "min",
  viewRecipe: "View recipe",
  hideDetails: "Hide details",
  ingredients: "Ingredients",
  instructions: "Instructions",
  shareRecipe: "Share Recipe",
  shareRecipeTitle: "Share Recipe",
  copyToClipboard: "Copy",
  copied: "Copied!",
  shareMessage: "Share this delicious recipe with friends and family!",
  protein: "Protein",
  carbs: "Carbs",
  fat: "Fat",
  fiber: "Fiber",
  calories: "Calories",
  dailyGoal: "Daily Goal",
  macroBreakdown: "Macro Breakdown",
  weeklyGroceryList: "Weekly Grocery List",
  itemsPurchased: "items purchased",
  totalEstimate: "Weekly Estimate",
  remaining: "Remaining",
  all: "All",
  noItemsInList: "No items in your grocery list",
  proteins: "Proteins",
  grainsStarches: "Grains & Starches",
  vegetables: "Vegetables",
  fruits: "Fruits",
  oilsFats: "Oils & Fats",
  dairyEggs: "Dairy & Eggs",
  spicesSeasonings: "Spices & Seasonings",
  other: "Other",
  weeklySummary: "Weekly Summary",
  avgCalories: "Avg Calories",
  totalMeals: "Total Meals",
  avgPerDay: "avg per day",
  weeklyOverview: "Weekly Overview",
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
  monday: "Monday",
  tuesday: "Tuesday",
  wednesday: "Wednesday",
  thursday: "Thursday",
  friday: "Friday",
  saturday: "Saturday",
  sunday: "Sunday",
  today: "Today",
  dairy: "Dairy",
  gluten: "Gluten",
  peanuts: "Peanuts",
  eggs: "Eggs",
  soy: "Soy",
  shellfish: "Shellfish",
  fish: "Fish",
  treeNuts: "Tree Nuts",
  swapMeal: "Swap",
  swapping: "Swapping...",
  mealSwapped: "Meal swapped!",
};

export type Translations = typeof defaultTranslations;

interface LanguageContextType {
  language: string;
  setLanguage: (lang: string) => void;
  t: Translations;
  isLoading: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguageState] = useState(() => {
    const saved = localStorage.getItem('app-language');
    return saved || 'English';
  });
  const [translations, setTranslations] = useState<Translations>(defaultTranslations);
  const [isLoading, setIsLoading] = useState(false);

  const loadTranslations = async (lang: string) => {
    if (lang.toLowerCase() === 'english') {
      setTranslations(defaultTranslations);
      return;
    }

    // Check cache first
    const cacheKey = `translations-v2-${lang}`;
    const cached = localStorage.getItem(cacheKey);
    if (cached) {
      try {
        setTranslations(JSON.parse(cached));
        return;
      } catch (e) {
        console.error('Failed to parse cached translations');
      }
    }

    setIsLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke('translate-ui', {
        body: { language: lang },
      });

      if (error) throw error;

      if (data?.translations) {
        setTranslations(data.translations);
        localStorage.setItem(cacheKey, JSON.stringify(data.translations));
      }
    } catch (error) {
      console.error('Failed to load translations:', error);
      setTranslations(defaultTranslations);
    } finally {
      setIsLoading(false);
    }
  };

  const setLanguage = (lang: string) => {
    setLanguageState(lang);
    localStorage.setItem('app-language', lang);
    loadTranslations(lang);
  };

  useEffect(() => {
    loadTranslations(language);
  }, []);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t: translations, isLoading }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
