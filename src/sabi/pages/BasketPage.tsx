import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, Share2, ShoppingBasket, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { ITEMS, ITEMS_BY_ID, basketByMarket, naira, quantityLabel } from '../data';
import { useApp } from '../AppContext';
import { CategoryIcon, PageHeader } from '../ui';
import { AiListBuilder } from '../AiListBuilder';
import { BasketTips } from '../BasketTips';

const Stepper = ({ qty, label, onChange }: { qty: number; label: string; onChange: (n: number) => void }) => (
  <div className="flex items-center gap-1">
    <button
      onClick={() => onChange(qty - 1)}
      aria-label={qty === 1 ? `Remove ${label}` : `Less ${label}`}
      className="flex h-11 w-11 items-center justify-center rounded-full bg-muted hover:bg-border"
    >
      {qty === 1 ? <Trash2 className="h-4 w-4" /> : <Minus className="h-4 w-4" />}
    </button>
    <span className="w-7 text-center font-bold tabular-nums" aria-live="polite">
      {qty}
    </span>
    <button
      onClick={() => onChange(qty + 1)}
      aria-label={`More ${label}`}
      className="flex h-11 w-11 items-center justify-center rounded-full bg-primary-soft text-primary hover:bg-primary/20"
    >
      <Plus className="h-4 w-4" />
    </button>
  </div>
);

const BasketPage = () => {
  const { basket, setQty } = useApp();

  const totals = useMemo(() => basketByMarket(basket), [basket]);
  const ids = Object.keys(basket).filter((id) => ITEMS_BY_ID[id]);
  const ranked = [...totals].sort((a, b) => a.total - b.total);
  const best = ranked[0];
  const priciest = ranked[ranked.length - 1];
  const savings = priciest.total - best.total;
  const missing = ITEMS.filter((i) => !basket[i.id]);

  if (ids.length === 0) {
    return (
      <>
        <PageHeader title="Your basket" />
        <div className="space-y-4 px-4">
          <AiListBuilder />
          <div className="flex flex-col items-center rounded-3xl bg-card p-8 text-center shadow-soft">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-primary-soft text-primary">
              <ShoppingBasket className="h-8 w-8" aria-hidden="true" />
            </span>
            <h2 className="mt-4 text-xl">Your basket dey empty</h2>
            <p className="mt-1 text-muted-foreground">Add what you need and we go show you the cheapest market.</p>
            <Link to="/" className="mt-5 inline-flex min-h-[48px] items-center rounded-full bg-primary px-6 font-bold text-primary-foreground">
              Find prices
            </Link>
          </div>
        </div>
      </>
    );
  }

  const share = () => {
    const lines = best.lines.map((l) => `• ${l.item.name}, ${quantityLabel(l.item, l.qty)}`).join('\n');
    const text =
      `My SabiPrice shopping list\n${lines}\n\n` +
      `Cheapest: ${best.market.name}, about ${naira(best.total)}` +
      (savings > 0 ? ` (save ${naira(savings)})` : '') +
      `\nKnow the price before you leave the house.`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  };

  return (
    <>
      <PageHeader title="Your basket" />
      <div className="space-y-5 px-4 pb-4">
        <AiListBuilder />

        {/* The wow moment: same list, three markets */}
        <section aria-label="Basket total by market" className="space-y-3">
          <div className="grid grid-cols-3 gap-2">
            {totals.map((t) => {
              const isBest = t.market.id === best.market.id;
              return (
                <div
                  key={t.market.id}
                  className={cn(
                    'relative flex flex-col items-center rounded-2xl px-2 pb-4 pt-6 text-center',
                    isBest ? 'bg-primary text-primary-foreground shadow-lift' : 'bg-card shadow-soft',
                  )}
                >
                  {isBest && (
                    <span className="absolute -top-2.5 rounded-full bg-accent px-2.5 py-0.5 text-xs font-extrabold text-accent-foreground">
                      Cheapest
                    </span>
                  )}
                  <p className={cn('text-sm font-semibold', !isBest && 'text-muted-foreground')}>{t.market.short}</p>
                  <p className="mt-1 text-xl font-extrabold tabular-nums">{naira(t.total)}</p>
                </div>
              );
            })}
          </div>

          {savings > 0 && (
            <div className="flex items-center gap-3 rounded-2xl bg-accent px-4 py-3 text-accent-foreground">
              <span className="text-2xl" aria-hidden="true">
                ↓
              </span>
              <div>
                <p className="font-extrabold">
                  Shop at {best.market.short} and save {naira(savings)}
                </p>
                <p className="text-sm">Compared with {priciest.market.short}, for the same list.</p>
              </div>
            </div>
          )}

          <Accordion type="single" collapsible className="rounded-2xl bg-card px-4 shadow-soft">
            {ranked.map((t) => (
              <AccordionItem key={t.market.id} value={t.market.id} className="last:border-b-0">
                <AccordionTrigger className="min-h-[52px] py-3 text-base font-semibold hover:no-underline">
                  <span className="flex flex-1 items-center justify-between pr-3">
                    {t.market.name}
                    <span className="font-extrabold tabular-nums">{naira(t.total)}</span>
                  </span>
                </AccordionTrigger>
                <AccordionContent>
                  <ul className="space-y-2 text-sm">
                    {t.lines.map((l) => (
                      <li key={l.item.id} className="flex justify-between">
                        <span>
                          {l.item.name} · {quantityLabel(l.item, l.qty)}
                        </span>
                        <span className="font-semibold tabular-nums">{naira(l.total)}</span>
                      </li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <BasketTips />
        </section>

        <section className="space-y-2">
          <h2 className="text-lg">Your list</h2>
          {ids.map((id) => {
            const item = ITEMS_BY_ID[id];
            return (
              <div key={id} className="flex items-center gap-3 rounded-2xl bg-card p-3 shadow-soft">
                <CategoryIcon category={item.category} />
                <div className="min-w-0 flex-1">
                  <Link to={`/item/${id}`} className="block truncate font-semibold">
                    {item.name}
                  </Link>
                  <p className="text-sm text-muted-foreground">{item.unit}</p>
                </div>
                <Stepper qty={basket[id]} label={item.name} onChange={(n) => setQty(id, n)} />
              </div>
            );
          })}
        </section>

        {missing.length > 0 && (
          <section className="space-y-2">
            <h2 className="text-lg">Add more</h2>
            <div className="flex flex-wrap gap-2">
              {missing.map((i) => (
                <button
                  key={i.id}
                  onClick={() => setQty(i.id, 1)}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-primary-soft px-4 text-sm font-semibold text-primary"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  {i.name}
                </button>
              ))}
            </div>
          </section>
        )}

        <div className="space-y-2 pt-1">
          <Button
            size="lg"
            className="h-14 w-full rounded-2xl text-base font-bold"
            onClick={() => toast.success(`Head to ${best.market.name}. Your list should cost about ${naira(best.total)}.`)}
          >
            Start shopping
          </Button>
          <Button variant="outline" size="lg" className="h-14 w-full rounded-2xl text-base font-semibold" onClick={share}>
            <Share2 className="mr-2 h-5 w-5" aria-hidden="true" />
            Share list on WhatsApp
          </Button>
        </div>
      </div>
    </>
  );
};

export default BasketPage;
