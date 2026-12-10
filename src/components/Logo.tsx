interface LogoProps {
  className?: string;
  /** Show the "Naija Chop" wordmark next to the mark. */
  withWordmark?: boolean;
  /** Use light colours for dark backgrounds. */
  inverted?: boolean;
}

export const LogoMark = ({ className = 'w-8 h-8', inverted = false }: { className?: string; inverted?: boolean }) => (
  <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
    <rect width="32" height="32" rx="8" fill={inverted ? '#F7F5EC' : '#0C6B3A'} />
    <circle cx="16" cy="10.5" r="3.6" fill="#E5531C" />
    <path
      d="M6.5 16.5h19c0 5.2-4.2 9-9.5 9s-9.5-3.8-9.5-9z"
      fill={inverted ? '#0C6B3A' : '#F7F5EC'}
    />
  </svg>
);

export const Logo = ({ className = '', withWordmark = true, inverted = false }: LogoProps) => (
  <span className={`inline-flex items-center gap-2.5 ${className}`}>
    <LogoMark inverted={inverted} />
    {withWordmark && (
      <span className="font-display text-xl font-extrabold tracking-tight leading-none">Naija Chop</span>
    )}
  </span>
);
