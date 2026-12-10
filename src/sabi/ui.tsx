import { Link, NavLink, Navigate, Outlet, useNavigate } from 'react-router-dom';
import { ArrowLeft, Carrot, Droplet, Egg, Flame, Plus, Search, ShoppingBasket, Smartphone, User, Wheat, type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { freshness, naira, weekChange, type Category, type Item } from './data';
import { useApp } from './AppContext';
import type { ReactNode } from 'react';

/* ---------- Logo: price tag with a location pin inside ---------- */
export const Logo = ({ size = 32 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <path
      d="M4 6a2 2 0 0 1 2-2h9.2a2 2 0 0 1 1.4.6l10.8 10.8a2 2 0 0 1 0 2.8l-8.2 8.2a2 2 0 0 1-2.8 0L4.6 16.6A2 2 0 0 1 4 15.2V6z"
      fill="hsl(var(--primary))"
    />
    <path d="M11 6.8a3.6 3.6 0 0 1 3.6 3.6c0 2.6-3.6 6-3.6 6s-3.6-3.4-3.6-6A3.6 3.6 0 0 1 11 6.8z" fill="#fff" />
    <circle cx="11" cy="10.4" r="1.4" fill="hsl(var(--primary))" />
  </svg>
);

export const Wordmark = () => (
  <span className="flex items-center gap-2 text-xl font-extrabold tracking-tight">
    <Logo />
    SabiPrice
  </span>
);

/* ---------- Category icons ---------- */
const CATEGORY_ICONS: Record<Category, LucideIcon> = {
  Grains: Wheat,
  Vegetables: Carrot,
  'Oil & Spices': Droplet,
  Protein: Egg,
  'Cooking Gas': Flame,
  Data: Smartphone,
};

export const CategoryIcon = ({ category, className }: { category: Category; className?: string }) => {
  const Icon = CATEGORY_ICONS[category];
  return (
    <span className={cn('flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary', className)}>
      <Icon className="h-5 w-5" aria-hidden="true" />
    </span>
  );
};

/* ---------- Freshness dot: green < 24h, amber 1-3 days, grey 4-7 days ---------- */
const DOT: Record<ReturnType<typeof freshness>, { cls: string; label: string }> = {
  fresh: { cls: 'bg-primary', label: 'Fresh price' },
  aging: { cls: 'bg-accent', label: 'Price is a few days old' },
  old: { cls: 'bg-muted-foreground/50', label: 'Price is getting old' },
};

export const FreshnessDot = ({ hours }: { hours: number }) => {
  const d = DOT[freshness(hours)];
  return (
    <span className="inline-flex items-center" title={d.label}>
      <span className={cn('h-2.5 w-2.5 rounded-full', d.cls)} />
      <span className="sr-only">{d.label}</span>
    </span>
  );
};

/* ---------- Weekly change badge: amber = drop, red = rise ---------- */
export const ChangeBadge = ({ item, className }: { item: Item; className?: string }) => {
  const change = weekChange(item);
  if (change === 0) return null;
  const down = change < 0;
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2 py-0.5 text-xs font-bold tabular-nums',
        down ? 'bg-accent text-accent-foreground' : 'bg-destructive/10 text-destructive',
        className,
      )}
    >
      <span aria-hidden="true">{down ? '↓' : '↑'}</span>
      <span className="sr-only">{down ? 'Dropped' : 'Rose'}</span>
      &nbsp;{naira(Math.abs(change))}
    </span>
  );
};

export const MarketBadge = ({ name, className }: { name: string; className?: string }) => (
  <span className={cn('inline-flex items-center rounded-full bg-primary-soft px-2.5 py-0.5 text-xs font-semibold text-primary', className)}>
    {name}
  </span>
);

export const PageHeader = ({ title, back, right }: { title: string; back?: boolean; right?: ReactNode }) => {
  const navigate = useNavigate();
  return (
    <header className="sticky top-0 z-20 flex h-14 items-center gap-2 bg-background/90 px-4 backdrop-blur">
      {back && (
        <button
          onClick={() => navigate(-1)}
          className="-ml-2 flex h-11 w-11 items-center justify-center rounded-full hover:bg-muted"
          aria-label="Go back"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
      )}
      <h1 className="flex-1 truncate text-lg">{title}</h1>
      {right}
    </header>
  );
};

/* ---------- App shell with bottom tab bar ---------- */
const TabLink = ({ to, label, icon: Icon, badge, end }: { to: string; label: string; icon: LucideIcon; badge?: number; end?: boolean }) => (
  <NavLink
    to={to}
    end={end}
    className={({ isActive }) =>
      cn(
        'relative flex min-h-[56px] flex-col items-center justify-center gap-0.5 text-xs font-semibold transition-colors',
        isActive ? 'text-primary' : 'text-muted-foreground',
      )
    }
  >
    <Icon className="h-6 w-6" aria-hidden="true" />
    {label}
    {!!badge && (
      <span className="absolute right-[26%] top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-bold text-accent-foreground">
        {badge}
      </span>
    )}
  </NavLink>
);

export const Shell = () => {
  const { onboarded, basketCount } = useApp();
  if (!onboarded) return <Navigate to="/welcome" replace />;

  return (
    <div className="flex min-h-screen justify-center bg-muted/60">
      <div className="relative flex min-h-screen w-full max-w-md flex-col bg-background shadow-lift">
        <main className="flex-1 pb-28">
          <Outlet />
        </main>
        <nav
          aria-label="Main"
          className="pb-safe fixed bottom-0 left-1/2 z-30 grid w-full max-w-md -translate-x-1/2 grid-cols-4 items-end border-t bg-card/95 px-2 backdrop-blur"
        >
          <TabLink to="/" end label="Search" icon={Search} />
          <TabLink to="/basket" label="Basket" icon={ShoppingBasket} badge={basketCount} />
          <Link
            to="/contribute"
            className="flex min-h-[56px] flex-col items-center justify-center gap-0.5 text-xs font-semibold text-primary"
          >
            <span className="-mt-6 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lift ring-4 ring-background">
              <Plus className="h-7 w-7" aria-hidden="true" />
            </span>
            Share price
          </Link>
          <TabLink to="/profile" label="Profile" icon={User} />
        </nav>
      </div>
    </div>
  );
};
