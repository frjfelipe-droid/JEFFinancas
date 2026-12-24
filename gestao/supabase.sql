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


-- Agendamento online para clientes. Pode rodar de novo sem problema.
-- O cliente só recebe um "token" público: nunca o código secreto da equipe.
create table if not exists public.gestao_pub (
  token      text primary key,
  ws         text not null,
  info       jsonb not null,
  updated_at timestamptz not null default now()
);
create index if not exists gestao_pub_ws on public.gestao_pub (ws);
alter table public.gestao_pub enable row level security;
revoke all on public.gestao_pub from anon, authenticated;

create or replace function public.gestao_hm(t text) returns int
language sql immutable as $$ select split_part(t, ':', 1)::int * 60 + split_part(t, ':', 2)::int $$;

-- o chefe publica (ou desliga, com p_info = null) as informações públicas
create or replace function public.gestao_pub_set(p_ws text, p_token text, p_info jsonb)
returns boolean language plpgsql security definer set search_path = public as $$
begin
  if p_ws is null or length(p_ws) < 32 then raise exception 'codigo da equipe invalido'; end if;
  if p_info is null then delete from gestao_pub where ws = p_ws; return false; end if;
  if p_token is null or length(p_token) < 24 then raise exception 'link invalido'; end if;
  if length(p_info::text) > 100000 then raise exception 'dados grandes demais'; end if;
  if exists (select 1 from gestao_pub where token = p_token and ws <> p_ws) then raise exception 'link invalido'; end if;
  delete from gestao_pub where ws = p_ws and token <> p_token;
  insert into gestao_pub (token, ws, info, updated_at) values (p_token, p_ws, p_info, now())
  on conflict (token) do update set info = excluded.info, updated_at = now();
  return true;
end $$;

-- a página do cliente lê: serviços, barbeiros, horário e horários ocupados (sem nomes)
create or replace function public.gestao_pub_get(p_token text)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare v gestao_pub; v_tz text; v_today text;
begin
  select * into v from gestao_pub where token = p_token;
  if not found then raise exception 'agendamento indisponivel'; end if;
  v_tz := coalesce(v.info->>'tz', 'America/Sao_Paulo');
  v_today := to_char(now() at time zone v_tz, 'YYYY-MM-DD');
  return jsonb_build_object(
    'info', v.info,
    'now', to_char(now() at time zone v_tz, 'YYYY-MM-DD"T"HH24:MI'),
    'busy', coalesce((
      select jsonb_agg(jsonb_build_object('d', r.data->>'date', 't', r.data->>'time', 'b', r.data->>'barberId', 'm', coalesce((r.data->>'dur')::int, 30)))
      from gestao_records r
      where r.ws = v.ws and r.kind = 'booking' and not r.deleted
        and r.data->>'status' in ('confirmado', 'chegou', 'concluido') and r.data->>'date' >= v_today), '[]'::jsonb));
end $$;

-- o cliente marca um horário (tudo conferido aqui no servidor)
create or replace function public.gestao_book(p_token text, p_b jsonb)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  v gestao_pub; v_tz text; v_now timestamp; v_date date; v_t int; v_open int; v_close int; v_slot int; v_days int;
  s jsonb; b jsonb; v_dur int; v_bid text; v_bname text; v_name text; v_phone text; v_id text; v_code text; v_ms bigint; v_body text;
begin
  select * into v from gestao_pub where token = p_token for update; -- um agendamento por vez em cada barbearia
  if not found then raise exception 'agendamento indisponivel'; end if;
  v_tz := coalesce(v.info->>'tz', 'America/Sao_Paulo');
  v_now := now() at time zone v_tz;
  v_name := btrim(regexp_replace(coalesce(p_b->>'name', ''), '\s+', ' ', 'g'));
  v_phone := regexp_replace(coalesce(p_b->>'phone', ''), '\D', '', 'g');
  if length(v_name) < 2 or length(v_name) > 60 then raise exception 'informe seu nome'; end if;
  if length(v_phone) < 10 or length(v_phone) > 13 then raise exception 'whatsapp invalido'; end if;
  begin v_date := (p_b->>'date')::date; exception when others then raise exception 'data invalida'; end;
  if coalesce(p_b->>'time', '') !~ '^\d{2}:\d{2}$' then raise exception 'horario invalido'; end if;
  v_t := gestao_hm(p_b->>'time');
  v_open := gestao_hm(coalesce(v.info->>'open', '09:00'));
  v_close := gestao_hm(coalesce(v.info->>'close', '23:59'));
  v_slot := greatest(10, coalesce((v.info->>'slot')::int, 30));
  v_days := least(60, greatest(1, coalesce((v.info->>'days')::int, 14)));
  if v_date < v_now::date or v_date > v_now::date + v_days then raise exception 'data fora do periodo'; end if;
  if coalesce(v.info->'closed', '[]'::jsonb) @> to_jsonb(extract(dow from v_date)::int) then raise exception 'a barbearia nao abre neste dia'; end if;
  select x into s from jsonb_array_elements(coalesce(v.info->'services', '[]'::jsonb)) x where x->>'id' = p_b->>'serviceId';
  if s is null then raise exception 'servico invalido'; end if;
  v_dur := greatest(10, coalesce((s->>'dur')::int, 30));
  if v_t < v_open or v_t + v_dur > v_close or (v_t - v_open) % v_slot <> 0 then raise exception 'horario invalido'; end if;
  if v_date = v_now::date and v_t <= extract(hour from v_now)::int * 60 + extract(minute from v_now)::int then raise exception 'esse horario ja passou'; end if;
  if (select count(*) from gestao_records r where r.ws = v.ws and r.kind = 'booking' and r.data->>'source' = 'online' and r.updated_at > now() - interval '1 hour') >= 40 then
    raise exception 'muitos agendamentos agora, tente mais tarde'; end if;
  if (select count(*) from gestao_records r where r.ws = v.ws and r.kind = 'booking' and not r.deleted and r.data->>'phone' = v_phone
      and r.data->>'status' = 'confirmado' and r.data->>'date' >= v_now::date::text) >= 3 then
    raise exception 'voce ja tem 3 horarios marcados'; end if;
  if not exists (select 1 from jsonb_array_elements(coalesce(v.info->'barbers', '[]'::jsonb)) x where coalesce(p_b->>'barberId', '') in ('', x->>'id')) then
    raise exception 'barbeiro invalido'; end if;
  -- barbeiro escolhido, ou o mais livre do dia quando for "qualquer um"
  for b in
    select x from jsonb_array_elements(v.info->'barbers') x
    where coalesce(p_b->>'barberId', '') in ('', x->>'id')
    order by (select count(*) from gestao_records r where r.ws = v.ws and r.kind = 'booking' and not r.deleted and r.data->>'barberId' = x->>'id' and r.data->>'date' = v_date::text), random()
  loop
    if not exists (
      select 1 from gestao_records r
      where r.ws = v.ws and r.kind = 'booking' and not r.deleted and r.data->>'barberId' = b->>'id' and r.data->>'date' = v_date::text
        and r.data->>'status' in ('confirmado', 'chegou', 'concluido')
        and gestao_hm(r.data->>'time') < v_t + v_dur and v_t < gestao_hm(r.data->>'time') + coalesce((r.data->>'dur')::int, 30)) then
      v_bid := b->>'id'; v_bname := b->>'name'; exit;
    end if;
  end loop;
  if v_bid is null then raise exception 'horario ocupado'; end if;
  v_id := 'ag' || substr(md5(random()::text || clock_timestamp()::text), 1, 12);
  v_code := substr(md5(random()::text || v_id || clock_timestamp()::text), 1, 12);
  v_ms := (extract(epoch from clock_timestamp()) * 1000)::bigint;
  insert into gestao_records (ws, kind, id, data) values (v.ws, 'booking', v_id, jsonb_build_object(
    'id', v_id, 'name', v_name, 'phone', v_phone, 'serviceId', s->>'id', 'serviceName', s->>'name',
    'price', coalesce((s->>'price')::numeric, 0), 'dur', v_dur, 'barberId', v_bid, 'date', v_date::text, 'time', p_b->>'time',
    'status', 'confirmado', 'source', 'online', 'code', v_code, 'createdAt', v_ms));
  v_body := v_name || ' · ' || (s->>'name') || ' · ' || to_char(v_date, 'DD/MM') || ' às ' || (p_b->>'time') || ' com ' || v_bname;
  insert into gestao_records (ws, kind, id, data) values
    (v.ws, 'notif', 'nb' || v_id, jsonb_build_object('id', 'nb' || v_id, 'at', v_ms, 'to', 'chefe', 'title', '📅 Novo agendamento', 'body', v_body, 'kind', 'agenda', 'from', 'system')),
    (v.ws, 'notif', 'nc' || v_id, jsonb_build_object('id', 'nc' || v_id, 'at', v_ms, 'to', v_bid, 'title', '📅 Novo cliente agendado', 'body', v_body, 'kind', 'agenda', 'from', 'system'));
  return jsonb_build_object('id', v_id, 'code', v_code, 'barberId', v_bid, 'barberName', v_bname, 'serviceName', s->>'name',
    'price', coalesce((s->>'price')::numeric, 0), 'date', v_date::text, 'time', p_b->>'time', 'dur', v_dur, 'status', 'confirmado');
end $$;

-- o cliente vê a situação dos próprios agendamentos (precisa do código de cada um)
create or replace function public.gestao_book_mine(p_token text, p_list jsonb)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare v gestao_pub;
begin
  select * into v from gestao_pub where token = p_token;
  if not found then return '[]'::jsonb; end if;
  return coalesce((
    select jsonb_agg(jsonb_build_object('id', r.id, 'status', case when r.deleted then 'cancelado' else r.data->>'status' end,
      'date', r.data->>'date', 'time', r.data->>'time', 'serviceName', r.data->>'serviceName', 'barberId', r.data->>'barberId'))
    from (select x from jsonb_array_elements(coalesce(p_list, '[]'::jsonb)) x limit 10) q
    join gestao_records r on r.ws = v.ws and r.kind = 'booking' and r.id = q.x->>'id' and r.data->>'code' = q.x->>'code'), '[]'::jsonb);
end $$;

-- o cliente cancela o próprio agendamento
create or replace function public.gestao_book_cancel(p_token text, p_id text, p_code text)
returns boolean language plpgsql security definer set search_path = public as $$
declare v gestao_pub; r gestao_records; v_now timestamp; v_ms bigint; v_body text;
begin
  select * into v from gestao_pub where token = p_token;
  if not found then raise exception 'agendamento indisponivel'; end if;
  select * into r from gestao_records x where x.ws = v.ws and x.kind = 'booking' and x.id = p_id and not x.deleted and x.data->>'code' = p_code for update;
  if not found then raise exception 'agendamento nao encontrado'; end if;
  if r.data->>'status' <> 'confirmado' then raise exception 'esse agendamento nao pode mais ser cancelado'; end if;
  v_now := now() at time zone coalesce(v.info->>'tz', 'America/Sao_Paulo');
  if (r.data->>'date')::date + make_interval(mins => gestao_hm(r.data->>'time')) < v_now then raise exception 'esse horario ja passou'; end if;
  v_ms := (extract(epoch from clock_timestamp()) * 1000)::bigint;
  update gestao_records set data = data || jsonb_build_object('status', 'cancelado', 'canceledBy', 'cliente', 'canceledAt', v_ms), updated_at = clock_timestamp()
  where ws = r.ws and kind = 'booking' and id = r.id;
  v_body := (r.data->>'name') || ' cancelou ' || (r.data->>'serviceName') || ' de ' || to_char((r.data->>'date')::date, 'DD/MM') || ' às ' || (r.data->>'time');
  insert into gestao_records (ws, kind, id, data) values
    (v.ws, 'notif', 'nx' || r.id, jsonb_build_object('id', 'nx' || r.id, 'at', v_ms, 'to', 'chefe', 'title', 'Agendamento cancelado', 'body', v_body, 'kind', 'agenda', 'from', 'system')),
    (v.ws, 'notif', 'ny' || r.id, jsonb_build_object('id', 'ny' || r.id, 'at', v_ms, 'to', r.data->>'barberId', 'title', 'Agendamento cancelado', 'body', v_body, 'kind', 'agenda', 'from', 'system'))
  on conflict (ws, kind, id) do nothing;
  return true;
end $$;

revoke all on function public.gestao_pub_set(text, text, jsonb) from public;
revoke all on function public.gestao_pub_get(text) from public;
revoke all on function public.gestao_book(text, jsonb) from public;
revoke all on function public.gestao_book_mine(text, jsonb) from public;
revoke all on function public.gestao_book_cancel(text, text, text) from public;
grant execute on function public.gestao_pub_set(text, text, jsonb) to anon, authenticated;
grant execute on function public.gestao_pub_get(text) to anon, authenticated;
grant execute on function public.gestao_book(text, jsonb) to anon, authenticated;
grant execute on function public.gestao_book_mine(text, jsonb) to anon, authenticated;
grant execute on function public.gestao_book_cancel(text, text, text) to anon, authenticated;
