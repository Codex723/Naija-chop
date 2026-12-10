import { useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Camera, Check, Loader2, PenLine } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { ITEMS, ITEMS_BY_ID, MARKETS, levelFor, type MarketId } from '../data';
import { useApp } from '../AppContext';
import { PageHeader } from '../ui';
import { photoToJpegBase64, readPriceTag } from '../ai';

const WHEN = [
  { label: 'Just now', value: '0' },
  { label: 'An hour ago', value: '1' },
  { label: 'Earlier today', value: '6' },
  { label: 'Yesterday', value: '24' },
];

const DOTS = Array.from({ length: 10 }, (_, i) => {
  const angle = (i / 10) * Math.PI * 2;
  return { x: Math.round(Math.cos(angle) * 70), y: Math.round(Math.sin(angle) * 70), hue: i % 2 ? 'bg-accent' : 'bg-primary' };
});

const labelCls = 'mb-1.5 block text-sm font-semibold';
const fieldCls =
  'h-14 w-full rounded-2xl border bg-card px-4 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

const ContributePage = () => {
  const [params] = useSearchParams();
  const { points, addContribution } = useApp();
  const fileRef = useRef<HTMLInputElement>(null);

  const [mode, setMode] = useState<'snap' | 'manual'>('manual');
  const [reading, setReading] = useState(false);
  const [tagNote, setTagNote] = useState<string | null>(null);
  const [itemName, setItemName] = useState(ITEMS_BY_ID[params.get('item') ?? '']?.name ?? '');
  const [price, setPrice] = useState('');
  const [market, setMarket] = useState<MarketId | ''>('');
  const [when, setWhen] = useState('0');
  const [done, setDone] = useState<{ before: number } | null>(null);

  const item = ITEMS.find((i) => i.name.toLowerCase() === itemName.trim().toLowerCase());
  const priceNum = Number(price.replace(/,/g, ''));
  const valid = !!item && priceNum > 0 && market !== '';

  // Shelf-tag photo -> Gemini reads item + price and pre-fills the form. The person always confirms.
  const handlePhoto = async (file?: File) => {
    if (!file) return;
    setTagNote(null);
    setReading(true);
    try {
      const data = await photoToJpegBase64(file);
      const r = await readPriceTag(data, 'image/jpeg');
      const found = r.itemId ? ITEMS_BY_ID[r.itemId] : undefined;
      if (found) setItemName(found.name);
      if (r.price) setPrice(r.price.toLocaleString('en-NG'));
      if (!found && !r.price) {
        setTagNote('We no fit read that tag. Enter the details below.');
      } else {
        const unit = r.unitOnTag ? ` Tag says "${r.unitOnTag}", so check it matches the unit${found ? ` (per ${found.unit})` : ''}.` : '';
        setTagNote(`Sabi read the tag${r.confidence === 'low' ? ', but we no too sure' : ''}. Check am before you share.${unit}`);
      }
    } catch (e) {
      setTagNote(null);
      toast.error(e instanceof Error ? e.message : 'We no fit read that tag. Enter it below.');
    } finally {
      setReading(false);
    }
  };

  const submit = () => {
    if (!valid || !item || market === '') return;
    setDone({ before: points });
    addContribution({ itemId: item.id, price: priceNum, marketId: market });
  };

  const reset = () => {
    setDone(null);
    setItemName('');
    setPrice('');
    setTagNote(null);
  };

  if (done) {
    const before = levelFor(done.before);
    const after = levelFor(points);
    const levelUp = after.current.name !== before.current.name;
    return (
      <>
        <PageHeader title="Share a price" />
        <div className="px-4">
          <div className="relative flex flex-col items-center rounded-3xl bg-card p-8 text-center shadow-soft">
            <div className="relative flex h-20 w-20 items-center justify-center">
              {DOTS.map((d, i) => (
                <span
                  key={i}
                  aria-hidden="true"
                  className={cn('pop-dot absolute h-2 w-2 rounded-full', d.hue)}
                  style={{ ['--x' as string]: `${d.x}px`, ['--y' as string]: `${d.y}px` }}
                />
              ))}
              <span className="flex h-20 w-20 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Check className="h-10 w-10" aria-hidden="true" />
              </span>
            </div>
            <h2 className="mt-5 text-2xl">Thank you! +10 points</h2>
            <p className="mt-1 text-muted-foreground">Your price helps your neighbour save. We go verify am soon.</p>

            <div className="mt-6 w-full text-left">
              {levelUp ? (
                <p className="mb-2 rounded-xl bg-accent px-3 py-2 text-center font-bold text-accent-foreground">
                  You don reach {after.current.name}!
                </p>
              ) : null}
              <div className="mb-2 flex justify-between text-sm font-semibold">
                <span>{after.current.name}</span>
                <span className="text-muted-foreground">
                  {after.next ? `${after.toNext} points to ${after.next.name}` : 'Top level'}
                </span>
              </div>
              <Progress value={after.progress} className="h-3" />
            </div>

            <div className="mt-6 w-full space-y-2">
              <Button size="lg" className="h-14 w-full rounded-2xl text-base font-bold" onClick={reset}>
                Share another price
              </Button>
              <Link to="/" className="flex min-h-[48px] items-center justify-center font-semibold text-primary">
                Back to search
              </Link>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <PageHeader title="Share a price" />
      <div className="space-y-5 px-4 pb-4">
        <p className="text-muted-foreground">Abeg share the price you see. Your price helps your neighbour save.</p>

        <div className="grid grid-cols-2 gap-3" role="group" aria-label="How do you want to share?">
          {[
            { key: 'snap' as const, label: 'Snap shelf tag', icon: Camera },
            { key: 'manual' as const, label: 'Enter manually', icon: PenLine },
          ].map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              aria-pressed={mode === key}
              onClick={() => {
                setMode(key);
                if (key === 'snap') fileRef.current?.click();
              }}
              className={cn(
                'flex min-h-[88px] flex-col items-center justify-center gap-2 rounded-2xl border-2 p-3 font-semibold transition-colors',
                mode === key ? 'border-primary bg-primary-soft text-primary' : 'border-transparent bg-card shadow-soft',
              )}
            >
              <Icon className="h-6 w-6" aria-hidden="true" />
              {label}
            </button>
          ))}
        </div>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          capture="environment"
          className="hidden"
          onChange={(e) => {
            handlePhoto(e.target.files?.[0]);
            e.target.value = '';
          }}
        />
        {reading && (
          <p className="flex items-center gap-2 rounded-xl bg-primary-soft px-3 py-2 text-sm font-semibold text-primary" role="status">
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Reading your tag…
          </p>
        )}
        {!reading && tagNote && (
          <p className="rounded-xl bg-primary-soft px-3 py-2 text-sm font-semibold text-primary" role="status">
            {tagNote}
          </p>
        )}

        <div>
          <label htmlFor="item" className={labelCls}>
            Item
          </label>
          <input
            id="item"
            list="item-options"
            value={itemName}
            onChange={(e) => setItemName(e.target.value)}
            placeholder="Start typing, e.g. Local rice"
            autoComplete="off"
            className={fieldCls}
          />
          <datalist id="item-options">
            {ITEMS.map((i) => (
              <option key={i.id} value={i.name} />
            ))}
          </datalist>
          {itemName.trim() && !item && <p className="mt-1.5 text-sm text-destructive">Pick an item from the list.</p>}
        </div>

        <div>
          <label htmlFor="price" className={labelCls}>
            Price{item ? ` (per ${item.unit})` : ''}
          </label>
          <div className="relative">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-lg font-bold text-muted-foreground">₦</span>
            <input
              id="price"
              inputMode="numeric"
              value={price}
              onChange={(e) => setPrice(e.target.value.replace(/[^\d,]/g, ''))}
              placeholder="1,400"
              className={cn(fieldCls, 'pl-10 text-lg font-bold tabular-nums')}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="market" className={labelCls}>
              Market
            </label>
            <Select value={market} onValueChange={(v) => setMarket(v as MarketId)}>
              <SelectTrigger id="market" className="h-14 rounded-2xl bg-card text-base">
                <SelectValue placeholder="Choose" />
              </SelectTrigger>
              <SelectContent>
                {MARKETS.map((m) => (
                  <SelectItem key={m.id} value={m.id} className="min-h-[44px] text-base">
                    {m.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <label htmlFor="when" className={labelCls}>
              When you see am
            </label>
            <Select value={when} onValueChange={setWhen}>
              <SelectTrigger id="when" className="h-14 rounded-2xl bg-card text-base">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {WHEN.map((w) => (
                  <SelectItem key={w.value} value={w.value} className="min-h-[44px] text-base">
                    {w.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <Button size="lg" disabled={!valid} onClick={submit} className="h-14 w-full rounded-2xl text-base font-bold">
          Share price
        </Button>
      </div>
    </>
  );
};

export default ContributePage;
