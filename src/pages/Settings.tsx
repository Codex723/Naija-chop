import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { UserPreferences, DietType } from '@/types/meal';
import { 
  ArrowLeft, Save, Loader2, Globe, Languages, Flame, 
  Utensils, AlertCircle, Search, Leaf, Apple, Fish, Sun 
} from 'lucide-react';
import { toast } from 'sonner';

const popularCountries = [
  'Nigeria', 'Ghana', 'Kenya', 'South Africa', 'Ethiopia', 'Egypt',
  'India', 'China', 'Japan', 'Thailand', 'Vietnam', 'Philippines',
  'Mexico', 'Brazil', 'Argentina', 'Colombia', 'Peru',
  'Italy', 'France', 'Spain', 'Germany', 'United Kingdom', 'Greece',
  'United States', 'Canada', 'Australia',
  'Morocco', 'Turkey', 'Lebanon', 'Iran', 'Saudi Arabia',
  'Indonesia', 'Malaysia', 'South Korea', 'Pakistan', 'Bangladesh'
];

const popularLanguages = [
  { code: 'en', name: 'English' },
  { code: 'es', name: 'Español (Spanish)' },
  { code: 'fr', name: 'Français (French)' },
  { code: 'de', name: 'Deutsch (German)' },
  { code: 'pt', name: 'Português (Portuguese)' },
  { code: 'it', name: 'Italiano (Italian)' },
  { code: 'zh', name: '中文 (Chinese)' },
  { code: 'ja', name: '日本語 (Japanese)' },
  { code: 'ko', name: '한국어 (Korean)' },
  { code: 'ar', name: 'العربية (Arabic)' },
  { code: 'hi', name: 'हिन्दी (Hindi)' },
  { code: 'yo', name: 'Yorùbá' },
  { code: 'sw', name: 'Kiswahili (Swahili)' },
];

const Settings = () => {
  const navigate = useNavigate();
  const { user, preferences: savedPreferences, isLoading, savePreferences } = useAuth();
  const { t, setLanguage } = useLanguage();
  const [isSaving, setIsSaving] = useState(false);
  const [countrySearch, setCountrySearch] = useState('');
  const [languageSearch, setLanguageSearch] = useState('');
  
  const [preferences, setPreferences] = useState<UserPreferences>({
    calorieGoal: 2000,
    dietType: 'balanced',
    mealsPerDay: 3,
    allergies: [],
    excludedIngredients: [],
    country: '',
    language: 'English',
  });

  useEffect(() => {
    if (!isLoading && !user) {
      navigate('/auth');
    }
  }, [user, isLoading, navigate]);

  useEffect(() => {
    if (savedPreferences) {
      setPreferences(savedPreferences);
    }
  }, [savedPreferences]);

  const dietOptions: { type: DietType; label: string; icon: React.ReactNode; description: string }[] = [
    { type: 'balanced', label: t.balanced, icon: <Sun className="w-5 h-5" />, description: t.balancedDesc },
    { type: 'vegan', label: t.vegan, icon: <Leaf className="w-5 h-5" />, description: t.veganDesc },
    { type: 'vegetarian', label: t.vegetarian, icon: <Apple className="w-5 h-5" />, description: t.vegetarianDesc },
    { type: 'keto', label: t.lowCarb, icon: <Flame className="w-5 h-5" />, description: t.lowCarbDesc },
    { type: 'paleo', label: t.proteinRich, icon: <Fish className="w-5 h-5" />, description: t.proteinRichDesc },
    { type: 'mediterranean', label: t.lightFresh, icon: <Sun className="w-5 h-5" />, description: t.lightFreshDesc },
  ];

  const allergyOptions = [
    { key: 'dairy', label: t.dairy },
    { key: 'gluten', label: t.gluten },
    { key: 'peanuts', label: t.peanuts },
    { key: 'eggs', label: t.eggs },
    { key: 'soy', label: t.soy },
    { key: 'shellfish', label: t.shellfish },
    { key: 'fish', label: t.fish },
    { key: 'treeNuts', label: t.treeNuts },
  ];

  const toggleAllergy = (allergy: string) => {
    setPreferences(prev => ({
      ...prev,
      allergies: prev.allergies.includes(allergy)
        ? prev.allergies.filter(a => a !== allergy)
        : [...prev.allergies, allergy],
    }));
  };

  const handleLanguageSelect = (langName: string) => {
    const baseName = langName.split(' (')[0];
    setPreferences(prev => ({ ...prev, language: baseName }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await savePreferences(preferences);
      setLanguage(preferences.language);
      toast.success('Settings saved! Your meal plan will update on next regenerate.');
      navigate('/');
    } catch (error) {
      toast.error('Failed to save settings');
    } finally {
      setIsSaving(false);
    }
  };

  const filteredCountries = popularCountries.filter(country =>
    country.toLowerCase().includes(countrySearch.toLowerCase())
  );

  const filteredLanguages = popularLanguages.filter(lang =>
    lang.name.toLowerCase().includes(languageSearch.toLowerCase())
  );

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="sticky top-0 z-50 app-bar border-b border-border"
      >
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => navigate('/')}
                aria-label="Back to your meals"
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <h1 className="text-xl font-display text-foreground">Settings</h1>
            </div>
            <Button
              onClick={handleSave}
              disabled={isSaving}
              className="gap-2"
            >
              {isSaving ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Save className="w-4 h-4" />
              )}
              {t.save}
            </Button>
          </div>
        </div>
      </motion.header>

      <main className="container mx-auto px-4 py-6 pb-24 max-w-2xl">
        <div className="space-y-8">
          {/* Calorie Goal */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="surface-card p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-xl bg-primary-soft">
                <Flame className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h2 className="text-lg font-display text-foreground">{t.dailyCalorieGoal}</h2>
                <p className="text-sm text-muted-foreground">{t.buildMealsTarget}</p>
              </div>
            </div>
            <div className="flex flex-col items-center gap-4">
              <div className="text-4xl font-display text-primary">
                {preferences.calorieGoal} {t.cal}
              </div>
              <input
                type="range"
                min="1200"
                max="3500"
                step="100"
                value={preferences.calorieGoal}
                onChange={(e) => setPreferences(prev => ({ ...prev, calorieGoal: Number(e.target.value) }))}
                className="w-full h-3 bg-muted rounded-full appearance-none cursor-pointer accent-primary"
              />
              <div className="flex justify-between w-full text-sm text-muted-foreground">
                <span>1,200</span>
                <span>3,500</span>
              </div>
            </div>
          </motion.section>

          {/* Diet Type */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="surface-card p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-xl bg-primary-soft">
                <Utensils className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h2 className="text-lg font-display text-foreground">{t.chooseDietStyle}</h2>
                <p className="text-sm text-muted-foreground">{t.fitsLifestyle}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {dietOptions.map((diet) => (
                <button
                  key={diet.type}
                  onClick={() => setPreferences(prev => ({ ...prev, dietType: diet.type }))}
                  className={`p-3 rounded-xl border-2 transition-all text-left ${
                    preferences.dietType === diet.type
                      ? 'border-primary bg-primary-soft'
                      : 'border-border bg-card hover:border-primary/50'
                  }`}
                >
                  <div className={`mb-1 ${preferences.dietType === diet.type ? 'text-primary' : 'text-muted-foreground'}`}>
                    {diet.icon}
                  </div>
                  <div className="font-medium text-foreground text-sm">{diet.label}</div>
                  <div className="text-xs text-muted-foreground">{diet.description}</div>
                </button>
              ))}
            </div>
          </motion.section>

          {/* Meals Per Day */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="surface-card p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-xl bg-primary-soft">
                <Utensils className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h2 className="text-lg font-display text-foreground">{t.howManyMeals}</h2>
                <p className="text-sm text-muted-foreground">{t.planSchedule}</p>
              </div>
            </div>
            <div className="flex justify-center gap-3">
              {[2, 3, 4, 5].map((num) => (
                <button
                  key={num}
                  onClick={() => setPreferences(prev => ({ ...prev, mealsPerDay: num }))}
                  className={`w-16 h-16 rounded-xl border-2 flex flex-col items-center justify-center transition-all ${
                    preferences.mealsPerDay === num
                      ? 'border-primary bg-primary-soft'
                      : 'border-border bg-card hover:border-primary/50'
                  }`}
                >
                  <span className="text-xl font-display text-foreground">{num}</span>
                  <span className="text-xs text-muted-foreground">{t.meals}</span>
                </button>
              ))}
            </div>
          </motion.section>

          {/* Allergies */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="surface-card p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-xl bg-accent-soft">
                <AlertCircle className="w-5 h-5 text-accent" />
              </div>
              <div>
                <h2 className="text-lg font-display text-foreground">{t.anyAllergies}</h2>
                <p className="text-sm text-muted-foreground">{t.excludeFromMeals}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {allergyOptions.map((allergy) => (
                <button
                  key={allergy.key}
                  onClick={() => toggleAllergy(allergy.key)}
                  className={`px-4 py-2 rounded-full border-2 transition-all text-sm ${
                    preferences.allergies.includes(allergy.key)
                      ? 'border-accent bg-accent-soft text-accent'
                      : 'border-border bg-card text-foreground hover:border-accent/50'
                  }`}
                >
                  {allergy.label}
                </button>
              ))}
            </div>
          </motion.section>
        </div>
      </main>
    </div>
  );
};

export default Settings;
