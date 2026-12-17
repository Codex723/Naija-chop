import { DayPlan } from '@/types/meal';

interface DaySelectorProps {
  days: DayPlan[];
  selectedDay: number;
  onSelectDay: (index: number) => void;
}

export const DaySelector = ({ days, selectedDay, onSelectDay }: DaySelectorProps) => {
  const todayKey = new Date().toISOString().split('T')[0];

  return (
    <div role="tablist" className="flex border-b border-border">
      {days.map((day, index) => {
        const active = selectedDay === index;
        const date = new Date(day.date);
        return (
          <button
            key={day.date}
            role="tab"
            aria-selected={active}
            onClick={() => onSelectDay(index)}
            className={`relative flex min-w-0 flex-1 flex-col items-center px-1 pb-3 pt-2 sm:px-3 transition-colors ${
              active ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <span className="text-xs font-medium">{day.dayName.slice(0, 3)}</span>
            <span className="font-display text-xl font-semibold leading-tight sm:text-2xl">{date.getDate()}</span>
            {day.date === todayKey && (
              <span className="mt-0.5 h-1 w-1 rounded-full bg-accent" aria-label="Today" />
            )}
            {active && <span className="absolute inset-x-2 -bottom-px h-0.5 bg-primary" />}
          </button>
        );
      })}
    </div>
  );
};
