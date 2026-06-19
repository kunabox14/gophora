-- =====================================================================
-- GOPHORA V2.0 — Administración
-- Función is_admin() + políticas RLS para el rol admin.
-- =====================================================================

-- Función SECURITY DEFINER: comprueba si el usuario actual es admin.
-- Se ejecuta con privilegios del owner para evitar recursión de RLS
-- al consultar la propia tabla profiles.
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated, anon;

-- ---------------------------------------------------------------------
-- POLÍTICAS DE ADMIN (acceso total para administradores)
-- ---------------------------------------------------------------------

-- PROFILES
drop policy if exists "profiles_admin_select" on public.profiles;
create policy "profiles_admin_select"
  on public.profiles for select
  using (public.is_admin());

drop policy if exists "profiles_admin_update" on public.profiles;
create policy "profiles_admin_update"
  on public.profiles for update
  using (public.is_admin())
  with check (public.is_admin());

-- PROJECTS
drop policy if exists "projects_admin_all" on public.projects;
create policy "projects_admin_all"
  on public.projects for all
  using (public.is_admin())
  with check (public.is_admin());

-- MISSIONS
drop policy if exists "missions_admin_all" on public.missions;
create policy "missions_admin_all"
  on public.missions for all
  using (public.is_admin())
  with check (public.is_admin());

-- PARTICIPATIONS (aprobar / rechazar entregas)
drop policy if exists "participations_admin_select" on public.participations;
create policy "participations_admin_select"
  on public.participations for select
  using (public.is_admin());

drop policy if exists "participations_admin_update" on public.participations;
create policy "participations_admin_update"
  on public.participations for update
  using (public.is_admin())
  with check (public.is_admin());

-- =====================================================================
-- CÓMO CREAR UN ADMIN
-- ---------------------------------------------------------------------
-- 1. Regístrate normalmente en la app (crea el usuario en auth.users).
-- 2. Asegúrate de tener una fila en profiles con tu id de usuario.
-- 3. Ejecuta (sustituye el correo):
--
--    update public.profiles
--    set role = 'admin'
--    where id = (select id from auth.users where email = 'tu@correo.com');
--
-- El panel /admin usa la SUPABASE_SERVICE_ROLE_KEY en el servidor para
-- las operaciones de administración; estas políticas son defensa adicional.
-- =====================================================================
