import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Onboarding } from '@/components/onboarding/Onboarding';
import { Dashboard } from '@/components/dashboard/Dashboard';
import { UserPreferences } from '@/types/meal';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { Loader2 } from 'lucide-react';
import { Landing } from '@/components/landing/Landing';

const Index = () => {
  const { user, preferences: savedPreferences, isLoading, savePreferences } = useAuth();
  const { setLanguage } = useLanguage();
  const [preferences, setPreferences] = useState<UserPreferences | null>(null);
  const [showDashboard, setShowDashboard] = useState(false);

  // Load saved preferences when user is authenticated
  useEffect(() => {
    if (savedPreferences) {
      setPreferences({ ...savedPreferences, country: 'Nigeria', language: 'English' });
      setLanguage('English');
      setShowDashboard(true);
    }
  }, [savedPreferences, setLanguage]);

  const handleOnboardingComplete = async (prefs: UserPreferences) => {
    setPreferences(prefs);
    setShowDashboard(true);
    
    // Save preferences to Supabase
    try {
      await savePreferences(prefs);
    } catch (error) {
      console.error('Failed to save preferences:', error);
    }
  };

  const handleEditPreferences = () => {
    setShowDashboard(false);
  };

  if (isLoading || (savedPreferences && !preferences)) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col items-center gap-4"
        >
          <Loader2 className="w-10 h-10 animate-spin text-primary" />
          <p className="text-muted-foreground">Loading...</p>
        </motion.div>
      </div>
    );
  }

  // Signed-out visitors see the landing page; sign-in lives at /auth.
  if (!user) {
    return <Landing />;
  }

  return (
    <AnimatePresence mode="wait">
      {!showDashboard ? (
        <motion.div
          key="onboarding"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <Onboarding onComplete={handleOnboardingComplete} />
        </motion.div>
      ) : preferences ? (
        <motion.div
          key="dashboard"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <Dashboard preferences={preferences} onEditPreferences={handleEditPreferences} />
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
};

export default Index;
