import { BadgeCheck, Lock, Trophy } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import { ITEMS_BY_ID, LEVELS, MARKETS_BY_ID, levelFor, naira } from '../data';
import { useApp } from '../AppContext';
import { PageHeader } from '../ui';

const ProfilePage = () => {
  const { points, contributions, area } = useApp();
  const level = levelFor(points);

  return (
    <>
      <PageHeader title="Profile" />
      <div className="space-y-5 px-4 pb-4">
        <section className="flex items-center gap-4 rounded-3xl bg-card p-5 shadow-soft">
          <Avatar className="h-16 w-16">
            <AvatarFallback className="bg-primary text-xl font-extrabold text-primary-foreground">You</AvatarFallback>
          </Avatar>
          <div>
            <p className="text-3xl font-extrabold tabular-nums">
              {points} <span className="text-base font-semibold text-muted-foreground">points</span>
            </p>
            <p className="font-semibold text-primary">
              {level.current.name} · {area}
            </p>
          </div>
        </section>

        <section className="space-y-3 rounded-3xl bg-card p-5 shadow-soft">
          <div className="flex justify-between text-sm font-semibold">
            <span>{level.current.name}</span>
            <span className="text-muted-foreground">
              {level.next ? `${level.toNext} points to ${level.next.name}` : 'Top level'}
            </span>
          </div>
          <Progress value={level.progress} className="h-3" />
          <div className="grid grid-cols-3 gap-2 pt-2">
            {LEVELS.map((l) => {
              const earned = points >= l.min;
              return (
                <div
                  key={l.name}
                  className={cn(
                    'flex flex-col items-center gap-1 rounded-2xl px-2 py-3 text-center text-sm font-semibold',
                    earned ? 'bg-primary-soft text-primary' : 'bg-muted text-muted-foreground',
                  )}
                >
                  {earned ? <Trophy className="h-5 w-5" aria-hidden="true" /> : <Lock className="h-5 w-5" aria-hidden="true" />}
                  {l.name}
                  <span className="text-xs font-medium">{l.min} pts</span>
                </div>
              );
            })}
          </div>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg">Recent submissions</h2>
          {contributions.slice(0, 8).map((c) => {
            const item = ITEMS_BY_ID[c.itemId];
            if (!item) return null;
            const verified = c.status === 'verified';
            return (
              <div key={c.id} className="flex min-h-[64px] items-center gap-3 rounded-2xl bg-card p-3 shadow-soft">
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold">{item.name}</p>
                  <p className="text-sm text-muted-foreground">{MARKETS_BY_ID[c.marketId].name}</p>
                </div>
                <div className="text-right">
                  <p className="font-extrabold tabular-nums">{naira(c.price)}</p>
                  <p
                    className={cn(
                      'inline-flex items-center gap-1 text-xs font-bold',
                      verified ? 'text-primary' : 'text-muted-foreground',
                    )}
                  >
                    {verified && <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />}
                    {verified ? 'Verified' : 'Pending'}
                  </p>
                </div>
              </div>
            );
          })}
        </section>
      </div>
    </>
  );
};

export default ProfilePage;
