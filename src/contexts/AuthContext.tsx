import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, Session } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';
import { UserPreferences } from '@/types/meal';

interface Profile {
  id: string;
  user_id: string;
  country: string;
  language: string;
  dietary_preferences: any;
  meal_plan: any;
}

interface AuthContextType {
  user: User | null;
  session: Session | null;
  profile: Profile | null;
  preferences: UserPreferences | null;
  isLoading: boolean;
  signUp: (email: string, password: string, details: Record<string, string>) => Promise<{ error: Error | null }>;
  signIn: (email: string, password: string) => Promise<{ error: Error | null }>;
  signInWithGoogle: () => Promise<{ error: Error | null }>;
  signOut: () => Promise<void>;
  savePreferences: (prefs: UserPreferences) => Promise<void>;
  saveMealPlan: (plan: any) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [preferences, setPreferences] = useState<UserPreferences | null>(null);
  const [isRestoring, setIsRestoring] = useState(true);
  const [profileLoadedFor, setProfileLoadedFor] = useState<string | null>(null);
  // Also "loading" while a signed-in user's profile is still on its way,
  // so returning users don't see onboarding flash up.
  const isLoading = isRestoring || (!!user && profileLoadedFor !== user.id);

  const fetchProfile = async (userId: string) => {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('user_id', userId)
      .maybeSingle();

    if (error) {
      console.error('Error fetching profile:', error);
      setProfileLoadedFor(userId);
      return null;
    }

    if (data) {
      setProfile(data);
      // Convert to UserPreferences format
      const dietaryPrefs = data.dietary_preferences as Record<string, any> | null;
      const prefs: UserPreferences = {
        country: data.country,
        language: data.language,
        calorieGoal: dietaryPrefs?.calorieGoal || 2000,
        dietType: dietaryPrefs?.dietType || 'balanced',
        mealsPerDay: dietaryPrefs?.mealsPerDay || 3,
        allergies: dietaryPrefs?.allergies || [],
        excludedIngredients: dietaryPrefs?.excludedIngredients || [],
      };
      setPreferences(prefs);
    }

    setProfileLoadedFor(userId);
    return data;
  };

  useEffect(() => {
    // Keep state in sync with auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setSession(session);
        setUser(session?.user ?? null);
        
        if (session?.user) {
          setTimeout(() => {
            fetchProfile(session.user.id);
          }, 0);
        } else {
          setProfile(null);
          setPreferences(null);
          setProfileLoadedFor(null);
        }
      }
    );

    // Restore an existing session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      
      if (session?.user) {
        fetchProfile(session.user.id).finally(() => {
          setIsRestoring(false);
        });
      } else {
        setIsRestoring(false);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const signUp = async (email: string, password: string, details: Record<string, string>) => {
    const redirectUrl = `${window.location.origin}/`;
    
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: redirectUrl,
        data: details,
      },
    });
    
    return { error: error ? new Error(error.message) : null };
  };

  const signIn = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    
    return { error: error ? new Error(error.message) : null };
  };

  const signInWithGoogle = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        // Come back to /auth so a cancelled or failed sign-in can be explained there.
        redirectTo: `${window.location.origin}/auth`,
        queryParams: { prompt: 'select_account' },
      },
    });
    
    return { error: error ? new Error(error.message) : null };
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setSession(null);
    setProfile(null);
    setPreferences(null);
  };

  const savePreferences = async (prefs: UserPreferences) => {
    if (!user) return;

    const profileData = {
      user_id: user.id,
      country: prefs.country,
      language: prefs.language,
      dietary_preferences: {
        calorieGoal: prefs.calorieGoal,
        dietType: prefs.dietType,
        mealsPerDay: prefs.mealsPerDay,
        allergies: prefs.allergies,
        excludedIngredients: prefs.excludedIngredients,
      },
    };

    const { error } = await supabase
      .from('profiles')
      .upsert(profileData, { onConflict: 'user_id' });

    if (error) {
      console.error('Error saving preferences:', error);
      throw error;
    }

    setPreferences(prefs);
    await fetchProfile(user.id);
  };

  const saveMealPlan = async (plan: any) => {
    if (!user) return;

    const { error } = await supabase
      .from('profiles')
      .update({ meal_plan: plan })
      .eq('user_id', user.id);

    if (error) {
      console.error('Error saving meal plan:', error);
      throw error;
    }
  };

  return (
    <AuthContext.Provider value={{
      user,
      session,
      profile,
      preferences,
      isLoading,
      signUp,
      signIn,
      signInWithGoogle,
      signOut,
      savePreferences,
      saveMealPlan,
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
