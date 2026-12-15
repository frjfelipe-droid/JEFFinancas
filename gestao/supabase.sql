-- Gestão de Equipe: banco online (Supabase, plano gratuito)
-- Cole tudo no Supabase em: SQL Editor > New query > Run.
-- A tabela fica fechada: só as duas funções abaixo leem e gravam,
-- e só para quem tem o código secreto da equipe (incluído no link de conexão).

create table if not exists public.gestao_records (
  ws         text        not null,
  kind       text        not null,
  id         text        not null,
  data       jsonb,
  deleted    boolean     not null default false,
  updated_at timestamptz not null default clock_timestamp(),
  primary key (ws, kind, id)
);
create index if not exists gestao_records_ws_updated on public.gestao_records (ws, updated_at);

alter table public.gestao_records enable row level security;
revoke all on public.gestao_records from anon, authenticated;

create or replace function public.gestao_pull(p_ws text, p_since timestamptz default '1970-01-01')
returns table (kind text, id text, data jsonb, deleted boolean, updated_at timestamptz)
language sql
security definer
set search_path = public
as $$
  select r.kind, r.id, r.data, r.deleted, r.updated_at
  from public.gestao_records r
  where r.ws = p_ws and length(p_ws) >= 32 and r.updated_at >= p_since
  order by r.updated_at;
$$;

create or replace function public.gestao_push(p_ws text, p_rows jsonb)
returns timestamptz
language plpgsql
security definer
set search_path = public
as $$
begin
  if p_ws is null or length(p_ws) < 32 then
    raise exception 'codigo da equipe invalido';
  end if;
  insert into public.gestao_records as r (ws, kind, id, data, deleted, updated_at)
  select p_ws, x->>'kind', x->>'id', x->'data', coalesce((x->>'deleted')::boolean, false), clock_timestamp()
  from jsonb_array_elements(p_rows) as x
  on conflict (ws, kind, id) do update
    set data = excluded.data, deleted = excluded.deleted, updated_at = excluded.updated_at;
  return clock_timestamp();
end;
$$;

revoke all on function public.gestao_pull(text, timestamptz) from public;
revoke all on function public.gestao_push(text, jsonb) from public;
grant execute on function public.gestao_pull(text, timestamptz) to anon, authenticated;
grant execute on function public.gestao_push(text, jsonb) to anon, authenticated;

-- Fotos dos cortes (Supabase Storage). Pode rodar de novo sem problema.
-- A pasta de cada foto começa com o código secreto da equipe, então só quem tem o link acha as fotos.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('gestao-fotos', 'gestao-fotos', true, 3145728, array['image/jpeg'])
on conflict (id) do update set public = true, file_size_limit = 3145728, allowed_mime_types = array['image/jpeg'];

drop policy if exists "gestao fotos enviar" on storage.objects;
create policy "gestao fotos enviar" on storage.objects for insert to anon, authenticated
  with check (bucket_id = 'gestao-fotos' and length((storage.foldername(name))[1]) >= 32);


-- Limpeza automática: as fotos são apagadas depois de 24 horas.
-- O Supabase não deixa apagar arquivos direto pelo banco, então uma Edge Function
-- (gestao-limpar-fotos, verify_jwt desligado) apaga pelo Storage, chamada de hora em hora:
-- create extension if not exists pg_cron;
-- create extension if not exists pg_net;
-- select cron.schedule('gestao-limpar-fotos', '17 * * * *', $$ select net.http_post(
--   url := 'https://SEU-PROJETO.supabase.co/functions/v1/gestao-limpar-fotos',
--   headers := '{"Content-Type": "application/json"}'::jsonb, body := '{}'::jsonb); $$);
