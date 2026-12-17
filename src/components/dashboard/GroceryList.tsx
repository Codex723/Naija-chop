import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GroceryItem } from '@/types/meal';
import { Check, ShoppingCart } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { formatPrice, getCurrencySymbol } from '@/lib/currency';

interface GroceryListProps {
  items: GroceryItem[];
  onToggleItem: (id: string) => void;
  country: string;
}

export const GroceryList = ({ items, onToggleItem, country }: GroceryListProps) => {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const categories = useMemo(() => {
    const cats = new Set(items.map(item => item.category));
    return Array.from(cats).sort();
  }, [items]);

  const filteredItems = activeCategory
    ? items.filter(item => item.category === activeCategory)
    : items;

  const checkedCount = items.filter(item => item.checked).length;
  
  const high = (list: GroceryItem[]) => list.reduce((sum, item) => sum + (item.priceHigh || 0), 0);
  const range = (low: number, top: number) => `${formatPrice(low, country)} – ${formatPrice(top, country)}`;

  const totalPrice = useMemo(() => {
    return items.reduce((sum, item) => sum + (item.priceLow || 0), 0);
  }, [items]);

  const remainingPrice = useMemo(() => {
    return items
      .filter(item => !item.checked)
      .reduce((sum, item) => sum + (item.priceLow || 0), 0);
  }, [items]);

  const currencySymbol = getCurrencySymbol(country);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="surface-card p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-primary-soft">
            <ShoppingCart className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="text-lg font-display text-foreground">{t.weeklyGroceryList}</h3>
            <p className="text-sm text-muted-foreground">{checkedCount} / {items.length} {t.itemsPurchased}</p>
          </div>
        </div>
      </div>

      {/* Price Summary */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="p-4 rounded-xl bg-secondary/50">
          <div className="flex items-center gap-2 text-muted-foreground text-sm mb-1">
            <span className="text-lg">{currencySymbol}</span>
            <span>{t.totalEstimate}</span>
          </div>
          <p className="text-2xl font-display text-foreground">{range(totalPrice, high(items))}</p>
        </div>
        <div className="p-4 rounded-xl bg-primary-soft">
          <div className="flex items-center gap-2 text-primary text-sm mb-1">
            <ShoppingCart className="w-4 h-4" />
            <span>{t.remaining}</span>
          </div>
          <p className="text-2xl font-display text-primary">{range(remainingPrice, high(items.filter(i => !i.checked)))}</p>
        </div>
      </div>

      {/* Category Filters */}
      <div className="flex gap-2 overflow-x-auto pb-4 mb-4 scrollbar-hide">
        <button
          onClick={() => setActiveCategory(null)}
          className={`min-h-11 flex-shrink-0 px-4 py-2.5 rounded-full text-sm transition-all ${
            activeCategory === null
              ? 'bg-primary text-primary-foreground'
              : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
          }`}
        >
          {t.all} ({items.length})
        </button>
        {categories.map((category) => {
          const count = items.filter(i => i.category === category).length;
          return (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`min-h-11 flex-shrink-0 px-4 py-2.5 rounded-full text-sm transition-all ${
                activeCategory === category
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
              }`}
            >
              {category} ({count})
            </button>
          );
        })}
      </div>

      {/* Items */}
      <div className="space-y-2 max-h-[400px] overflow-y-auto">
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              whileHover={{ x: 4 }}
              onClick={() => onToggleItem(item.id)}
              className={`flex items-center gap-4 p-3 rounded-xl cursor-pointer transition-all ${
                item.checked ? 'bg-muted' : 'bg-secondary/50 hover:bg-secondary'
              }`}
            >
              <motion.div
                initial={false}
                animate={{
                  backgroundColor: item.checked ? 'hsl(var(--primary))' : 'transparent',
                  borderColor: item.checked ? 'hsl(var(--primary))' : 'hsl(var(--border))',
                }}
                className="w-6 h-6 rounded-lg border-2 flex items-center justify-center flex-shrink-0"
              >
                <AnimatePresence>
                  {item.checked && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                    >
                      <Check className="w-4 h-4 text-primary-foreground" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
              <div className="flex-1 min-w-0">
                <span className={`block break-words ${item.checked ? 'text-muted-foreground line-through' : 'text-foreground'}`}>
                  {item.name}
                </span>
                <span className="text-xs text-muted-foreground">{item.category}</span>
              </div>
              <div className="text-right flex-shrink-0">
                <span className="text-sm text-muted-foreground block">{item.quantity}</span>
                {item.priceHigh !== undefined && (
                  <span className={`text-sm font-medium ${item.checked ? 'text-muted-foreground line-through' : 'text-primary'}`}>
                    {range(item.priceLow ?? 0, item.priceHigh)}
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {items.length === 0 && (
        <div className="text-center py-8 text-muted-foreground">
          <ShoppingCart className="w-12 h-12 mx-auto mb-2 opacity-50" />
          <p>{t.noItemsInList}</p>
        </div>
      )}
    </motion.div>
  );
};
