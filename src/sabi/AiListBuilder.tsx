import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Loader2, Sparkles } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { parseList } from './ai';
import { useApp } from './AppContext';

// "Type your list" -> Gemini maps it to catalog items and quantities.
export const AiListBuilder = () => {
  const { replaceBasket } = useApp();
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [unmatched, setUnmatched] = useState<string[]>([]);

  const build = async () => {
    setLoading(true);
    setUnmatched([]);
    try {
      const { matched, unmatched } = await parseList(text);
      if (matched.length === 0) {
        toast.error('We no see any of those items yet. Try rice, beans, oil, tomatoes…');
      } else {
        replaceBasket(Object.fromEntries(matched.map((m) => [m.itemId, m.qty])));
        toast.success(`${matched.length} ${matched.length === 1 ? 'item' : 'items'} don enter your basket`);
        setText('');
      }
      setUnmatched(unmatched);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Something went wrong. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="space-y-3 rounded-3xl bg-primary-soft p-4" aria-label="Type your list">
      <div>
        <h2 className="flex items-center gap-2 text-lg">
          <Sparkles className="h-5 w-5 text-primary" aria-hidden="true" />
          Type your list
        </h2>
        <p className="text-sm text-muted-foreground">Write am how you talk. This replaces your current list.</p>
      </div>
      <label htmlFor="ai-list" className="sr-only">
        Your shopping list
      </label>
      <textarea
        id="ai-list"
        value={text}
        onChange={(e) => setText(e.target.value)}
        maxLength={600}
        rows={3}
        placeholder="2 derica rice, 1 basket tomatoes, beans, vegetable oil…"
        className="w-full resize-none rounded-2xl border bg-card p-4 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      />
      <Button onClick={build} disabled={loading || !text.trim()} className="h-12 w-full rounded-2xl text-base font-bold">
        {loading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" aria-hidden="true" /> : null}
        {loading ? 'Reading your list…' : 'Build my basket'}
      </Button>
      {unmatched.length > 0 && (
        <p className="text-sm" role="status">
          No price yet for: <span className="font-semibold">{unmatched.join(', ')}</span>.{' '}
          <Link to="/contribute" className="font-semibold text-primary underline">
            Be the first to share one
          </Link>
        </p>
      )}
    </section>
  );
};
