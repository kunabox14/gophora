-- =====================================================================
-- GOPHORA V2.0 — Dashboards (Explorer / Empresa) y Academia de IA
-- Añade: propiedad de proyectos + tablas de academia, con RLS y seed.
-- =====================================================================

-- ---------------------------------------------------------------------
-- PROPIEDAD DE PROYECTOS (para el dashboard de Empresa)
-- ---------------------------------------------------------------------
alter table public.projects
  add column if not exists owner_id uuid references auth.users (id) on delete set null;

create index if not exists idx_projects_owner on public.projects (owner_id);

-- Inserción/edición de proyectos por su dueño (empresa).
drop policy if exists "projects_owner_insert" on public.projects;
create policy "projects_owner_insert"
  on public.projects for insert
  with check (auth.uid() = owner_id);

drop policy if exists "projects_owner_update" on public.projects;
create policy "projects_owner_update"
  on public.projects for update
  using (auth.uid() = owner_id)
  with check (auth.uid() = owner_id);

-- ---------------------------------------------------------------------
-- ACADEMIA DE IA
-- ---------------------------------------------------------------------
create table if not exists public.courses (
  id             uuid primary key default gen_random_uuid(),
  slug           text unique not null,
  title          text not null,
  summary        text not null,
  level          text not null default 'Inicial'
                   check (level in ('Inicial', 'Intermedio', 'Avanzado')),
  duration_label text not null default '1h',
  accent         text not null default 'flame',
  position       integer not null default 0,
  created_at     timestamptz not null default now()
);

create table if not exists public.lessons (
  id             uuid primary key default gen_random_uuid(),
  course_id      uuid not null references public.courses (id) on delete cascade,
  position       integer not null default 0,
  title          text not null,
  duration_label text not null default '8 min',
  kind           text not null default 'video'
                   check (kind in ('video', 'practica', 'reto')),
  created_at     timestamptz not null default now()
);

create table if not exists public.enrollments (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references auth.users (id) on delete cascade,
  course_id   uuid not null references public.courses (id) on delete cascade,
  created_at  timestamptz not null default now(),
  unique (user_id, course_id)
);

create table if not exists public.lesson_progress (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid not null references auth.users (id) on delete cascade,
  lesson_id    uuid not null references public.lessons (id) on delete cascade,
  completed    boolean not null default true,
  completed_at timestamptz not null default now(),
  unique (user_id, lesson_id)
);

create index if not exists idx_lessons_course on public.lessons (course_id);
create index if not exists idx_enrollments_user on public.enrollments (user_id);
create index if not exists idx_lesson_progress_user on public.lesson_progress (user_id);

-- =====================================================================
-- ROW LEVEL SECURITY
-- =====================================================================
alter table public.courses          enable row level security;
alter table public.lessons          enable row level security;
alter table public.enrollments      enable row level security;
alter table public.lesson_progress  enable row level security;

-- Cursos y lecciones: lectura pública.
drop policy if exists "courses_public_read" on public.courses;
create policy "courses_public_read" on public.courses for select using (true);

drop policy if exists "lessons_public_read" on public.lessons;
create policy "lessons_public_read" on public.lessons for select using (true);

-- Matrículas y progreso: solo el dueño.
drop policy if exists "enrollments_owner_all" on public.enrollments;
create policy "enrollments_owner_all"
  on public.enrollments for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "lesson_progress_owner_all" on public.lesson_progress;
create policy "lesson_progress_owner_all"
  on public.lesson_progress for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- =====================================================================
-- SEED — Academia de IA
-- =====================================================================
insert into public.courses (slug, title, summary, level, duration_label, accent, position)
values
  ('fundamentos-ia', 'Fundamentos de IA aplicada', 'Aprende a usar modelos de IA para ejecutar trabajo real desde cero.', 'Inicial', '2h 30m', 'flame', 1),
  ('prompts-produccion', 'Prompting de producción', 'Escribe prompts que generan entregables aprobables, no juguetes.', 'Intermedio', '3h 10m', 'live', 2),
  ('flujos-automatizados', 'Flujos automatizados con IA', 'Encadena herramientas de IA para entregar 10x más rápido.', 'Avanzado', '4h', 'flame', 3)
on conflict (slug) do nothing;

-- Lecciones para el primer curso (ejemplo).
insert into public.lessons (course_id, position, title, duration_label, kind)
select c.id, v.position, v.title, v.duration_label, v.kind
from public.courses c
cross join (values
  (1, 'Qué es ejecutar con IA', '8 min', 'video'),
  (2, 'Tu primer entregable', '12 min', 'practica'),
  (3, 'Cómo se aprueba una entrega', '10 min', 'video'),
  (4, 'Reto: completa una misión', '20 min', 'reto')
) as v(position, title, duration_label, kind)
where c.slug = 'fundamentos-ia'
on conflict do nothing;
