-- التحديات الحيّة (سباق بين الطلاب) — شغّل هذا الملف كاملاً مرّة واحدة في Supabase ← SQL Editor.
-- لا بيانات شخصية: الاسم الأول فقط، والغرف تُحذف تلقائياً بعد 6 ساعات.
-- الأمان: RLS مفعَّلة بلا أيّ سياسة على الجداول، فلا يقرؤها أو يكتبها أحد مباشرةً؛ كل شيء عبر الدوالّ أدناه.

create extension if not exists pgcrypto;

create table if not exists public.ch_rooms (
  code        text primary key,
  app         text not null,
  mode        text not null default 'race',      -- race | smart
  seed        int  not null,
  n           int  not null default 10,
  host_token  text not null,
  status      text not null default 'waiting',  -- waiting | playing
  created_at  timestamptz not null default now(),
  started_at  timestamptz
);
create table if not exists public.ch_players (
  code   text not null references public.ch_rooms(code) on delete cascade,
  slot   int  not null,
  token  text not null,
  name   text not null,
  primary key (code, slot),
  unique (code, token)
);
create table if not exists public.ch_answers (
  code  text not null references public.ch_rooms(code) on delete cascade,
  q     int  not null,
  slot  int  not null,
  ok    boolean not null,
  race  boolean not null default false,
  ms    int  not null default 0,
  ts    timestamptz not null default now(),
  primary key (code, q, slot)
);
-- في السباق: أول إجابة صحيحة فقط تفوز بالسؤال (ذرّية).
create unique index if not exists ch_one_winner on public.ch_answers (code, q) where ok and race;

alter table public.ch_rooms   enable row level security;
alter table public.ch_players enable row level security;
alter table public.ch_answers enable row level security;
revoke all on public.ch_rooms, public.ch_players, public.ch_answers from anon, authenticated;

create or replace function public.ch_create(p_app text, p_mode text, p_seed int, p_n int, p_name text, p_token text)
returns text language plpgsql security definer set search_path = public as $$
declare c text; i int := 0;
begin
  if length(coalesce(p_token,'')) < 8 then raise exception 'bad token'; end if;
  delete from ch_rooms where created_at < now() - interval '6 hours';
  if (select count(*) from ch_rooms where host_token = p_token and created_at > now() - interval '10 minutes') > 8 then
    raise exception 'too many rooms';
  end if;
  loop
    c := upper(substr(translate(encode(gen_random_bytes(6),'base64'),'+/=OIL01',''),1,5));
    exit when length(c) = 5 and not exists (select 1 from ch_rooms where code = c);
    i := i + 1; if i > 20 then raise exception 'code'; end if;
  end loop;
  insert into ch_rooms(code,app,mode,seed,n,host_token) values (c, left(p_app,40), case when p_mode='smart' then 'smart' else 'race' end, p_seed, greatest(5,least(p_n,20)), p_token);
  insert into ch_players(code,slot,token,name) values (c,1,p_token,left(coalesce(nullif(trim(p_name),''),'لاعب'),20));
  return c;
end $$;

create or replace function public.ch_join(p_code text, p_name text, p_token text)
returns json language plpgsql security definer set search_path = public as $$
declare r ch_rooms; s int;
begin
  select * into r from ch_rooms where code = upper(p_code);
  if not found then return json_build_object('err','notfound'); end if;
  if exists (select 1 from ch_players where code = r.code and token = p_token) then
    return json_build_object('ok',true,'slot',(select slot from ch_players where code=r.code and token=p_token));
  end if;
  if r.status <> 'waiting' then return json_build_object('err','started'); end if;
  select coalesce(max(slot),0)+1 into s from ch_players where code = r.code;
  if s > 4 then return json_build_object('err','full'); end if;
  insert into ch_players(code,slot,token,name) values (r.code,s,p_token,left(coalesce(nullif(trim(p_name),''),'لاعب'),20));
  return json_build_object('ok',true,'slot',s);
end $$;

create or replace function public.ch_start(p_code text, p_token text)
returns boolean language plpgsql security definer set search_path = public as $$
begin
  update ch_rooms set status='playing', started_at=now()
   where code = upper(p_code) and host_token = p_token and status='waiting'
     and (select count(*) from ch_players where code = upper(p_code)) >= 2;
  return found;
end $$;

create or replace function public.ch_answer(p_code text, p_token text, p_q int, p_ok boolean, p_ms int)
returns text language plpgsql security definer set search_path = public as $$
declare r ch_rooms; s int;
begin
  select * into r from ch_rooms where code = upper(p_code) and status='playing';
  if not found then return 'closed'; end if;
  select slot into s from ch_players where code = r.code and token = p_token;
  if s is null or p_q < 0 or p_q >= r.n then return 'closed'; end if;
  begin
    insert into ch_answers(code,q,slot,ok,race,ms) values (r.code,p_q,s,p_ok,r.mode='race',greatest(0,least(coalesce(p_ms,0),120000)));
  exception when unique_violation then
    if exists (select 1 from ch_answers where code=r.code and q=p_q and slot=s) then return 'dup'; end if;
    -- خسر السبق: سجّلها كإجابة غير فائزة
    insert into ch_answers(code,q,slot,ok,race,ms) values (r.code,p_q,s,false,r.mode='race',greatest(0,least(coalesce(p_ms,0),120000)))
      on conflict do nothing;
    return 'late';
  end;
  return case when p_ok then 'won' else 'wrong' end;
end $$;

create or replace function public.ch_state(p_code text)
returns json language sql security definer set search_path = public stable as $$
  select json_build_object(
    'app', r.app, 'mode', r.mode, 'seed', r.seed, 'n', r.n, 'status', r.status,
    'players', (select coalesce(json_agg(json_build_object('slot',p.slot,'name',p.name,
        'score',(select count(*) from ch_answers a where a.code=p.code and a.slot=p.slot and a.ok),
        'done',(select count(*) from ch_answers a where a.code=p.code and a.slot=p.slot),
        'ms',(select coalesce(sum(a.ms),0) from ch_answers a where a.code=p.code and a.slot=p.slot and a.ok)
      ) order by p.slot),'[]'::json) from ch_players p where p.code=r.code),
    'answers', (select coalesce(json_agg(json_build_object('q',a.q,'slot',a.slot,'ok',a.ok) order by a.q,a.ts),'[]'::json) from ch_answers a where a.code=r.code)
  ) from ch_rooms r where r.code = upper(p_code)
$$;

grant execute on function public.ch_create(text,text,int,int,text,text) to anon;
grant execute on function public.ch_join(text,text,text) to anon;
grant execute on function public.ch_start(text,text) to anon;
grant execute on function public.ch_answer(text,text,int,boolean,int) to anon;
grant execute on function public.ch_state(text) to anon;
