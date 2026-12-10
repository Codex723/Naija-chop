// Seed data for the SabiPrice MVP (Abuja). Replace with Supabase queries later.

export type MarketId = 'wuse' | 'garki' | 'utako';

export interface Market {
  id: MarketId;
  name: string;
  short: string;
}

export const MARKETS: Market[] = [
  { id: 'wuse', name: 'Wuse Market', short: 'Wuse' },
  { id: 'garki', name: 'Garki Model Market', short: 'Garki' },
  { id: 'utako', name: 'Utako Market', short: 'Utako' },
];

export const MARKETS_BY_ID = Object.fromEntries(MARKETS.map((m) => [m.id, m])) as Record<MarketId, Market>;

export const CATEGORIES = ['Grains', 'Vegetables', 'Oil & Spices', 'Protein', 'Cooking Gas', 'Data'] as const;
export type Category = (typeof CATEGORIES)[number];

export interface Quote {
  price: number;
  hoursAgo: number;
  confirms: number;
}

export interface Item {
  id: string;
  name: string;
  unit: string; // singular noun used in "per derica", "2 derica"
  category: Category;
  popular?: boolean;
  history: number[]; // cheapest price, oldest to newest, 7 days
  quotes: Record<MarketId, Quote>;
}

export const ITEMS: Item[] = [
  {
    id: 'rice', name: 'Local rice', unit: 'derica', category: 'Grains', popular: true,
    history: [1700, 1650, 1600, 1550, 1500, 1450, 1400],
    quotes: {
      wuse: { price: 1500, hoursAgo: 5, confirms: 8 },
      garki: { price: 1400, hoursAgo: 3, confirms: 12 },
      utako: { price: 1450, hoursAgo: 26, confirms: 4 },
    },
  },
  {
    id: 'tomatoes', name: 'Tomatoes', unit: 'basket', category: 'Vegetables', popular: true,
    history: [3600, 3700, 3800, 3900, 4100, 4200, 4000],
    quotes: {
      wuse: { price: 4500, hoursAgo: 2, confirms: 9 },
      garki: { price: 4000, hoursAgo: 6, confirms: 7 },
      utako: { price: 4300, hoursAgo: 30, confirms: 3 },
    },
  },
  {
    id: 'oil', name: 'Vegetable oil', unit: 'litre', category: 'Oil & Spices', popular: true,
    history: [3100, 3100, 3050, 3000, 3000, 2950, 2900],
    quotes: {
      wuse: { price: 3200, hoursAgo: 8, confirms: 6 },
      garki: { price: 2900, hoursAgo: 4, confirms: 10 },
      utako: { price: 3100, hoursAgo: 52, confirms: 2 },
    },
  },
  {
    id: 'beans', name: 'Beans (brown)', unit: 'derica', category: 'Grains',
    history: [950, 950, 1000, 1000, 950, 900, 900],
    quotes: {
      wuse: { price: 1100, hoursAgo: 12, confirms: 5 },
      garki: { price: 900, hoursAgo: 9, confirms: 8 },
      utako: { price: 900, hoursAgo: 40, confirms: 3 },
    },
  },
  {
    id: 'garri', name: 'Garri (white)', unit: 'derica', category: 'Grains',
    history: [800, 800, 780, 780, 760, 750, 750],
    quotes: {
      wuse: { price: 800, hoursAgo: 20, confirms: 4 },
      garki: { price: 750, hoursAgo: 7, confirms: 6 },
      utako: { price: 780, hoursAgo: 75, confirms: 2 },
    },
  },
  {
    id: 'onions', name: 'Onions', unit: 'mudu', category: 'Vegetables',
    history: [1000, 1000, 1050, 1050, 1100, 1100, 1100],
    quotes: {
      wuse: { price: 1200, hoursAgo: 10, confirms: 5 },
      garki: { price: 1100, hoursAgo: 14, confirms: 4 },
      utako: { price: 1250, hoursAgo: 28, confirms: 3 },
    },
  },
  {
    id: 'eggs', name: 'Eggs', unit: 'crate', category: 'Protein', popular: true,
    history: [5300, 5200, 5200, 5100, 5000, 4900, 4900],
    quotes: {
      wuse: { price: 5200, hoursAgo: 6, confirms: 7 },
      garki: { price: 4900, hoursAgo: 2, confirms: 11 },
      utako: { price: 5100, hoursAgo: 22, confirms: 4 },
    },
  },
  {
    id: 'gas', name: 'Cooking gas', unit: 'kg', category: 'Cooking Gas',
    history: [1400, 1400, 1450, 1450, 1450, 1400, 1400],
    quotes: {
      wuse: { price: 1450, hoursAgo: 15, confirms: 6 },
      garki: { price: 1400, hoursAgo: 11, confirms: 9 },
      utako: { price: 1500, hoursAgo: 60, confirms: 2 },
    },
  },
  {
    id: 'data', name: 'MTN data', unit: 'GB', category: 'Data',
    history: [600, 600, 600, 600, 600, 600, 600],
    quotes: {
      wuse: { price: 620, hoursAgo: 4, confirms: 5 },
      garki: { price: 600, hoursAgo: 8, confirms: 6 },
      utako: { price: 610, hoursAgo: 30, confirms: 3 },
    },
  },
];

export const ITEMS_BY_ID = Object.fromEntries(ITEMS.map((i) => [i.id, i])) as Record<string, Item>;

// Approximate walking/driving distance in km from each area to each market (seed values).
export const AREAS = ['Wuse', 'Garki', 'Utako', 'Maitama', 'Gwarinpa', 'Kubwa'] as const;
export type Area = (typeof AREAS)[number];

export const DISTANCES: Record<Area, Record<MarketId, number>> = {
  Wuse: { wuse: 1.2, garki: 4.8, utako: 5.6 },
  Garki: { wuse: 4.6, garki: 1.0, utako: 9.1 },
  Utako: { wuse: 5.2, garki: 9.4, utako: 1.3 },
  Maitama: { wuse: 3.1, garki: 7.4, utako: 6.0 },
  Gwarinpa: { wuse: 10.5, garki: 14.2, utako: 6.8 },
  Kubwa: { wuse: 16.0, garki: 19.5, utako: 11.2 },
};

export const naira = (n: number) => `₦${Math.round(n).toLocaleString('en-NG')}`;

export const ago = (hours: number) => {
  if (hours < 1) return 'just now';
  if (hours < 24) return `${Math.floor(hours)}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
};

export type Freshness = 'fresh' | 'aging' | 'old';
export const freshness = (hours: number): Freshness => (hours < 24 ? 'fresh' : hours < 72 ? 'aging' : 'old');

export const cheapest = (item: Item) => {
  let best: { market: Market; quote: Quote } | null = null;
  for (const m of MARKETS) {
    const q = item.quotes[m.id];
    if (!best || q.price < best.quote.price || (q.price === best.quote.price && q.hoursAgo < best.quote.hoursAgo)) {
      best = { market: m, quote: q };
    }
  }
  return best!;
};

// Change in the cheapest price over the last 7 days. Negative = price dropped.
export const weekChange = (item: Item) => item.history[item.history.length - 1] - item.history[0];

export const quantityLabel = (item: Item, qty: number) => `${qty} ${item.unit}`;

export interface BasketLine {
  item: Item;
  qty: number;
  total: number;
}

export interface MarketTotal {
  market: Market;
  lines: BasketLine[];
  total: number;
}

export const basketByMarket = (basket: Record<string, number>): MarketTotal[] =>
  MARKETS.map((market) => {
    const lines: BasketLine[] = [];
    for (const [id, qty] of Object.entries(basket)) {
      const item = ITEMS_BY_ID[id];
      if (item && qty > 0) lines.push({ item, qty, total: item.quotes[market.id].price * qty });
    }
    return { market, lines, total: lines.reduce((s, l) => s + l.total, 0) };
  });

// Total if every item is bought at whichever market sells it cheapest.
export const splitTotal = (basket: Record<string, number>) =>
  Object.entries(basket).reduce((sum, [id, qty]) => {
    const item = ITEMS_BY_ID[id];
    return item && qty > 0 ? sum + cheapest(item).quote.price * qty : sum;
  }, 0);

// Contributors
export interface Contribution {
  id: string;
  itemId: string;
  price: number;
  marketId: MarketId;
  status: 'verified' | 'pending';
  points: number;
  at: number;
}

const DAY = 86_400_000;
export const SEED_CONTRIBUTIONS: Contribution[] = [
  { id: 's1', itemId: 'rice', price: 1400, marketId: 'garki', status: 'verified', points: 10, at: Date.now() - 1 * DAY },
  { id: 's2', itemId: 'eggs', price: 4900, marketId: 'garki', status: 'verified', points: 10, at: Date.now() - 2 * DAY },
  { id: 's3', itemId: 'gas', price: 1450, marketId: 'wuse', status: 'verified', points: 10, at: Date.now() - 3 * DAY },
  { id: 's4', itemId: 'tomatoes', price: 4500, marketId: 'wuse', status: 'verified', points: 10, at: Date.now() - 4 * DAY },
];

export const DEFAULT_BASKET: Record<string, number> = { rice: 2, tomatoes: 1, oil: 1, beans: 1 };

export const LEVELS = [
  { name: 'Newbie', min: 0 },
  { name: 'Market Spy', min: 50 },
  { name: 'Price Oga', min: 150 },
] as const;

export const levelFor = (points: number) => {
  let idx = 0;
  LEVELS.forEach((l, i) => {
    if (points >= l.min) idx = i;
  });
  const current = LEVELS[idx];
  const next = LEVELS[idx + 1] ?? null;
  const progress = next ? Math.round(((points - current.min) / (next.min - current.min)) * 100) : 100;
  return { current, next, progress, toNext: next ? next.min - points : 0 };
};
