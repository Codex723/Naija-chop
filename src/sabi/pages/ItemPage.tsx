import { Link, useNavigate, useParams } from 'react-router-dom';
import { BadgeCheck, Clock, Users } from 'lucide-react';
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { DISTANCES, ITEMS_BY_ID, MARKETS, ago, cheapest, naira } from '../data';
import { useApp } from '../AppContext';
import { CategoryIcon, ChangeBadge, FreshnessDot, PageHeader } from '../ui';

const dayLabels = () =>
  Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    return i === 6 ? 'Today' : d.toLocaleDateString('en-NG', { weekday: 'short' });
  });

const ItemPage = () => {
  const { id = '' } = useParams();
  const navigate = useNavigate();
  const { area, basket, addToBasket } = useApp();
  const item = ITEMS_BY_ID[id];

  if (!item) {
    return (
      <>
        <PageHeader title="Item not found" back />
        <div className="px-4">
          <p className="text-muted-foreground">We no see this item. Try searching again.</p>
          <Link to="/" className="mt-4 inline-block font-semibold text-primary underline">
            Back to search
          </Link>
        </div>
      </>
    );
  }

  const best = cheapest(item);
  const ranked = [...MARKETS].sort((a, b) => item.quotes[a.id].price - item.quotes[b.id].price);
  const confirms = MARKETS.reduce((s, m) => s + item.quotes[m.id].confirms, 0);
  const labels = dayLabels();
  const chartData = item.history.map((price, i) => ({ day: labels[i], price }));
  const inBasket = basket[item.id] ?? 0;

  return (
    <>
      <PageHeader title={item.name} back />
      <div className="space-y-5 px-4 pb-4">
        <section className="rounded-3xl bg-primary p-5 text-primary-foreground shadow-lift">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold opacity-90">Cheapest right now</p>
            <ChangeBadge item={item} />
          </div>
          <p className="mt-2 text-5xl font-extrabold tabular-nums">
            {naira(best.quote.price)}
            <span className="ml-2 text-base font-medium opacity-90">per {item.unit}</span>
          </p>
          <p className="mt-3 text-sm opacity-95">
            at {best.market.name} · {ago(best.quote.hoursAgo)}
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg">Price by market</h2>
          {ranked.map((m, idx) => {
            const q = item.quotes[m.id];
            const isBest = idx === 0;
            return (
              <div
                key={m.id}
                className={cn(
                  'flex min-h-[64px] items-center gap-3 rounded-2xl p-3',
                  isBest ? 'bg-primary-soft ring-2 ring-primary' : 'bg-card shadow-soft',
                )}
              >
                <CategoryIcon category={item.category} className={isBest ? 'bg-card' : ''} />
                <div className="min-w-0 flex-1">
                  <p className="flex items-center gap-2 font-semibold">
                    {m.name}
                    {isBest && (
                      <span className="rounded-full bg-primary px-2 py-0.5 text-xs font-bold text-primary-foreground">Cheapest</span>
                    )}
                  </p>
                  <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <FreshnessDot hours={q.hoursAgo} />
                    {ago(q.hoursAgo)} · {DISTANCES[area][m.id].toFixed(1)} km
                  </p>
                </div>
                <p className="text-xl font-extrabold tabular-nums">{naira(q.price)}</p>
              </div>
            );
          })}
        </section>

        <section className="rounded-2xl bg-card p-4 shadow-soft">
          <h2 className="mb-3 text-lg">Last 7 days</h2>
          <div className="h-44" role="img" aria-label={`Cheapest price of ${item.name} over the last 7 days, now ${naira(best.quote.price)}`}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
                <CartesianGrid vertical={false} stroke="hsl(var(--border))" />
                <XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
                <YAxis
                  width={48}
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }}
                  domain={[(min: number) => Math.floor(min - 50), (max: number) => Math.ceil(max + 50)]}
                  tickFormatter={(v: number) => `₦${v}`}
                />
                <Tooltip formatter={(v) => [naira(Number(v)), 'Cheapest']} />
                <Line type="monotone" dataKey="price" stroke="hsl(var(--primary))" strokeWidth={3} dot={{ r: 3 }} activeDot={{ r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="space-y-3 rounded-2xl bg-card p-4 shadow-soft">
          <p className="flex items-center gap-2 text-sm">
            <Users className="h-4 w-4 text-primary" aria-hidden="true" />
            {confirms} people confirmed this week
          </p>
          <p className="flex items-center gap-2 text-sm">
            <BadgeCheck className="h-4 w-4 text-primary" aria-hidden="true" />
            Verified by 3 or more neighbours at {best.market.short}
          </p>
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" aria-hidden="true" />
            Prices expire after 7 days
          </p>
        </section>

        <div className="space-y-2">
          <Button
            size="lg"
            className="h-14 w-full rounded-2xl text-base font-bold"
            onClick={() => {
              addToBasket(item.id);
              toast.success(`${item.name} don enter your basket`);
            }}
          >
            {inBasket > 0 ? `Add one more (${inBasket} in basket)` : 'Add to basket'}
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="h-14 w-full rounded-2xl text-base font-semibold"
            onClick={() => navigate(`/contribute?item=${item.id}`)}
          >
            I saw a different price
          </Button>
        </div>
      </div>
    </>
  );
};

export default ItemPage;
