import { useState, useEffect, useRef } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { WeeklyPlan, UserPreferences, GroceryItem, MealPhoto, DayPlan, Meal } from '@/types/meal';
import { Header } from './Header';
import { DaySelector } from './DaySelector';
import { MealCard } from './MealCard';
import { NutritionSummary } from './NutritionSummary';
import { GroceryList } from './GroceryList';
import { WeeklySummary } from './WeeklySummary';
import { MealHistory } from './MealHistory';
import { SkeletonCard, SkeletonSummary } from './SkeletonCard';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Calendar, ShoppingBasket, TrendingUp, Camera, Loader2 } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { useLanguage } from '@/contexts/LanguageContext';

interface DashboardProps {
  preferences: UserPreferences;
  onEditPreferences: () => void;
}

// Generate grocery list from weekly plan (without prices initially)
const generateGroceryListFromPlan = (plan: WeeklyPlan): { name: string; quantity: string; category: string }[] => {
  const ingredientMap = new Map<string, { quantity: number; category: string }>();
  
  plan.days.forEach(day => {
    day.meals.forEach(meal => {
      meal.ingredients.forEach(ingredient => {
        const existing = ingredientMap.get(ingredient);
        if (existing) {
          existing.quantity += 1;
        } else {
          let category = 'Other';
          const lowerIng = ingredient.toLowerCase();
          if (/meat|beef|chicken|pork|lamb|goat|fish|seafood|shrimp|crab|prawns/i.test(lowerIng)) {
            category = 'Proteins';
          } else if (/rice|wheat|flour|bread|pasta|yam|potato|cassava|maize|corn|beans|lentils/i.test(lowerIng)) {
            category = 'Grains & Starches';
          } else if (/tomato|onion|pepper|carrot|spinach|vegetable|lettuce|cabbage|cucumber|leaf|greens/i.test(lowerIng)) {
            category = 'Vegetables';
          } else if (/fruit|banana|mango|orange|apple|pineapple|coconut/i.test(lowerIng)) {
            category = 'Fruits';
          } else if (/oil|butter|palm|groundnut|olive/i.test(lowerIng)) {
            category = 'Oils & Fats';
          } else if (/milk|cream|cheese|yogurt|egg/i.test(lowerIng)) {
            category = 'Dairy & Eggs';
          } else if (/spice|salt|pepper|curry|thyme|seasoning|cumin|ginger|garlic/i.test(lowerIng)) {
            category = 'Spices & Seasonings';
          }
          ingredientMap.set(ingredient, { quantity: 1, category });
        }
      });
    });
  });

  const items: { name: string; quantity: string; category: string }[] = [];
  ingredientMap.forEach((value, name) => {
    items.push({
      name,
      quantity: value.quantity > 1 ? `×${value.quantity}` : '1 unit',
      category: value.category,
    });
  });

  return items.sort((a, b) => a.category.localeCompare(b.category));
};

export const Dashboard = ({ preferences }: DashboardProps) => {
  const { t } = useLanguage();
  const [plan, setPlan] = useState<WeeklyPlan | null>(null);
  const [groceryItems, setGroceryItems] = useState<GroceryItem[]>([]);
  const [selectedDay, setSelectedDay] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [loadingMessage, setLoadingMessage] = useState('');
  const [activeTab, setActiveTab] = useState('meals');
  const [swappingMealId, setSwappingMealId] = useState<string | null>(null);
  const [mealPhotos, setMealPhotos] = useState<MealPhoto[]>(() => {
    const saved = localStorage.getItem('meal-planner-photos');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('meal-planner-photos', JSON.stringify(mealPhotos));
  }, [mealPhotos]);

  const handleAddPhoto = (photo: MealPhoto) => {
    setMealPhotos(prev => [photo, ...prev]);
  };

  const handleDeletePhoto = (id: string) => {
    setMealPhotos(prev => prev.filter(p => p.id !== id));
  };

  const loadPlan = async () => {
    setIsLoading(true);
    setLoadingMessage(`${t.creatingMeals}`);

    try {
      const { data, error } = await supabase.functions.invoke('generate-meals', {
        body: {
          country: preferences.country,
          language: preferences.language,
          calorieGoal: preferences.calorieGoal,
          dietType: preferences.dietType,
          mealsPerDay: preferences.mealsPerDay,
          allergies: preferences.allergies,
        },
      });

      if (error) {
        throw error;
      }

      if (data.error) {
        throw new Error(data.error);
      }

      const today = new Date();
      const days: DayPlan[] = data.weeklyPlan.map((day: any, index: number) => {
        const dayDate = new Date(today);
        dayDate.setDate(dayDate.getDate() + index);
        
        const meals: Meal[] = day.meals.map((meal: any) => ({
          id: crypto.randomUUID(),
          name: meal.name,
          calories: meal.calories || 400,
          macros: meal.macros || { protein: 20, carbs: 40, fat: 15, fiber: 5 },
          mealTime: meal.mealTime,
          prepTime: meal.prepTime || 30,
          ingredients: meal.ingredients || [],
          instructions: meal.instructions || [],
          imageUrl: meal.imageUrl || '',
          tags: meal.tags || [],
        }));

        const totalCalories = meals.reduce((sum, m) => sum + m.calories, 0);
        const totalMacros = meals.reduce(
          (acc, m) => ({
            protein: acc.protein + (m.macros?.protein || 0),
            carbs: acc.carbs + (m.macros?.carbs || 0),
            fat: acc.fat + (m.macros?.fat || 0),
            fiber: acc.fiber + (m.macros?.fiber || 0),
          }),
          { protein: 0, carbs: 0, fat: 0, fiber: 0 }
        );

        return {
          date: dayDate.toISOString().split('T')[0],
          dayName: day.dayName || dayDate.toLocaleDateString('en-US', { weekday: 'long' }),
          meals,
          totalCalories,
          totalMacros,
        };
      });

      const newPlan: WeeklyPlan = {
        id: crypto.randomUUID(),
        name: `Week of ${today.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}`,
        createdAt: today.toISOString(),
        days,
        preferences,
      };

      setPlan(newPlan);
      
      // Generate grocery list and fetch realistic local prices
      
      
          } catch (error: any) {
      console.error('Error generating meals:', error);
      // Show the server's real reason, not just "non-2xx status code".
      const body = await error?.context?.json?.().catch(() => null);
      const errorMessage: string = body?.error || body?.message || error?.message || '';
      if (errorMessage.includes('Rate limit') || errorMessage.includes('429')) {
        toast.error('Gemini is busy or over quota. Wait a minute and try again.');
      } else {
        toast.error(`Could not generate your plan: ${errorMessage || 'unknown error'}`, { duration: 15000 });
      }
    } finally {
      setIsLoading(false);
    }
  };

  const { user } = useAuth();
  const [state, setState] = useState('');
  const itemsRef = useRef<GroceryItem[]>([]);
  itemsRef.current = groceryItems;
  // The plan table is newer than the generated database types.
  const plans = () => (supabase as any).from('weekly_plans');

  // On sign-in: find the user's state from their IP, then reopen this week's plan.
  useEffect(() => {
    const restore = async () => {
      const [{ data: saved, error }, ip] = await Promise.all([
        plans().select('*').eq('user_id', user!.id).maybeSingle(),
        fetch('https://ipapi.co/json/', { signal: AbortSignal.timeout(6000) }).then(r => r.json()).catch(() => null),
      ]);
      const here: string = (ip?.country_code === 'NG' && ip.region) || saved?.state || 'Lagos';
      setState(here);
      if (error) toast.error('Could not load your saved week.');
      const fresh = saved && Date.now() - Date.parse(saved.plan.createdAt) < 7 * 86400000;
      if (!fresh) {
        if (!error) loadPlan();
        else setIsLoading(false);
        return;
      }
      itemsRef.current = saved.state === here
        ? saved.grocery
        : saved.grocery.map((g: GroceryItem) => ({ ...g, priceLow: undefined, priceHigh: undefined }));
      setPlan(saved.plan);
      setIsLoading(false);
    };
    restore();
  }, []);

  // Keep the weekly grocery list in step with the plan and price anything new.
  useEffect(() => {
    if (!plan || !state) return;
    const items: GroceryItem[] = generateGroceryListFromPlan(plan).map(item => {
      const old = itemsRef.current.find(o => o.name === item.name && o.quantity === item.quantity);
      return old ?? { ...item, id: crypto.randomUUID(), checked: false };
    });
    setGroceryItems(items);
    const unpriced = items.filter(item => item.priceHigh === undefined);
    if (!unpriced.length) return;
    supabase.functions.invoke('estimate-prices', { body: { ingredients: unpriced, state } }).then(({ data, error }) => {
      if (error || !data?.prices) return void toast.error('Could not get prices. Refresh to retry.');
      setGroceryItems(current => current.map(item => {
        const range = data.prices[item.name];
        return Array.isArray(range) ? { ...item, priceLow: Number(range[0]), priceHigh: Number(range[1]) } : item;
      }));
    });
  }, [plan, state]);

  useEffect(() => {
    if (!plan || !state || !user) return;
    plans().upsert({ user_id: user.id, plan, grocery: groceryItems, state })
      .then(({ error }: { error: unknown }) => error && console.error('Plan not saved', error));
  }, [plan, groceryItems, state]);

  const handleRegenerate = () => {
    loadPlan();
    setSelectedDay(0);
  };

  const handleToggleGroceryItem = (id: string) => {
    setGroceryItems(items =>
      items.map(item =>
        item.id === id ? { ...item, checked: !item.checked } : item
      )
    );
  };

  const handleSwapMeal = async (mealId: string) => {
    if (!plan) return;
    
    const currentDay = plan.days[selectedDay];
    const mealToSwap = currentDay.meals.find(m => m.id === mealId);
    if (!mealToSwap) return;

    setSwappingMealId(mealId);

    try {
      const { data, error } = await supabase.functions.invoke('swap-meal', {
        body: {
          country: preferences.country,
          language: preferences.language,
          mealTime: mealToSwap.mealTime,
          currentMealName: mealToSwap.name,
          calorieTarget: mealToSwap.calories,
          dietType: preferences.dietType,
          allergies: preferences.allergies,
        },
      });

      if (error) throw error;
      if (data.error) throw new Error(data.error);

      const newMeal: Meal = {
        id: data.meal.id || crypto.randomUUID(),
        name: data.meal.name,
        calories: data.meal.calories || mealToSwap.calories,
        macros: data.meal.macros || mealToSwap.macros,
        mealTime: mealToSwap.mealTime,
        prepTime: data.meal.prepTime || 30,
        ingredients: data.meal.ingredients || [],
        instructions: data.meal.instructions || [],
        imageUrl: data.meal.imageUrl || '',
        tags: data.meal.tags || [],
      };

      // Update the plan with the new meal
      setPlan(prevPlan => {
        if (!prevPlan) return null;
        
        const updatedDays = prevPlan.days.map((day, dayIndex) => {
          if (dayIndex !== selectedDay) return day;
          
          const updatedMeals = day.meals.map(meal => 
            meal.id === mealId ? newMeal : meal
          );
          
          const totalCalories = updatedMeals.reduce((sum, m) => sum + m.calories, 0);
          const totalMacros = updatedMeals.reduce(
            (acc, m) => ({
              protein: acc.protein + (m.macros?.protein || 0),
              carbs: acc.carbs + (m.macros?.carbs || 0),
              fat: acc.fat + (m.macros?.fat || 0),
              fiber: acc.fiber + (m.macros?.fiber || 0),
            }),
            { protein: 0, carbs: 0, fat: 0, fiber: 0 }
          );
          
          return { ...day, meals: updatedMeals, totalCalories, totalMacros };
        });
        
        const newPlan = { ...prevPlan, days: updatedDays };
        return newPlan;
      });

      toast.success(t.mealSwapped);
    } catch (error: any) {
      console.error('Error swapping meal:', error);
      const errorMessage = error?.message || '';
      if (errorMessage.includes('Rate limit') || errorMessage.includes('429')) {
        toast.error('Gemini is busy or over quota. Wait a minute and try again.');
      } else {
        toast.error('Could not swap this meal. Try again.');
      }
    } finally {
      setSwappingMealId(null);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header onRegenerate={handleRegenerate} isLoading={isLoading} />

      <main className="container mx-auto px-4 py-6 pb-24">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-6">
          <TabsList className="grid h-auto w-full max-w-lg grid-cols-4 gap-0 rounded-none border-b border-border bg-transparent p-0">
            <TabsTrigger
              value="meals"
              className="min-h-11 flex-col gap-1 rounded-none border-b-2 border-transparent px-1 py-2.5 text-xs sm:flex-row sm:gap-2 sm:text-sm text-muted-foreground shadow-none data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-foreground data-[state=active]:shadow-none"
            >
              <Calendar className="w-4 h-4" />
              <span>{t.mealsTab}</span>
            </TabsTrigger>
            <TabsTrigger
              value="snap"
              className="min-h-11 flex-col gap-1 rounded-none border-b-2 border-transparent px-1 py-2.5 text-xs sm:flex-row sm:gap-2 sm:text-sm text-muted-foreground shadow-none data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-foreground data-[state=active]:shadow-none"
            >
              <Camera className="w-4 h-4" />
              <span>{t.snapTab}</span>
            </TabsTrigger>
            <TabsTrigger
              value="grocery"
              className="min-h-11 flex-col gap-1 rounded-none border-b-2 border-transparent px-1 py-2.5 text-xs sm:flex-row sm:gap-2 sm:text-sm text-muted-foreground shadow-none data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-foreground data-[state=active]:shadow-none"
            >
              <ShoppingBasket className="w-4 h-4" />
              <span>{t.groceryTab}</span>
            </TabsTrigger>
            <TabsTrigger
              value="summary"
              className="min-h-11 flex-col gap-1 rounded-none border-b-2 border-transparent px-1 py-2.5 text-xs sm:flex-row sm:gap-2 sm:text-sm text-muted-foreground shadow-none data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-foreground data-[state=active]:shadow-none"
            >
              <TrendingUp className="w-4 h-4" />
              <span>{t.summaryTab}</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="meals" className="mt-6">
            <AnimatePresence mode="wait">
              {isLoading ? (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center py-20"
                >
                  <Loader2 className="mb-4 h-8 w-8 animate-spin text-primary" />
                  <p className="font-display text-lg font-semibold">{loadingMessage}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{t.mayTakeMoment}</p>
                </motion.div>
              ) : plan ? (
                <motion.div
                  key="content"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="mb-6">
                    <DaySelector
                      days={plan.days}
                      selectedDay={selectedDay}
                      onSelectDay={setSelectedDay}
                    />
                  </div>
                  <div className="grid lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={selectedDay}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                          className="grid sm:grid-cols-2 gap-4"
                        >
                          {plan.days[selectedDay].meals.map((meal, index) => (
                            <MealCard 
                              key={meal.id} 
                              meal={meal}
                              country={preferences.country}
                              index={index}
                              onSwap={handleSwapMeal}
                              isSwapping={swappingMealId === meal.id}
                            />
                          ))}
                        </motion.div>
                      </AnimatePresence>
                    </div>
                    <div>
                      <NutritionSummary
                        day={plan.days[selectedDay]}
                        preferences={preferences}
                      />
                    </div>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </TabsContent>

          <TabsContent value="snap" className="mt-6">
            <div className="max-w-2xl mx-auto">
              <MealHistory 
                photos={mealPhotos}
                onAddPhoto={handleAddPhoto}
                onDeletePhoto={handleDeletePhoto}
              />
            </div>
          </TabsContent>

          <TabsContent value="grocery" className="mt-6">
            <div className="max-w-2xl mx-auto">
              <p className="mb-2 text-sm text-muted-foreground">Estimated prices for {state || 'your state'}</p>
              <GroceryList 
                items={groceryItems} 
                onToggleItem={handleToggleGroceryItem}
                country={preferences.country}
              />
            </div>
          </TabsContent>

          <TabsContent value="summary" className="mt-6">
            {plan && (
              <div className="max-w-2xl mx-auto">
                <WeeklySummary plan={plan} preferences={preferences} />
              </div>
            )}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};
