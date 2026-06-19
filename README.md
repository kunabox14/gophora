# GOPHORA V2.0

**El mercado en vivo donde ejecutas proyectos reales con IA, aprendes haciendo y cobras al aprobarse la entrega.**

Landing de producción construida con un stack moderno, rápido y orientado a conversión. Diseño inspirado en Linear, Stripe y Vercel, con un motivo propio de "terminal en vivo".

---

## 🧱 Stack

- **Next.js 14** (App Router) + **React 18**
- **TypeScript** (modo estricto)
- **Tailwind CSS** (sistema de tokens centralizado)
- **Supabase** (`@supabase/ssr` + `@supabase/supabase-js`)
- `clsx` + `tailwind-merge` para componer clases

> La home **funciona sin Supabase**: si no hay variables de entorno, los proyectos en vivo se sirven desde datos de respaldo (`services/projects.ts`). Si configuras Supabase, los lee de la base de datos real.

---

## 📁 Estructura

```
app/                  Home, auth (login/signup), SEO (sitemap, robots, OG image)
app/(app)/            Área privada: dashboard (Explorer), empresa, academia
app/(admin)/          Panel de administración (resumen, proyectos, entregas, usuarios)
app/auth/signout/     Route handler de cierre de sesión
components/           Secciones de la home (Navbar, Hero, LiveProjects, Pricing, …)
components/ui/        Primitivos reutilizables (Button, Card, Badge, Input)
components/app/       Shell del área privada (Sidebar, Topbar, StatCard, …)
components/admin/     Shell del panel de administración
components/auth/      Formularios de acceso
content/site.ts       TODO el copy centralizado (fácil de editar)
lib/                  utils (cn), auth (sesión/rol) y clientes de Supabase (client/server/admin/middleware)
services/             Acceso a datos con fallback demo (projects, dashboard, company, academy, admin)
middleware.ts         Refresco de sesión de Supabase en cada request
supabase/             config.toml + migraciones 0001 (base), 0002 (academia) y 0003 (admin)
```

### Rutas

| Ruta | Acceso | Descripción |
| ---- | ------ | ----------- |
| `/` | Pública | Landing de conversión |
| `/login`, `/signup` | Pública | Acceso (Supabase Auth) |
| `/dashboard` | Privada* | Panel del Explorer: misiones, ganancias, proyectos |
| `/empresa`, `/empresa/nuevo` | Privada* | Panel de Empresa: proyectos, postulantes, publicar |
| `/academia`, `/academia/[slug]` | Privada* | Academia de IA: rutas, lecciones, progreso |
| `/admin`, `/admin/*` | Admin** | Panel de administración: resumen, proyectos, entregas, usuarios |

\* *Sin Supabase configurado, el área privada funciona en **modo demo** (datos de ejemplo, sin sesión). Con Supabase configurado, exige sesión y redirige a `/login` si no la hay.*

\*\* *El panel `/admin` exige rol `admin` (campo `role` en `profiles`). Sin Supabase funciona en modo demo. Para operar con datos reales necesita la `SUPABASE_SERVICE_ROLE_KEY` en el servidor. Cómo promover un admin: ver `supabase/migrations/0003_admin.sql`.*

### Cómo crear un administrador

1. Regístrate en `/signup` (crea el usuario).
2. Aplica las migraciones (incluida `0003_admin.sql`).
3. En el SQL Editor de Supabase:
   ```sql
   update public.profiles
   set role = 'admin'
   where id = (select id from auth.users where email = 'tu@correo.com');
   ```
4. Asegúrate de tener `SUPABASE_SERVICE_ROLE_KEY` en el entorno del servidor.

---

## 🚀 Instalación y desarrollo local

Requisitos: **Node.js 18.18+** (recomendado 20 LTS).

```bash
npm install
npm run dev
```

Abre **http://localhost:3000**.

### Scripts disponibles

| Script              | Descripción                          |
| ------------------- | ------------------------------------ |
| `npm run dev`       | Servidor de desarrollo               |
| `npm run build`     | Build de producción                  |
| `npm run start`     | Sirve el build de producción         |
| `npm run lint`      | Linter (ESLint / next core-web-vitals) |
| `npm run typecheck` | Comprobación de tipos (`tsc --noEmit`) |

---

## 🔑 Variables de entorno

Copia `.env.example` a `.env.local` y rellena tus claves:

```bash
cp .env.example .env.local
```

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR-PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key   # SOLO servidor — nunca exponer al cliente
```

> ⚠️ Nunca subas `.env.local` ni la `SERVICE_ROLE_KEY` al repositorio. El `.gitignore` ya excluye `.env*`.

---

## 🗄️ Conectar Supabase

1. Crea un proyecto en [supabase.com](https://supabase.com).
2. En **Project Settings → API** copia la `URL` y la `anon key` a tu `.env.local`.
3. Aplica la migración para crear las tablas, RLS y datos de ejemplo.

**Opción A — SQL Editor (rápido):**
Abre el **SQL Editor** del panel de Supabase, pega el contenido de
`supabase/migrations/0001_init.sql` y ejecútalo.

**Opción B — Supabase CLI:**

```bash
npm i -g supabase
supabase login
supabase link --project-ref YOUR-PROJECT-REF
supabase db push
```

La migración crea las tablas `profiles`, `projects`, `missions` y `participations` con **Row Level Security habilitada**:

- **Lectura pública** de `projects` y `missions`.
- `profiles` y `participations` accesibles **solo por su dueño** (`auth.uid()`).

Una vez configurado, `services/projects.ts` leerá los proyectos reales automáticamente.

---

## ☁️ Deploy en Vercel

1. Sube el repositorio a GitHub.
2. En [vercel.com](https://vercel.com) importa el proyecto (Vercel detecta Next.js automáticamente).
3. En **Settings → Environment Variables** añade:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
4. **Deploy**. Cada push a `main` despliega automáticamente.

> Recuerda actualizar `site.url` en `content/site.ts` con tu dominio de producción para que el SEO, el sitemap y la imagen Open Graph usen la URL correcta.

---

## 🧭 Mantenimiento

- **Editar textos:** todo el copy vive en `content/site.ts`.
- **Tokens de diseño:** colores, tipografía, radios y animaciones en `tailwind.config.ts`.
- **Añadir proyectos:** inserta filas en la tabla `projects` de Supabase (o edita el fallback en `services/projects.ts`).
- **Nuevas secciones:** crea el componente en `components/`, añade su contenido a `content/site.ts` e impórtalo en `app/page.tsx`.

---

## ♿ Accesibilidad y rendimiento

- HTML semántico, `aria-label` en botones de icono, focus rings visibles.
- Respeta `prefers-reduced-motion`.
- Fuentes optimizadas con `next/font`.
- Metadata completa, Open Graph dinámico, `sitemap.xml` y `robots.txt`.

---

© GOPHORA — Ejecuta. Aprende. Cobra.
