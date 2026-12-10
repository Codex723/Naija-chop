create table public.weekly_plans (
  user_id uuid primary key references auth.users(id) on delete cascade,
  plan jsonb not null,
  grocery jsonb not null default '[]',
  state text not null
);
alter table public.weekly_plans enable row level security;
create policy "own plan" on public.weekly_plans for all to authenticated
  using (auth.uid() = user_id) with check (auth.uid() = user_id);
grant select, insert, update, delete on public.weekly_plans to authenticated;
