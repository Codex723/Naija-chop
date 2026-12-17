import { cn } from '@/lib/utils';

interface LogoProps {
  className?: string;
  showWordmark?: boolean;
  size?: number;
}

/** Bowl-and-steam mark with the Naija Chop wordmark. */
export const Logo = ({ className, showWordmark = true, size = 32 }: LogoProps) => (
  <span className={cn('inline-flex items-center gap-2.5', className)}>
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label="Naija Chop">
      <rect width="64" height="64" rx="14" className="fill-primary" />
      <path d="M12 31h40a20 20 0 0 1-40 0z" fill="hsl(var(--primary-foreground))" />
      <path
        d="M24 12c-3 4 3 6 0 10M32 10c-3 4 3 7 0 12M40 12c-3 4 3 6 0 10"
        fill="none"
        stroke="hsl(var(--accent))"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
    {showWordmark && (
      <span className="whitespace-nowrap font-display text-lg font-bold tracking-tight text-foreground sm:text-xl">Naija Chop</span>
    )}
  </span>
);
