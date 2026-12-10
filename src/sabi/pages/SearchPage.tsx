import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, MapPin, Search as SearchIcon } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import { AREAS, CATEGORIES, DISTANCES, ITEMS, ago, cheapest, naira, type Category, type Item } from '../data';
import { useApp } from '../AppContext';
import { CategoryIcon, ChangeBadge, FreshnessDot, Wordmark } from '../ui';

const PopularCard = ({ item }: { item: Item }) => {
  const best = cheapest(item);
  return (
    <Link
      to={`/item/${item.id}`}
      className="flex w-44 shrink-0 flex-col gap-3 rounded-2xl bg-card p-4 shadow-soft"
    >
      <div className="flex items-start justify-between">
        <CategoryIcon category={item.category} />
        <ChangeBadge item={item} />
      </div>
      <div>
        <p className="font-semibold leading-tight">{item.name}</p>
        <p className="mt-1 text-2xl font-extrabold tabular-nums">
          {naira(best.quote.price)}
          <span className="ml-1 text-xs font-medium text-muted-foreground">/{item.unit}</span>
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          {best.market.short} · {ago(best.quote.hoursAgo)}
        </p>
      </div>
    </Link>
  );
};

const PriceRow = ({ item, distance }: { item: Item; distance: number }) => {
  const best = cheapest(item);
  return (
    <Link to={`/item/${item.id}`} className="flex min-h-[64px] items-center gap-3 rounded-2xl bg-card p-3 shadow-soft">
      <CategoryIcon category={item.category} />
      <div className="min-w-0 flex-1">
        <p className="truncate font-semibold">{item.name}</p>
        <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <FreshnessDot hours={best.quote.hoursAgo} />
          <span className="truncate">
            {best.market.name} · {distance.toFixed(1)} km
          </span>
        </p>
      </div>
      <div className="text-right">
        <p className="text-lg font-extrabold tabular-nums">{naira(best.quote.price)}</p>
        <p className="text-xs text-muted-foreground">per {item.unit}</p>
      </div>
    </Link>
  );
};

const SearchPage = () => {
  const { area, setArea } = useApp();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<Category | null>(null);

  const q = query.trim().toLowerCase();
  const searching = q.length > 0 || category !== null;

  const results = useMemo(
    () => ITEMS.filter((i) => (!category || i.category === category) && i.name.toLowerCase().includes(q)),
    [q, category],
  );

  const distanceOf = (item: Item) => DISTANCES[area][cheapest(item).market.id];
  const nearby = useMemo(
    () => [...ITEMS].sort((a, b) => distanceOf(a) - distanceOf(b)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [area],
  );
  const popular = ITEMS.filter((i) => i.popular);

  return (
    <div className="space-y-6 px-4 pb-4">
      <header className="flex h-14 items-center justify-between">
        <Wordmark />
        <DropdownMenu>
          <DropdownMenuTrigger className="flex min-h-[44px] items-center gap-1.5 rounded-full bg-primary-soft px-3.5 text-sm font-semibold text-primary">
            <MapPin className="h-4 w-4" aria-hidden="true" />
            Abuja · {area}
            <ChevronDown className="h-4 w-4" aria-hidden="true" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {AREAS.map((a) => (
              <DropdownMenuItem key={a} onSelect={() => setArea(a)} className="min-h-[44px] text-base">
                {a}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </header>

      <div>
        <h2 className="mb-3 text-2xl leading-tight">What you wan buy today?</h2>
        <div className="relative">
          <SearchIcon className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            type="search"
            placeholder="Search rice, beans, tomatoes, gas, data…"
            aria-label="Search for an item"
            className="h-14 w-full rounded-2xl border bg-card pl-12 pr-4 text-base shadow-soft placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        </div>
      </div>

      <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none]" role="group" aria-label="Categories">
        {CATEGORIES.map((c) => {
          const active = category === c;
          return (
            <button
              key={c}
              onClick={() => setCategory(active ? null : c)}
              aria-pressed={active}
              className={cn(
                'min-h-[44px] shrink-0 rounded-full px-4 text-sm font-semibold transition-colors',
                active ? 'bg-primary text-primary-foreground' : 'bg-primary-soft text-primary',
              )}
            >
              {c}
            </button>
          );
        })}
      </div>

      {searching ? (
        <section className="space-y-3" aria-live="polite">
          <h3 className="text-lg">
            {results.length} {results.length === 1 ? 'price' : 'prices'} found
          </h3>
          {results.length > 0 ? (
            results.map((i) => <PriceRow key={i.id} item={i} distance={distanceOf(i)} />)
          ) : (
            <div className="rounded-2xl bg-card p-6 text-center shadow-soft">
              <p className="font-semibold">No price for “{query.trim() || category}” yet.</p>
              <p className="mt-1 text-sm text-muted-foreground">Abeg be the first to share what you see.</p>
              <Link
                to="/contribute"
                className="mt-4 inline-flex min-h-[44px] items-center rounded-full bg-primary px-5 font-semibold text-primary-foreground"
              >
                Share a price
              </Link>
            </div>
          )}
        </section>
      ) : (
        <>
          <section className="space-y-3">
            <h3 className="text-lg">Popular today</h3>
            <div className="-mx-4 flex gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none]">
              {popular.map((i) => (
                <PopularCard key={i.id} item={i} />
              ))}
            </div>
          </section>

          <section className="space-y-3">
            <div className="flex items-baseline justify-between">
              <h3 className="text-lg">Prices near you</h3>
              <p className="text-sm text-muted-foreground">See wetin people dey pay</p>
            </div>
            {nearby.map((i) => (
              <PriceRow key={i.id} item={i} distance={distanceOf(i)} />
            ))}
          </section>
        </>
      )}
    </div>
  );
};

export default SearchPage;
