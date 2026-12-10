import { useEffect, useState } from 'react';
import { Loader2, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getBasketTips } from './ai';
import { ITEMS_BY_ID, MARKETS, basketByMarket, splitTotal, weekChange } from './data';
import { useApp } from './AppContext';

// On-demand tips from Gemini. Numbers come from the app; the model only phrases them.
export const BasketTips = () => {
  const { basket, area } = useApp();
  const [tips, setTips] = useState<string[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Tips go stale when the basket changes.
  const signature = JSON.stringify(basket);
  useEffect(() => {
    setTips(null);
    setError(null);
  }, [signature]);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const lines = Object.entries(basket)
        .filter(([id, qty]: [string, number]) => ITEMS_BY_ID[id] && qty > 0)
        .map(([id, qty]: [string, number]) => {
          const item = ITEMS_BY_ID[id];
          return {
            name: item.name,
            unit: item.unit,
            qty,
            prices: Object.fromEntries(MARKETS.map((m) => [m.short, item.quotes[m.id].price])),
            weekChange: weekChange(item),
          };
        });
      const totals = basketByMarket(basket).map((t) => ({ market: t.market.short, total: t.total }));
      const res = await getBasketTips({ area, lines, totals, splitTotal: splitTotal(basket) });
      setTips(res.tips);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong. Try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!tips) {
    return (
      <div>
        <Button variant="outline" onClick={load} disabled={loading} className="h-12 w-full rounded-2xl text-base font-semibold">
          {loading ? (
            <Loader2 className="mr-2 h-5 w-5 animate-spin" aria-hidden="true" />
          ) : (
            <Sparkles className="mr-2 h-5 w-5 text-primary" aria-hidden="true" />
          )}
          {loading ? 'Checking your basket…' : 'Get Sabi tips'}
        </Button>
        {error && (
          <p className="mt-2 text-sm text-destructive" role="alert">
            {error}
          </p>
        )}
      </div>
    );
  }

  return (
    <section className="space-y-2 rounded-2xl bg-card p-4 shadow-soft" aria-label="Sabi tips">
      <h2 className="flex items-center gap-2 text-lg">
        <Sparkles className="h-5 w-5 text-primary" aria-hidden="true" />
        Sabi tips
      </h2>
      <ul className="space-y-2">
        {tips.map((t, i) => (
          <li key={i} className="text-[15px] leading-snug">
            {t}
          </li>
        ))}
      </ul>
      <p className="text-xs text-muted-foreground">Based on recent prices from people near you. AI can make mistakes.</p>
    </section>
  );
};
