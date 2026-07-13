create extension if not exists pgcrypto;

create table public.themes (
  slug text primary key check (slug ~ '^[a-z0-9-]+$'), title text not null check (char_length(title) between 2 and 80),
  intro text not null default '', position integer not null default 0, created_at timestamptz not null default now()
);
create table public.photos (
  id uuid primary key default gen_random_uuid(), theme_slug text not null references public.themes(slug) on update cascade on delete cascade,
  storage_path text not null unique, alt_text text not null default 'Photographie de Jérémy Paquot', position integer not null default 0,
  width integer, height integer, is_cover boolean not null default false, is_public boolean not null default true, created_at timestamptz not null default now()
);
create table public.reviews (
  id uuid primary key default gen_random_uuid(), name text not null check (char_length(name) between 2 and 80), rating integer not null check (rating between 1 and 5),
  comment text not null check (char_length(comment) between 3 and 1000), created_at timestamptz not null default now()
);
create table public.contact_messages (
  id uuid primary key default gen_random_uuid(), name text not null, email text not null, subject text not null, message text not null,
  is_read boolean not null default false, created_at timestamptz not null default now()
);
create table public.page_views (
  id bigint generated always as identity primary key, path text not null, visitor_hash text not null, created_at timestamptz not null default now()
);
create table public.rate_limits (
  id bigint generated always as identity primary key, fingerprint text not null, scope text not null, created_at timestamptz not null default now()
);
create index photos_theme_position_idx on public.photos(theme_slug, position);
create index page_views_created_idx on public.page_views(created_at);
create index rate_limits_lookup_idx on public.rate_limits(fingerprint, scope, created_at);

insert into public.themes(slug,title,intro,position) values
('la-faune','La Faune','Rencontres furtives et présences sauvages.',0),
('la-flore','La Flore','Textures, lumière et délicatesse du vivant.',1),
('noir-blanc','Noir & Blanc','La lumière ramenée à l’essentiel.',2),
('photo-de-rue','Photo de rue','Fragments urbains et gestes spontanés.',3),
('paysages-ambiances','Paysages & Ambiances','Silences, horizons et atmosphères.',4)
on conflict do nothing;

alter table public.themes enable row level security;
alter table public.photos enable row level security;
alter table public.reviews enable row level security;
alter table public.contact_messages enable row level security;
alter table public.page_views enable row level security;
alter table public.rate_limits enable row level security;

create function public.is_admin() returns boolean language sql stable security definer set search_path = '' as $$
  select coalesce((select lower(auth.jwt()->>'email') = 'jeremypaquotdesign@gmail.com'), false)
$$;
revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated;

create policy "public themes are readable" on public.themes for select using (true);
create policy "public photos are readable" on public.photos for select using (is_public);
create policy "reviews are readable" on public.reviews for select using (true);
create policy "admin manages themes" on public.themes for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin manages photos" on public.photos for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin manages reviews" on public.reviews for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin reads messages" on public.contact_messages for select to authenticated using (public.is_admin());
create policy "admin deletes messages" on public.contact_messages for delete to authenticated using (public.is_admin());
create policy "admin reads analytics" on public.page_views for select to authenticated using (public.is_admin());

insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values ('photos','photos',true,26214400,array['image/jpeg','image/png','image/webp','image/avif']) on conflict (id) do update set public=true;
create policy "public photo files" on storage.objects for select using (bucket_id='photos');
create policy "admin uploads photo files" on storage.objects for insert to authenticated with check (bucket_id='photos' and public.is_admin());
create policy "admin updates photo files" on storage.objects for update to authenticated using (bucket_id='photos' and public.is_admin());
create policy "admin deletes photo files" on storage.objects for delete to authenticated using (bucket_id='photos' and public.is_admin());
