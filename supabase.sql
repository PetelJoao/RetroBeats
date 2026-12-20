-- RetroBeats - Supabase backend setup
-- 1) Tabela de beats + RLS

create table if not exists public.beats (
  id uuid primary key default gen_random_uuid(),
  nome text not null,
  bpm integer not null,
  chave text not null,
  categoria text not null,
  preco numeric not null,
  audio_url text not null,
  created_at timestamptz not null default now()
);

alter table public.beats enable row level security;

-- Policy: leitura pública (anon + authenticated)
create policy if not exists "Public read access"
on public.beats
for select
using (true);

-- Substitua este email pelo email real do admin
-- Ex: 'admin@retrobeats.com'
-- Apenas esse usuário autenticado poderá inserir/editar/excluir.

create policy if not exists "Admin can insert beats"
on public.beats
for insert
to authenticated
with check ((auth.jwt() ->> 'email') = 'admin@retrobeats.com');

create policy if not exists "Admin can update beats"
on public.beats
for update
to authenticated
using ((auth.jwt() ->> 'email') = 'admin@retrobeats.com')
with check ((auth.jwt() ->> 'email') = 'admin@retrobeats.com');

create policy if not exists "Admin can delete beats"
on public.beats
for delete
to authenticated
using ((auth.jwt() ->> 'email') = 'admin@retrobeats.com');


-- 2) Storage bucket para áudios

insert into storage.buckets (id, name, public)
values ('beats-audio', 'beats-audio', true)
on conflict (id) do nothing;

-- Permitir leitura pública dos arquivos do bucket beats-audio
create policy if not exists "Public read beats-audio"
on storage.objects
for select
using (bucket_id = 'beats-audio');

-- Apenas admin autenticado (email específico) pode fazer upload/alterar/excluir
create policy if not exists "Admin write beats-audio"
on storage.objects
for all
to authenticated
using (
  bucket_id = 'beats-audio'
  and (auth.jwt() ->> 'email') = 'admin@retrobeats.com'
)
with check (
  bucket_id = 'beats-audio'
  and (auth.jwt() ->> 'email') = 'admin@retrobeats.com'
);

