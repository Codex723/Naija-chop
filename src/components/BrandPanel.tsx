import { Logo } from '@/components/Logo';

/** Hero for the sign-in and setup screens. Full-height beside the form on desktop, a slim band on phones. */
export const BrandPanel = () => (
  <aside className="pattern-tile text-primary-foreground lg:w-[44%] lg:h-screen lg:sticky lg:top-0 flex flex-col justify-between">
    <div className="px-6 py-5 lg:px-12 lg:pt-10">
      <Logo inverted />
    </div>

    <div className="hidden lg:block bg-primary px-12 py-10">
      <h2 className="font-display text-4xl xl:text-5xl font-extrabold leading-[1.05] max-w-md">
        A week of Nigerian meals, planned around your calories.
      </h2>
      <p className="mt-5 text-lg text-primary-foreground/80 max-w-sm">
        Beginner-friendly recipes, one-tap swaps and a grocery list priced in naira.
      </p>
    </div>

    <div className="hidden lg:block h-16" />
  </aside>
);
