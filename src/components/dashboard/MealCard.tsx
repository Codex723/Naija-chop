import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { motion, AnimatePresence } from 'framer-motion';
import { Meal } from '@/types/meal';
import { Clock, ChevronDown, ChevronUp, Flame, Share2, X, Copy, Check, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';
import { useLanguage } from '@/contexts/LanguageContext';

const imageCache = new Map<string, Promise<string>>();

const useMealImage = (name: string, country: string, plateImage?: string) => {
  const [url, setUrl] = useState('');
  useEffect(() => {
    if (plateImage) return; let active = true;
    const key = `${country}|${name}`;
    if (!imageCache.has(key)) {
      imageCache.set(key, supabase.functions.invoke('meal-image', { body: { name, country } }).then(({ data }) => {
        if (!data?.url) imageCache.delete(key);
        return data?.url ?? '';
      }));
    }
    setUrl('');
    imageCache.get(key)!.then(value => active && setUrl(value));
    return () => { active = false; };
  }, [name, country, plateImage]);
  return plateImage ?? url;
};

interface MealCardProps {
  country: string;
  meal: Meal;
  index: number;
  onSwap?: (mealId: string) => void;
  isSwapping?: boolean;
}

const ShareModal = ({ meal, onClose }: { meal: Meal; onClose: () => void }) => {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const recipeText = `🍽️ ${meal.name}

⏱️ ${t.min}: ${meal.prepTime}
🔥 ${t.calories}: ${meal.calories}

📝 ${t.ingredients}:
${meal.ingredients.map(i => `• ${i}`).join('\n')}

👨‍🍳 ${t.instructions}:
${meal.instructions.map((inst, i) => `${i + 1}. ${inst}`).join('\n')}

#Naija Chop #Recipe #Cooking`;

  const encodedText = encodeURIComponent(recipeText);
  const shortText = encodeURIComponent(`🍽️ ${meal.name} - ${meal.calories} cal, ${meal.prepTime} ${t.min}! #Naija Chop #Recipe`);

  const shareLinks = [
    {
      name: 'WhatsApp',
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      ),
      url: `https://wa.me/?text=${encodedText}`,
      color: 'bg-green-500 hover:bg-green-600',
    },
    {
      name: 'X (Twitter)',
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
        </svg>
      ),
      url: `https://twitter.com/intent/tweet?text=${shortText}`,
      color: 'bg-black hover:bg-gray-800',
    },
    {
      name: 'Facebook',
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
        </svg>
      ),
      url: `https://www.facebook.com/sharer/sharer.php?quote=${shortText}`,
      color: 'bg-blue-600 hover:bg-blue-700',
    },
    {
      name: 'Telegram',
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
        </svg>
      ),
      url: `https://t.me/share/url?text=${encodedText}`,
      color: 'bg-sky-500 hover:bg-sky-600',
    },
    {
      name: 'Pinterest',
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026L12.017 0z"/>
        </svg>
      ),
      url: `https://pinterest.com/pin/create/button/?description=${shortText}`,
      color: 'bg-red-600 hover:bg-red-700',
    },
  ];

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(recipeText);
      setCopied(true);
      toast.success(t.copied);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast.error('Failed to copy');
    }
  };

  const handleShare = (url: string, name: string) => {
    window.open(url, '_blank', 'width=600,height=400');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-4 bg-black/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="my-auto w-full max-w-md bg-card rounded-2xl shadow-xl overflow-hidden"
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-display text-foreground">{t.shareRecipeTitle}</h3>
            <button
              onClick={onClose}
              className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-secondary transition-colors"
            >
              <X className="w-5 h-5 text-muted-foreground" />
            </button>
          </div>

          <div className="mb-6 p-4 bg-secondary/50 rounded-xl">
            <p className="font-medium text-foreground mb-1">{meal.name}</p>
            <p className="text-sm text-muted-foreground">
              {meal.calories} {t.cal} • {meal.prepTime} {t.min}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-6">
            {shareLinks.map((link) => (
              <motion.button
                key={link.name}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleShare(link.url, link.name)}
                className={`flex flex-col items-center gap-2 p-4 rounded-xl text-white transition-colors ${link.color}`}
              >
                {link.icon}
                <span className="text-xs font-medium">{link.name}</span>
              </motion.button>
            ))}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={copyToClipboard}
              className="flex flex-col items-center gap-2 p-4 rounded-xl bg-secondary hover:bg-secondary/80 text-foreground transition-colors"
            >
              {copied ? <Check className="w-5 h-5 text-green-500" /> : <Copy className="w-5 h-5" />}
              <span className="text-xs font-medium">{copied ? t.copied : t.copyToClipboard}</span>
            </motion.button>
          </div>

          <p className="text-xs text-center text-muted-foreground">
            {t.shareMessage}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
};

export const MealCard = ({ meal, index, onSwap, isSwapping, country }: MealCardProps) => {
  const imageUrl = useMealImage(meal.name, country, meal.imageUrl);
  const { t } = useLanguage();
  const [isExpanded, setIsExpanded] = useState(false);
  const [showShare, setShowShare] = useState(false);

  const mealTimeLabels: Record<string, string> = {
    breakfast: t.breakfast,
    lunch: t.lunch,
    dinner: t.dinner,
    snack: t.snack,
  };

  const mealTimeColors: Record<string, string> = {
    breakfast: 'bg-chart-carbs',
    lunch: 'bg-chart-protein',
    dinner: 'bg-chart-fiber',
    snack: 'bg-chart-fat',
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="surface-card overflow-hidden"
      >
        {/* Meal Image */}
        {imageUrl && (
          <div className="relative aspect-[4/3] overflow-hidden bg-muted">
            <img
              src={imageUrl}
              alt={meal.name}
              className="w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute left-3 top-3">
              <span className="inline-flex items-center gap-1.5 rounded-md bg-card px-2.5 py-1 text-xs font-semibold text-foreground ring-1 ring-border">
                <span className={`h-2 w-2 rounded-full ${mealTimeColors[meal.mealTime]}`} />
                {mealTimeLabels[meal.mealTime]}
              </span>
            </div>
          </div>
        )}
        
        <div className="p-5">
          {!imageUrl && (
            <div className="flex items-start justify-between mb-4">
              <span className="inline-flex items-center gap-1.5 rounded-md bg-card px-2.5 py-1 text-xs font-semibold text-foreground ring-1 ring-border">
                <span className={`h-2 w-2 rounded-full ${mealTimeColors[meal.mealTime]}`} />
                {mealTimeLabels[meal.mealTime]}
              </span>
              <div className="flex items-center gap-2">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setShowShare(true)}
                  className="flex h-10 w-10 items-center justify-center rounded-lg hover:bg-secondary transition-colors text-muted-foreground hover:text-primary"
                  title={t.shareRecipe}
                >
                  <Share2 className="w-4 h-4" />
                </motion.button>
                {onSwap && (
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => onSwap(meal.id)}
                    disabled={isSwapping}
                    className="flex h-10 w-10 items-center justify-center rounded-lg hover:bg-secondary transition-colors text-muted-foreground hover:text-primary disabled:opacity-50"
                    title={t.swapMeal}
                  >
                    <RefreshCw className={`w-4 h-4 ${isSwapping ? 'animate-spin' : ''}`} />
                  </motion.button>
                )}
                <div className="flex items-center gap-1 text-muted-foreground text-sm">
                  <Clock className="w-4 h-4" />
                  {meal.prepTime} {t.min}
                </div>
              </div>
            </div>
          )}

          {imageUrl && (
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setShowShare(true)}
                  className="flex h-10 w-10 items-center justify-center rounded-lg hover:bg-secondary transition-colors text-muted-foreground hover:text-primary"
                  title={t.shareRecipe}
                >
                  <Share2 className="w-4 h-4" />
                </motion.button>
                {onSwap && (
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => onSwap(meal.id)}
                    disabled={isSwapping}
                    className="flex h-10 w-10 items-center justify-center rounded-lg hover:bg-secondary transition-colors text-muted-foreground hover:text-primary disabled:opacity-50"
                    title={t.swapMeal}
                  >
                    <RefreshCw className={`w-4 h-4 ${isSwapping ? 'animate-spin' : ''}`} />
                  </motion.button>
                )}
              </div>
              <div className="flex items-center gap-1 text-muted-foreground text-sm">
                <Clock className="w-4 h-4" />
                {meal.prepTime} {t.min}
              </div>
            </div>
          )}

          <h3 className="text-lg font-display font-semibold leading-snug text-foreground mb-3">{meal.name}</h3>

          <div className="flex items-center gap-4 mb-4">
            <div className="flex items-center gap-1.5">
              <Flame className="w-4 h-4 text-accent" />
              <span className="font-medium text-foreground">{meal.calories}</span>
              <span className="text-muted-foreground text-sm">{t.cal}</span>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-2 mb-4">
            <div className="text-center p-2 rounded-xl bg-chart-protein/10">
              <div className="text-sm font-medium text-foreground">{meal.macros.protein}g</div>
              <div className="text-xs text-muted-foreground">{t.protein}</div>
            </div>
            <div className="text-center p-2 rounded-xl bg-chart-carbs/10">
              <div className="text-sm font-medium text-foreground">{meal.macros.carbs}g</div>
              <div className="text-xs text-muted-foreground">{t.carbs}</div>
            </div>
            <div className="text-center p-2 rounded-xl bg-chart-fat/10">
              <div className="text-sm font-medium text-foreground">{meal.macros.fat}g</div>
              <div className="text-xs text-muted-foreground">{t.fat}</div>
            </div>
            <div className="text-center p-2 rounded-xl bg-chart-fiber/10">
              <div className="text-sm font-medium text-foreground">{meal.macros.fiber}g</div>
              <div className="text-xs text-muted-foreground">{t.fiber}</div>
            </div>
          </div>

          <motion.button
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-full flex min-h-11 items-center justify-center gap-2 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            {isExpanded ? t.hideDetails : t.viewRecipe}
            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </motion.button>
        </div>

        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="border-t border-border overflow-hidden"
            >
              <div className="p-5 bg-secondary/30">
                <div className="flex justify-end mb-4">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setShowShare(true)}
                    className="flex min-h-11 items-center gap-2 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-medium"
                  >
                    <Share2 className="w-4 h-4" />
                    {t.shareRecipe}
                  </motion.button>
                </div>
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-foreground mb-2">{t.ingredients}</h4>
                  <ul className="space-y-1">
                    {meal.ingredients.map((ingredient, i) => (
                      <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                        {ingredient}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-foreground mb-2">{t.instructions}</h4>
                  <ol className="space-y-2">
                    {meal.instructions.map((instruction, i) => (
                      <li key={i} className="text-sm text-muted-foreground flex gap-3">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary-soft text-primary text-xs flex items-center justify-center font-medium">
                          {i + 1}
                        </span>
                        {instruction}
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {showShare && <ShareModal meal={meal} onClose={() => setShowShare(false)} />}
      </AnimatePresence>
    </>
  );
};
