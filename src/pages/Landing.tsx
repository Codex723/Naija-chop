import { Link } from 'react-router-dom';
import { Logo } from '@/components/Logo';
import { Button } from '@/components/ui/button';

const sampleDay = [
  { time: 'Breakfast', dot: 'bg-meal-breakfast', text: 'text-meal-breakfast', name: 'Akara and pap', kcal: 420 },
  { time: 'Lunch', dot: 'bg-meal-lunch', text: 'text-meal-lunch', name: 'Jollof rice with grilled chicken', kcal: 640 },
  { time: 'Dinner', dot: 'bg-meal-dinner', text: 'text-meal-dinner', name: 'Egusi soup with pounded yam', kcal: 710 },
];

const steps = [
  { title: 'Set your goal', body: 'Pick a calorie target, a diet style, meals per day and any allergies. It takes under a minute.' },
  { title: 'Get seven days of meals', body: 'Every meal comes with a photo, macros and a recipe written for someone who has never cooked it.' },
  { title: 'Shop and cook', body: 'Tick items off one grocery list for the whole week, with estimated prices in your local currency.' },
];

const features = [
  { title: 'Recipes for beginners', body: 'Heat, timing and technique are spelled out step by step, so a first attempt at ofada stew still works.' },
  { title: 'Swap any meal in one tap', body: 'Not feeling moi moi today? Get a different dish for the same slot at about the same calories.' },
  { title: 'A grocery list priced in naira', body: 'Ingredients from all seven days are combined, grouped by aisle and priced for your country.' },
  { title: 'Plans in your language', body: 'Meals and instructions come in English, Yorùbá, Igbo, Hausa and 26 more languages.' },
  { title: 'Log what you actually ate', body: 'Snap a photo of a meal and keep a simple history next to your plan.' },
];

const dishes = ['Jollof rice', 'Egusi soup', 'Moi moi', 'Suya', 'Akara', 'Efo riro', 'Ofada stew', 'Pepper soup', 'Pounded yam', 'Ofe onugbu', 'Banga soup', 'Dodo'];

const Landing = () => (
  <div className="min-h-screen bg-background">
    {/* Nav */}
    <header className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Logo inverted />
        <nav className="flex items-center gap-2" aria-label="Account">
          <Button asChild variant="ghost" className="text-primary-foreground hover:bg-white/10 hover:text-primary-foreground">
            <Link to="/auth">Sign in</Link>
          </Button>
          <Button asChild variant="accent" className="hidden sm:inline-flex">
            <Link to="/auth">Plan my week</Link>
          </Button>
        </nav>
      </div>
    </header>

    {/* Hero */}
    <section className="pattern-tile text-primary-foreground">
      <div className="bg-primary/95">
        <div className="container mx-auto px-4 py-14 lg:py-24 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="font-display text-5xl lg:text-6xl font-extrabold leading-[1.02]">
              Know what you are cooking all week.
            </h1>
            <p className="mt-6 text-lg text-primary-foreground/85 max-w-md">
              Naija Chop plans seven days of Nigerian meals around your calorie goal, then gives you the recipes and a priced grocery list.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button asChild variant="accent" size="lg">
                <Link to="/auth">Plan my week</Link>
              </Button>
              <p className="text-sm text-primary-foreground/75">Free to start. Setup takes about a minute.</p>
            </div>
          </div>

          {/* Sample day, built from the same pieces as the real app */}
          <div className="bg-card text-card-foreground rounded-lg border border-border p-5 shadow-xl" aria-label="Example of one planned day">
            <div className="flex items-baseline justify-between">
              <h2 className="text-lg">Monday</h2>
              <span className="text-sm text-muted-foreground">Goal 1,800 kcal</span>
            </div>
            <ul className="mt-3 divide-y divide-border">
              {sampleDay.map((m) => (
                <li key={m.name} className="py-3 flex items-start justify-between gap-4">
                  <div>
                    <span className={`inline-flex items-center gap-2 text-sm font-semibold ${m.text}`}>
                      <span className={`w-2 h-2 rounded-sm ${m.dot}`} />
                      {m.time}
                    </span>
                    <p className="font-display text-base font-bold mt-0.5">{m.name}</p>
                  </div>
                  <span className="text-sm font-semibold tabular-nums whitespace-nowrap">{m.kcal} kcal</span>
                </li>
              ))}
            </ul>
            <div className="mt-2 pt-4 border-t border-border">
              <div className="flex items-baseline justify-between text-sm">
                <span className="text-muted-foreground">Day total</span>
                <span className="font-semibold tabular-nums">1,770 / 1,800 kcal</span>
              </div>
              <div className="mt-2 h-2 bg-muted rounded-sm overflow-hidden">
                <div className="h-full bg-primary" style={{ width: '98%' }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Dishes */}
    <section className="border-b border-border" aria-label="Dishes you can plan">
      <div className="container mx-auto px-4 py-8 flex flex-wrap gap-x-8 gap-y-2 font-display text-xl lg:text-2xl font-bold text-foreground/80">
        {dishes.map((d) => (
          <span key={d}>{d}</span>
        ))}
      </div>
    </section>

    {/* How it works */}
    <section className="container mx-auto px-4 py-16 lg:py-24">
      <h2 className="text-3xl lg:text-4xl max-w-xl">From empty fridge to a plan in three steps</h2>
      <ol className="mt-10 grid md:grid-cols-3 gap-10">
        {steps.map((s, i) => (
          <li key={s.title} className="border-t-[3px] border-accent pt-4">
            <span className="font-display text-sm font-bold text-accent tabular-nums">Step {i + 1}</span>
            <h3 className="text-xl mt-1">{s.title}</h3>
            <p className="mt-2 text-muted-foreground">{s.body}</p>
          </li>
        ))}
      </ol>
    </section>

    {/* Features */}
    <section className="bg-card border-y border-border">
      <div className="container mx-auto px-4 py-16 lg:py-24 grid lg:grid-cols-3 gap-12">
        <h2 className="text-3xl lg:text-4xl">Built for how people really eat and shop</h2>
        <dl className="lg:col-span-2 divide-y divide-border border-y border-border">
          {features.map((f) => (
            <div key={f.title} className="py-5 grid sm:grid-cols-3 gap-2 sm:gap-6">
              <dt className="font-display text-lg font-bold">{f.title}</dt>
              <dd className="sm:col-span-2 text-muted-foreground">{f.body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>

    {/* Closing CTA */}
    <section className="pattern-tile text-primary-foreground">
      <div className="bg-primary/95">
        <div className="container mx-auto px-4 py-16 lg:py-20 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <h2 className="font-display text-3xl lg:text-4xl font-extrabold max-w-lg">
            Next week's meals can be decided in a minute.
          </h2>
          <Button asChild variant="accent" size="lg" className="self-start">
            <Link to="/auth">Plan my week</Link>
          </Button>
        </div>
      </div>
    </section>

    <footer className="container mx-auto px-4 py-8 flex flex-wrap items-center justify-between gap-4 text-sm text-muted-foreground">
      <Logo withWordmark className="text-foreground [&_span]:text-base" />
      <p>Calories, macros and prices are AI estimates. Check with a professional for medical diets.</p>
    </footer>
  </div>
);

export default Landing;
