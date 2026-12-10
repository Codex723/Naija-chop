import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { OnboardingStep } from './OnboardingStep';
import { Logo } from '@/components/brand/Logo';
import { ProgressIndicator } from './ProgressIndicator';
import { UserPreferences, DietType } from '@/types/meal';
import { ArrowLeft, ArrowRight, Leaf, Apple, Flame, Fish, Sun, AlertCircle, Globe, Languages, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { useLanguage } from '@/contexts/LanguageContext';

interface OnboardingProps {
  onComplete: (preferences: UserPreferences) => void;
}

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
  { code: 'ig', name: 'Igbo' },
  { code: 'ha', name: 'Hausa' },
  { code: 'sw', name: 'Kiswahili (Swahili)' },
  { code: 'zu', name: 'isiZulu (Zulu)' },
  { code: 'am', name: 'አማርኛ (Amharic)' },
  { code: 'th', name: 'ไทย (Thai)' },
  { code: 'vi', name: 'Tiếng Việt (Vietnamese)' },
  { code: 'tl', name: 'Tagalog' },
  { code: 'id', name: 'Bahasa Indonesia' },
  { code: 'ms', name: 'Bahasa Melayu (Malay)' },
  { code: 'tr', name: 'Türkçe (Turkish)' },
  { code: 'fa', name: 'فارسی (Persian)' },
  { code: 'ur', name: 'اردو (Urdu)' },
  { code: 'bn', name: 'বাংলা (Bengali)' },
  { code: 'ru', name: 'Русский (Russian)' },
  { code: 'nl', name: 'Nederlands (Dutch)' },
  { code: 'pl', name: 'Polski (Polish)' },
  { code: 'el', name: 'Ελληνικά (Greek)' },
];

export const Onboarding = ({ onComplete }: OnboardingProps) => {
  const { t, setLanguage, isLoading: isTranslating } = useLanguage();
  const [step, setStep] = useState(2);
  const [direction, setDirection] = useState<'forward' | 'backward'>('forward');
  const [countrySearch, setCountrySearch] = useState('');
  const [languageSearch, setLanguageSearch] = useState('');
  const [preferences, setPreferences] = useState<UserPreferences>({
    calorieGoal: 2000,
    dietType: 'balanced',
    mealsPerDay: 3,
    allergies: [],
    excludedIngredients: [],
    country: 'Nigeria',
    language: 'English',
  });

  const dietOptions: { type: DietType; label: string; icon: React.ReactNode; description: string }[] = [
    { type: 'balanced', label: t.balanced, icon: <Sun className="w-6 h-6" />, description: t.balancedDesc },
    { type: 'vegan', label: t.vegan, icon: <Leaf className="w-6 h-6" />, description: t.veganDesc },
    { type: 'vegetarian', label: t.vegetarian, icon: <Apple className="w-6 h-6" />, description: t.vegetarianDesc },
    { type: 'keto', label: t.lowCarb, icon: <Flame className="w-6 h-6" />, description: t.lowCarbDesc },
    { type: 'paleo', label: t.proteinRich, icon: <Fish className="w-6 h-6" />, description: t.proteinRichDesc },
    { type: 'mediterranean', label: t.lightFresh, icon: <Sun className="w-6 h-6" />, description: t.lightFreshDesc },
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

  const totalSteps = 6;

  // When language is selected, trigger translation
  const handleLanguageSelect = (langName: string) => {
    const baseName = langName.split(' (')[0];
    setPreferences(prev => ({ ...prev, language: baseName }));
    setLanguage(baseName);
  };

  const nextStep = () => {
    if (step < totalSteps - 1) {
      setDirection('forward');
      setStep(step + 1);
    } else {
      onComplete(preferences);
    }
  };

  const prevStep = () => {
    if (step > 2) {
      setDirection('backward');
      setStep(step - 1);
    }
  };

  const toggleAllergy = (allergy: string) => {
    setPreferences(prev => ({
      ...prev,
      allergies: prev.allergies.includes(allergy)
        ? prev.allergies.filter(a => a !== allergy)
        : [...prev.allergies, allergy],
    }));
  };

  const filteredCountries = popularCountries.filter(country =>
    country.toLowerCase().includes(countrySearch.toLowerCase())
  );

  const filteredLanguages = popularLanguages.filter(lang =>
    lang.name.toLowerCase().includes(languageSearch.toLowerCase())
  );

  const canProceed = () => {
    if (step === 0) return preferences.country.length > 0;
    if (step === 1) return preferences.language.length > 0 && !isTranslating;
    return true;
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl"
      >
        <div className="mb-8">
          <Logo size={36} />
          <p className="mt-3 text-muted-foreground">{t.appSubtitle}</p>
        </div>

        <ProgressIndicator currentStep={step - 2} totalSteps={totalSteps - 2} />

        <div className="surface-card p-6 sm:p-8 min-h-[400px] flex flex-col">
          <AnimatePresence mode="wait">
            {step === 0 && (
              <OnboardingStep key="step-0" direction={direction}>
                <div className="text-center mb-6">
                  <Globe className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h2 className="text-2xl font-display mb-2">{t.whereLocated}</h2>
                  <p className="text-muted-foreground">{t.localCuisine}</p>
                </div>
                <div className="relative mb-4">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder={t.searchCountry}
                    value={countrySearch}
                    onChange={(e) => setCountrySearch(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2 max-h-[250px] overflow-y-auto pr-2">
                  {filteredCountries.map((country) => (
                    <motion.button
                      key={country}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setPreferences(prev => ({ ...prev, country }))}
                      className={`p-3 rounded-xl border-2 transition-all duration-200 text-sm ${
                        preferences.country === country
                          ? 'border-primary bg-primary-soft text-primary font-medium'
                          : 'border-border bg-card hover:border-primary/50 text-foreground'
                      }`}
                    >
                      {country}
                    </motion.button>
                  ))}
                </div>
                {countrySearch && filteredCountries.length === 0 && (
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setPreferences(prev => ({ ...prev, country: countrySearch }))}
                    className={`mt-4 p-3 rounded-xl border-2 transition-all duration-200 ${
                      preferences.country === countrySearch
                        ? 'border-primary bg-primary-soft'
                        : 'border-dashed border-primary/50 hover:border-primary'
                    }`}
                  >
                    {t.useAsCountry.replace('my country', `"${countrySearch}"`)}
                  </motion.button>
                )}
              </OnboardingStep>
            )}

            {step === 1 && (
              <OnboardingStep key="step-1" direction={direction}>
                <div className="text-center mb-6">
                  <Languages className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h2 className="text-2xl font-display mb-2">{t.preferredLanguage}</h2>
                  <p className="text-muted-foreground">{t.mealsInLanguage}</p>
                </div>
                <div className="relative mb-4">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder={t.searchLanguage}
                    value={languageSearch}
                    onChange={(e) => setLanguageSearch(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2 max-h-[250px] overflow-y-auto pr-2">
                  {filteredLanguages.map((lang) => (
                    <motion.button
                      key={lang.code}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleLanguageSelect(lang.name)}
                      className={`p-3 rounded-xl border-2 transition-all duration-200 text-sm text-left ${
                        preferences.language === lang.name.split(' (')[0]
                          ? 'border-primary bg-primary-soft text-primary font-medium'
                          : 'border-border bg-card hover:border-primary/50 text-foreground'
                      }`}
                    >
                      {lang.name}
                    </motion.button>
                  ))}
                </div>
                {isTranslating && (
                  <div className="mt-4 text-center text-sm text-muted-foreground">
                    Loading translations...
                  </div>
                )}
                {languageSearch && filteredLanguages.length === 0 && (
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleLanguageSelect(languageSearch)}
                    className={`mt-4 p-3 rounded-xl border-2 transition-all duration-200 ${
                      preferences.language === languageSearch
                        ? 'border-primary bg-primary-soft'
                        : 'border-dashed border-primary/50 hover:border-primary'
                    }`}
                  >
                    {t.useAsLanguage.replace('my language', `"${languageSearch}"`)}
                  </motion.button>
                )}
              </OnboardingStep>
            )}

            {step === 2 && (
              <OnboardingStep key="step-2" direction={direction}>
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-display mb-2">{t.dailyCalorieGoal}</h2>
                  <p className="text-muted-foreground">{t.buildMealsTarget}</p>
                </div>
                <div className="flex flex-col items-center gap-6">
                  <div className="text-6xl font-display text-primary">
                    {preferences.calorieGoal}
                  </div>
                  <input
                    type="range"
                    min="1200"
                    max="3500"
                    step="100"
                    value={preferences.calorieGoal}
                    onChange={(e) => setPreferences(prev => ({ ...prev, calorieGoal: Number(e.target.value) }))}
                    className="w-full max-w-md h-3 bg-muted rounded-full appearance-none cursor-pointer accent-primary"
                  />
                  <div className="flex justify-between w-full max-w-md text-sm text-muted-foreground">
                    <span>1,200 {t.cal}</span>
                    <span>3,500 {t.cal}</span>
                  </div>
                </div>
              </OnboardingStep>
            )}

            {step === 3 && (
              <OnboardingStep key="step-3" direction={direction}>
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-display mb-2">{t.chooseDietStyle}</h2>
                  <p className="text-muted-foreground">{t.fitsLifestyle}</p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {dietOptions.map((diet) => (
                    <motion.button
                      key={diet.type}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setPreferences(prev => ({ ...prev, dietType: diet.type }))}
                      className={`p-4 rounded-2xl border-2 transition-all duration-200 text-left ${
                        preferences.dietType === diet.type
                          ? 'border-primary bg-primary-soft'
                          : 'border-border bg-card hover:border-primary/50'
                      }`}
                    >
                      <div className={`mb-2 ${preferences.dietType === diet.type ? 'text-primary' : 'text-muted-foreground'}`}>
                        {diet.icon}
                      </div>
                      <div className="font-medium text-foreground">{diet.label}</div>
                      <div className="text-xs text-muted-foreground mt-1">{diet.description}</div>
                    </motion.button>
                  ))}
                </div>
              </OnboardingStep>
            )}

            {step === 4 && (
              <OnboardingStep key="step-4" direction={direction}>
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-display mb-2">{t.howManyMeals}</h2>
                  <p className="text-muted-foreground">{t.planSchedule}</p>
                </div>
                <div className="flex justify-center gap-4">
                  {[2, 3, 4, 5].map((num) => (
                    <motion.button
                      key={num}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setPreferences(prev => ({ ...prev, mealsPerDay: num }))}
                      className={`w-20 h-20 rounded-2xl border-2 flex flex-col items-center justify-center transition-all duration-200 ${
                        preferences.mealsPerDay === num
                          ? 'border-primary bg-primary-soft'
                          : 'border-border bg-card hover:border-primary/50'
                      }`}
                    >
                      <span className="text-2xl font-display text-foreground">{num}</span>
                      <span className="text-xs text-muted-foreground">{t.meals}</span>
                    </motion.button>
                  ))}
                </div>
              </OnboardingStep>
            )}

            {step === 5 && (
              <OnboardingStep key="step-5" direction={direction}>
                <div className="text-center mb-8">
                  <div className="inline-flex items-center gap-2 text-muted-foreground mb-2">
                    <AlertCircle className="w-5 h-5" />
                    <span className="text-sm">{t.optional}</span>
                  </div>
                  <h2 className="text-2xl font-display mb-2">{t.anyAllergies}</h2>
                  <p className="text-muted-foreground">{t.excludeFromMeals}</p>
                </div>
                <div className="flex flex-wrap justify-center gap-3">
                  {allergyOptions.map((allergy) => (
                    <motion.button
                      key={allergy.key}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => toggleAllergy(allergy.key)}
                      className={`px-5 py-2.5 rounded-full border-2 transition-all duration-200 ${
                        preferences.allergies.includes(allergy.key)
                          ? 'border-accent bg-accent-soft text-accent'
                          : 'border-border bg-card text-foreground hover:border-accent/50'
                      }`}
                    >
                      {allergy.label}
                    </motion.button>
                  ))}
                </div>
              </OnboardingStep>
            )}
          </AnimatePresence>

          <div className="mt-auto pt-8 flex justify-between">
            <Button
              variant="ghost"
              onClick={prevStep}
              disabled={step === 2}
              className="gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              {t.back}
            </Button>
            <Button
              variant="accent"
              onClick={nextStep}
              disabled={!canProceed()}
              className="gap-2"
            >
              {step === totalSteps - 1 ? t.generatePlan : t.continue}
              {step < totalSteps - 1 && <ArrowRight className="w-4 h-4" />}
                          </Button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
