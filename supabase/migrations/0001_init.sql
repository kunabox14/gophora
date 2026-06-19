-- =====================================================================
-- GOPHORA V2.0 — Esquema inicial
-- Tablas: profiles, projects, missions, participations
-- Row Level Security HABILITADA en todas las tablas.
-- =====================================================================

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------
-- PROFILES — un registro por usuario autenticado.
-- ---------------------------------------------------------------------
create table if not exists public.profiles (
  id          uuid primary key references auth.users (id) on delete cascade,
  full_name   text,
  avatar_url  text,
  role        text not null default 'explorer',
  bio         text,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- PROJECTS — proyectos reales que se ejecutan en la plataforma.
-- Lectura pública.
-- ---------------------------------------------------------------------
create table if not exists public.projects (
  id              uuid primary key default gen_random_uuid(),
  title           text not null,
  summary         text not null,
  category        text not null default 'General',
  status          text not null default 'live'
                    check (status in ('live', 'delivered')),
  deadline_label  text not null default 'Próximamente',
  reward_cents    integer not null default 0,
  created_at      timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- MISSIONS — tareas concretas dentro de un proyecto.
-- Lectura pública.
-- ---------------------------------------------------------------------
create table if not exists public.missions (
  id            uuid primary key default gen_random_uuid(),
  project_id    uuid not null references public.projects (id) on delete cascade,
  title         text not null,
  description   text,
  reward_cents  integer not null default 0,
  status        text not null default 'open'
                  check (status in ('open', 'in_progress', 'review', 'closed')),
  created_at    timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- PARTICIPATIONS — vínculo entre un usuario y una misión.
-- Accesible solo por su dueño.
-- ---------------------------------------------------------------------
create table if not exists public.participations (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid not null references auth.users (id) on delete cascade,
  mission_id   uuid not null references public.missions (id) on delete cascade,
  status       text not null default 'joined'
                 check (status in ('joined', 'submitted', 'approved', 'rejected')),
  created_at   timestamptz not null default now(),
  unique (user_id, mission_id)
);

create index if not exists idx_missions_project on public.missions (project_id);
create index if not exists idx_participations_user on public.participations (user_id);

-- =====================================================================
-- ROW LEVEL SECURITY
-- =====================================================================
alter table public.profiles       enable row level security;
alter table public.projects       enable row level security;
alter table public.missions       enable row level security;
alter table public.participations enable row level security;

-- PROJECTS: lectura pública
drop policy if exists "projects_public_read" on public.projects;
create policy "projects_public_read"
  on public.projects for select
  using (true);

-- MISSIONS: lectura pública
drop policy if exists "missions_public_read" on public.missions;
create policy "missions_public_read"
  on public.missions for select
  using (true);

-- PROFILES: solo el dueño puede ver/editar su perfil
drop policy if exists "profiles_owner_select" on public.profiles;
create policy "profiles_owner_select"
  on public.profiles for select
  using (auth.uid() = id);

drop policy if exists "profiles_owner_insert" on public.profiles;
create policy "profiles_owner_insert"
  on public.profiles for insert
  with check (auth.uid() = id);

drop policy if exists "profiles_owner_update" on public.profiles;
create policy "profiles_owner_update"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- PARTICIPATIONS: solo el dueño puede ver/gestionar sus participaciones
drop policy if exists "participations_owner_select" on public.participations;
create policy "participations_owner_select"
  on public.participations for select
  using (auth.uid() = user_id);

drop policy if exists "participations_owner_insert" on public.participations;
create policy "participations_owner_insert"
  on public.participations for insert
  with check (auth.uid() = user_id);

drop policy if exists "participations_owner_update" on public.participations;
create policy "participations_owner_update"
  on public.participations for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "participations_owner_delete" on public.participations;
create policy "participations_owner_delete"
  on public.participations for delete
  using (auth.uid() = user_id);

-- =====================================================================
-- DATOS DE EJEMPLO (seed) — proyectos en vivo para la home
-- =====================================================================
insert into public.projects (title, summary, category, status, deadline_label)
values
  ('Video promocional para BIZHUB', 'Pieza de marketing para el lanzamiento de su nueva línea de equipos.', 'Marketing', 'live', 'En 48h'),
  ('Campaña GOPHORA Explorers', 'Concepto creativo y guion para una campaña de comunidad.', 'Marketing', 'delivered', 'Entregado'),
  ('Web App ORIGEN', 'Comercio por suscripción de productos orgánicos de origen local.', 'Web', 'live', 'En 72h'),
  ('Red social a medida', 'Plataforma social completa para una comunidad de nicho.', 'Producto', 'live', 'En 5 días'),
  ('Dashboard de métricas para SaaS', 'Panel de analítica con visualizaciones en tiempo real.', 'Datos', 'live', 'En 60h'),
  ('Identidad de marca para cafetería', 'Sistema visual completo: logo, paleta y aplicaciones.', 'Diseño', 'delivered', 'Entregado')
on conflict do nothing;
