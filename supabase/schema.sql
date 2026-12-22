-- Red Tigers: Join Us -> board approval -> activate account -> log in.
create type app_role as enum ('user', 'member', 'admin');
create type application_status as enum ('pending', 'approved', 'rejected');

-- One row per member. Created by the board when it approves an application.
-- user_id stays NULL until the member activates the account (sets a password).
create table public.profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid unique references auth.users on delete set null,
  email text not null,
  full_name text not null default '',
  role app_role not null default 'member',
  fee_paid_year int,
  created_at timestamptz not null default now()
);
create unique index profiles_email_key on public.profiles (lower(email));

-- "Join Us" submissions (everything the form collects, incl. consents)
create table public.applications (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  full_name text not null,
  category text not null,
  data jsonb not null,
  status application_status not null default 'pending',
  decided_at timestamptz,
  created_at timestamptz not null default now()
);
create unique index one_pending_application on public.applications (lower(email)) where status = 'pending';

create table public.events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  type text not null default 'Networking',
  place text not null default 'Wiesbaden',
  blurb text not null default '',
  starts_at timestamptz not null,
  members_only boolean not null default false,
  created_at timestamptz not null default now()
);

-- helpers
create function public.current_app_role() returns app_role
  language sql stable security definer set search_path = public
  as $$ select role from profiles where user_id = auth.uid() $$;
create function public.is_admin() returns boolean
  language sql stable security definer set search_path = public
  as $$ select coalesce(current_app_role() = 'admin', false) $$;
create function public.is_member() returns boolean
  language sql stable security definer set search_path = public
  as $$ select coalesce(current_app_role() in ('member', 'admin'), false) $$;

-- ACTIVATION GATE: an auth account can only be created for an approved e-mail.
create function public.handle_new_user() returns trigger
  language plpgsql security definer set search_path = public
  as $$ begin
    update profiles set user_id = new.id where lower(email) = lower(new.email) and user_id is null;
    if not found then raise exception 'No approved membership for this email'; end if;
    return new;
  end $$;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- Join Us (callable without login)
create function public.submit_application(p_full_name text, p_email text, p_category text, p_data jsonb)
  returns void language plpgsql security definer set search_path = public
  as $$ begin
    if exists (select 1 from profiles where lower(email) = lower(p_email)) then
      raise exception 'This email already belongs to a member. Please log in.';
    end if;
    if exists (select 1 from applications where lower(email) = lower(p_email) and status = 'pending') then
      raise exception 'You already have an open application.';
    end if;
    insert into applications (email, full_name, category, data) values (lower(p_email), p_full_name, p_category, p_data);
  end $$;
grant execute on function public.submit_application(text, text, text, jsonb) to anon, authenticated;

-- Board decision (statutes § 4 (2)); approving creates the member row
create function public.decide_application(p_id uuid, p_approve boolean)
  returns void language plpgsql security definer set search_path = public
  as $$ declare a applications; begin
    if not is_admin() then raise exception 'Admin rights required'; end if;
    select * into a from applications where id = p_id and status = 'pending' for update;
    if not found then raise exception 'Application not found or already decided'; end if;
    update applications set status = (case when p_approve then 'approved' else 'rejected' end)::application_status, decided_at = now() where id = p_id;
    if p_approve then
      insert into profiles (email, full_name, role) values (a.email, a.full_name, 'member') on conflict do nothing;
    end if;
  end $$;

alter table public.profiles enable row level security;
alter table public.applications enable row level security;
alter table public.events enable row level security;

create policy "read own profile or admin" on public.profiles for select using (user_id = auth.uid() or is_admin());
create policy "admin updates profiles"    on public.profiles for update using (is_admin()) with check (is_admin());
create policy "admin reads applications"  on public.applications for select using (is_admin());
-- no insert/update policies on applications or profiles: only the functions above change them

create policy "read events (members-only hidden)" on public.events for select using (not members_only or is_member());
create policy "admin manages events"              on public.events for all using (is_admin()) with check (is_admin());

-- FIRST ADMIN (board): add the e-mail, then open the app -> Log in -> Activate account.
-- insert into public.profiles (email, full_name, role) values ('chair@example.org', 'Selvaraj Kannaiyan', 'admin');