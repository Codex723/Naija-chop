import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { Search, ShoppingBasket, Tag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { AREAS, type Area } from '../data';
import { useApp } from '../AppContext';
import { Wordmark } from '../ui';

const STEPS = [
  { icon: Search, title: 'Search any price', body: 'See wetin people dey pay for rice, tomatoes, gas and data before you leave the house.' },
  { icon: Tag, title: 'Share what you see', body: 'Abeg drop the price you see. Your price helps your neighbour save.' },
  { icon: ShoppingBasket, title: 'Compare your whole list', body: 'Add your items and see which market gives the cheapest total.' },
];

const WelcomePage = () => {
  const navigate = useNavigate();
  const { onboarded, area: savedArea, finishOnboarding } = useApp();
  const [step, setStep] = useState(0);
  const [area, setArea] = useState<Area>(savedArea);

  if (onboarded) return <Navigate to="/" replace />;

  const last = step === STEPS.length;

  return (
    <div className="flex min-h-screen justify-center bg-muted/60">
      <div className="flex min-h-screen w-full max-w-md flex-col bg-background px-6 pb-8 pt-4 shadow-lift">
        <header className="flex h-14 items-center justify-between">
          <Wordmark />
          {!last && (
            <button onClick={() => setStep(STEPS.length)} className="min-h-[44px] px-2 text-sm font-semibold text-muted-foreground">
              Skip
            </button>
          )}
        </header>

        <div className="flex flex-1 flex-col justify-center">
          {!last ? (
            <div key={step} className="flex flex-col items-center text-center">
              <span className="flex h-32 w-32 items-center justify-center rounded-full bg-primary-soft text-primary">
                {(() => {
                  const Icon = STEPS[step].icon;
                  return <Icon className="h-14 w-14" aria-hidden="true" />;
                })()}
              </span>
              <h1 className="mt-8 text-3xl">{STEPS[step].title}</h1>
              <p className="mt-3 max-w-xs text-lg text-muted-foreground">{STEPS[step].body}</p>
            </div>
          ) : (
            <div>
              <h1 className="text-3xl">Where you dey?</h1>
              <p className="mt-2 text-muted-foreground">Pick your area in Abuja so we show markets close to you.</p>
              <div className="mt-6 grid grid-cols-2 gap-3" role="radiogroup" aria-label="Your area">
                {AREAS.map((a) => (
                  <button
                    key={a}
                    role="radio"
                    aria-checked={area === a}
                    onClick={() => setArea(a)}
                    className={cn(
                      'min-h-[56px] rounded-2xl border-2 text-base font-semibold transition-colors',
                      area === a ? 'border-primary bg-primary-soft text-primary' : 'border-transparent bg-card shadow-soft',
                    )}
                  >
                    {a}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="space-y-4">
          {!last && (
            <div className="flex justify-center gap-2" aria-hidden="true">
              {STEPS.map((_, i) => (
                <span key={i} className={cn('h-2 rounded-full transition-all', i === step ? 'w-6 bg-primary' : 'w-2 bg-border')} />
              ))}
            </div>
          )}
          <Button
            size="lg"
            className="h-14 w-full rounded-2xl text-base font-bold"
            onClick={() => {
              if (last) {
                finishOnboarding(area);
                navigate('/', { replace: true });
              } else setStep(step + 1);
            }}
          >
            {last ? 'Start' : 'Next'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default WelcomePage;
