insert into storage.buckets (id, name, public) values ('meal-images','meal-images',true) on conflict (id) do nothing;
