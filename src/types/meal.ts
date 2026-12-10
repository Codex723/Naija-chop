export type DietType = 'balanced' | 'vegan' | 'vegetarian' | 'keto' | 'paleo' | 'mediterranean';

export type MealTime = 'breakfast' | 'lunch' | 'dinner' | 'snack';

export interface Macros {
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
}

export interface Meal {
  id: string;
  name: string;
  calories: number;
  macros: Macros;
  mealTime: MealTime;
  prepTime: number;
  ingredients: string[];
  instructions: string[];
  imageUrl?: string;
  tags: string[];
}

export interface DayPlan {
  date: string;
  dayName: string;
  meals: Meal[];
  totalCalories: number;
  totalMacros: Macros;
}

export interface WeeklyPlan {
  id: string;
  name: string;
  createdAt: string;
  days: DayPlan[];
  preferences: UserPreferences;
}

export interface UserPreferences {
  calorieGoal: number;
  dietType: DietType;
  mealsPerDay: number;
  allergies: string[];
  excludedIngredients: string[];
  country: string;
  language: string;
}

export interface GroceryItem {
  id: string;
  name: string;
  quantity: string;
  category: string;
  checked: boolean;
  priceLow?: number;
  priceHigh?: number;
}

export interface MealPhoto {
  id: string;
  imageData: string; // base64 encoded image
  mealName: string;
  date: string;
  timestamp: string;
  notes?: string;
}
