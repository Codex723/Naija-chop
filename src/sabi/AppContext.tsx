import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { DEFAULT_BASKET, SEED_CONTRIBUTIONS, type Area, type Contribution } from './data';

const STORAGE_KEY = 'sabiprice:v1';

interface Persisted {
  onboarded: boolean;
  area: Area;
  basket: Record<string, number>;
  contributions: Contribution[];
}

const defaults: Persisted = {
  onboarded: false,
  area: 'Wuse',
  basket: DEFAULT_BASKET, // demo seed so the Basket screen is never empty on first open
  contributions: SEED_CONTRIBUTIONS,
};

const load = (): Persisted => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return { ...defaults, ...JSON.parse(raw) };
  } catch {
    // storage unavailable or corrupted: fall back to defaults
  }
  return defaults;
};

interface AppState extends Persisted {
  points: number;
  basketCount: number;
  setArea: (area: Area) => void;
  finishOnboarding: (area: Area) => void;
  setQty: (itemId: string, qty: number) => void;
  addToBasket: (itemId: string) => void;
  replaceBasket: (basket: Record<string, number>) => void;
  addContribution: (c: Omit<Contribution, 'id' | 'at' | 'status' | 'points'>) => void;
}

const Ctx = createContext<AppState | null>(null);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [state, setState] = useState<Persisted>(load);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore write failures
    }
  }, [state]);

  const setArea = useCallback((area: Area) => setState((s) => ({ ...s, area })), []);
  const finishOnboarding = useCallback((area: Area) => setState((s) => ({ ...s, area, onboarded: true })), []);

  const setQty = useCallback((itemId: string, qty: number) => {
    setState((s) => {
      const basket = { ...s.basket };
      if (qty <= 0) delete basket[itemId];
      else basket[itemId] = qty;
      return { ...s, basket };
    });
  }, []);

  const replaceBasket = useCallback((basket: Record<string, number>) => setState((s) => ({ ...s, basket })), []);

  const addToBasket = useCallback((itemId: string) => {
    setState((s) => ({ ...s, basket: { ...s.basket, [itemId]: (s.basket[itemId] ?? 0) + 1 } }));
  }, []);

  const addContribution = useCallback<AppState['addContribution']>((c) => {
    setState((s) => ({
      ...s,
      contributions: [
        { ...c, id: `c${Date.now()}`, at: Date.now(), status: 'pending', points: 10 },
        ...s.contributions,
      ],
    }));
  }, []);

  const value = useMemo<AppState>(
    () => ({
      ...state,
      points: state.contributions.reduce((sum, c) => sum + c.points, 0),
      basketCount: Object.keys(state.basket).length,
      setArea,
      finishOnboarding,
      setQty,
      addToBasket,
      replaceBasket,
      addContribution,
    }),
    [state, setArea, finishOnboarding, setQty, addToBasket, replaceBasket, addContribution],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
};

export const useApp = () => {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
};
