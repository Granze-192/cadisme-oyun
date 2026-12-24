-- CasinoVril hesap sistemi. Supabase > SQL Editor içinde bir kez çalıştırılır, tekrar çalıştırmak güvenlidir.
-- Tablolar "gizli" şemasında durur ve API'ye kapalıdır; oyun yalnızca aşağıdaki vril_* fonksiyonlarını çağırabilir.
-- Şifreler bcrypt ile, oturum anahtarları SHA-256 ile saklanır. Düz şifre hiçbir yerde tutulmaz.
create schema if not exists gizli;
revoke all on schema gizli from public, anon, authenticated;
create extension if not exists pgcrypto with schema extensions;
create sequence if not exists gizli.oda_sira start 701;
create table if not exists gizli.oyuncu(
  id bigint generated always as identity primary key,
  nick text not null, nick_k text not null unique, sifre text not null,
  oda_no int not null default nextval('gizli.oda_sira'),
  veri jsonb not null default '{}'::jsonb, para bigint not null default 0,
  belirtec bytea unique, hatali int not null default 0, kilit timestamptz,
  kuruldu timestamptz not null default now(), guncel timestamptz not null default now());
create index if not exists oyuncu_para on gizli.oyuncu(para desc);
create table if not exists gizli.kayit_log(ip text not null, t timestamptz not null default now());
alter table gizli.oyuncu enable row level security;
alter table gizli.kayit_log enable row level security;

create or replace function gizli.sade(x text) returns text language sql immutable set search_path='' as
$f$ select lower(translate(x,'İIıĞÜŞÖÇ','iiiğüşöç')) $f$;
create or replace function gizli.ip() returns text language sql stable set search_path='' as
$f$ select coalesce(split_part(nullif(current_setting('request.headers',true),'')::json->>'x-forwarded-for',',',1),'?') $f$;
create or replace function gizli.oturum(p_id bigint) returns jsonb language plpgsql set search_path='' as $f$
declare t text := encode(extensions.gen_random_bytes(24),'hex'); r gizli.oyuncu;
begin
  update gizli.oyuncu set belirtec=extensions.digest(t,'sha256'), hatali=0, kilit=null where id=p_id returning * into r;
  return jsonb_build_object('belirtec',t,'nick',r.nick,'oda',r.oda_no,'veri',r.veri);
end $f$;

create or replace function public.vril_kayit(p_nick text, p_sifre text) returns jsonb language plpgsql security definer set search_path='' as $f$
declare i bigint; a text := gizli.ip();
begin
  if p_nick is null or p_nick !~ '^[A-Za-z0-9_ÇĞİÖŞÜçğıöşü]{3,14}$' then return jsonb_build_object('hata','Kullanıcı adı 3-14 karakter olmalı; harf, rakam ve alt çizgi kullanılabilir.'); end if;
  if p_sifre is null or length(p_sifre)<6 or octet_length(p_sifre)>72 then return jsonb_build_object('hata','Şifre en az 6 karakter olmalı.'); end if;
  delete from gizli.kayit_log where t < now()-interval '1 hour';
  if (select count(*) from gizli.kayit_log where ip=a) >= 10 then return jsonb_build_object('hata','Bu ağdan çok fazla hesap açıldı. Bir saat sonra dene.'); end if;
  insert into gizli.oyuncu(nick,nick_k,sifre) values(p_nick,gizli.sade(p_nick),extensions.crypt(p_sifre,extensions.gen_salt('bf',9))) on conflict(nick_k) do nothing returning id into i;
  if i is null then return jsonb_build_object('hata','Bu kullanıcı adı alınmış.'); end if;
  insert into gizli.kayit_log(ip) values(a);
  return gizli.oturum(i);
end $f$;

create or replace function public.vril_giris(p_nick text, p_sifre text) returns jsonb language plpgsql security definer set search_path='' as $f$
declare r gizli.oyuncu;
begin
  select * into r from gizli.oyuncu where nick_k=gizli.sade(p_nick) for update;
  if not found then perform extensions.crypt(coalesce(p_sifre,''),extensions.gen_salt('bf',9)); return jsonb_build_object('hata','Kullanıcı adı veya şifre yanlış.'); end if;
  if r.kilit > now() then return jsonb_build_object('hata','Çok fazla yanlış deneme. Birkaç dakika sonra tekrar dene.'); end if;
  if r.sifre is distinct from extensions.crypt(coalesce(p_sifre,''),r.sifre) then
    update gizli.oyuncu set hatali=case when hatali>=7 then 0 else hatali+1 end, kilit=case when hatali>=7 then now()+interval '5 minutes' end where id=r.id;
    return jsonb_build_object('hata','Kullanıcı adı veya şifre yanlış.');
  end if;
  return gizli.oturum(r.id);
end $f$;

create or replace function public.vril_yukle(p_belirtec text) returns jsonb language plpgsql security definer set search_path='' as $f$
declare r gizli.oyuncu;
begin
  select * into r from gizli.oyuncu where belirtec=extensions.digest(p_belirtec,'sha256');
  if not found then return jsonb_build_object('hata','oturum'); end if;
  return jsonb_build_object('belirtec',p_belirtec,'nick',r.nick,'oda',r.oda_no,'veri',r.veri);
end $f$;

create or replace function public.vril_kaydet(p_belirtec text, p_veri jsonb) returns jsonb language plpgsql security definer set search_path='' as $f$
declare p numeric;
begin
  if p_veri is null or jsonb_typeof(p_veri)<>'object' or octet_length(p_veri::text)>120000 or jsonb_typeof(p_veri->'para') is distinct from 'number' then return jsonb_build_object('hata','bozuk'); end if;
  p := floor((p_veri->>'para')::numeric);
  if p<0 or p>1e15 then return jsonb_build_object('hata','bozuk'); end if;
  update gizli.oyuncu set veri=p_veri, para=p::bigint, guncel=now() where belirtec=extensions.digest(p_belirtec,'sha256');
  if not found then return jsonb_build_object('hata','oturum'); end if;
  return jsonb_build_object('tamam',true);
end $f$;

create or replace function public.vril_sifre(p_belirtec text, p_eski text, p_yeni text) returns jsonb language plpgsql security definer set search_path='' as $f$
declare r gizli.oyuncu;
begin
  select * into r from gizli.oyuncu where belirtec=extensions.digest(p_belirtec,'sha256') for update;
  if not found then return jsonb_build_object('hata','oturum'); end if;
  if r.sifre is distinct from extensions.crypt(coalesce(p_eski,''),r.sifre) then return jsonb_build_object('hata','Eski şifre yanlış.'); end if;
  if p_yeni is null or length(p_yeni)<6 or octet_length(p_yeni)>72 then return jsonb_build_object('hata','Yeni şifre en az 6 karakter olmalı.'); end if;
  update gizli.oyuncu set sifre=extensions.crypt(p_yeni,extensions.gen_salt('bf',9)) where id=r.id;
  return jsonb_build_object('tamam',true);
end $f$;

create or replace function public.vril_liste() returns jsonb language sql stable security definer set search_path='' as $f$
  select coalesce(jsonb_agg(x),'[]'::jsonb) from (select nick, para, veri->'rozSec' as roz, coalesce((veri->'ist'->>'xp')::numeric,0) as xp from gizli.oyuncu order by para desc, id limit 20) x
$f$;

revoke all on all functions in schema gizli from public, anon, authenticated;
revoke all on function public.vril_kayit(text,text), public.vril_giris(text,text), public.vril_yukle(text), public.vril_kaydet(text,jsonb), public.vril_sifre(text,text,text), public.vril_liste() from public;
grant execute on function public.vril_kayit(text,text), public.vril_giris(text,text), public.vril_yukle(text), public.vril_kaydet(text,jsonb), public.vril_sifre(text,text,text), public.vril_liste() to anon, authenticated;
notify pgrst, 'reload schema';
select 'CasinoVril hazır' as durum;
