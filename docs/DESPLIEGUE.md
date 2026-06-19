# 🚀 Guía de despliegue de GOPHORA V2.0

**Cómo poner GOPHORA en internet, paso a paso: Supabase + dominio Namecheap + hosting.**

Esta guía está pensada para que cualquier persona, incluso sin experiencia técnica, pueda dejar la plataforma funcionando perfectamente.

---

## 📌 Antes de empezar: entiende qué tipo de hosting necesitas

GOPHORA está hecha con **Next.js** (con renderizado en servidor, sesiones, panel de administración y acciones de servidor). Esto significa que **NO es una web estática**: necesita un servidor que ejecute **Node.js**.

Tienes dos caminos:

| Camino | Dificultad | Recomendado para |
| ------ | ---------- | ---------------- |
| **A. Vercel** (recomendado) | ⭐ Fácil | Todos. Es gratis, está hecho por los creadores de Next.js y funciona sin configurar servidores. |
| **B. cPanel / hosting propio** | ⭐⭐⭐ Avanzado | Solo si tu plan de hosting tiene "Setup Node.js App" y quieres alojarlo tú. |

> ⚠️ **Importante:** El hosting compartido típico de cPanel (el que sirve webs PHP/WordPress) **no ejecuta Next.js** salvo que ofrezca la opción **"Setup Node.js App"**. Por eso, lo más sencillo y robusto es **alojar la app en Vercel** y usar tu **dominio de Namecheap** apuntando hacia allí. El cPanel lo usarás, como mucho, para gestionar el correo o el DNS.

Sea cual sea el camino, **Supabase** (la base de datos) se configura igual.

---

# PARTE 1 · Configurar Supabase (base de datos)

Esto es obligatorio en todos los casos.

### 1.1. Crear el proyecto
1. Entra en [supabase.com](https://supabase.com) y crea una cuenta (puedes usar tu correo o GitHub).
2. Pulsa **New project**.
3. Rellena:
   - **Name:** `gophora`
   - **Database Password:** genera una contraseña segura y **guárdala** (la necesitarás para administrar la base de datos).
   - **Region:** elige la más cercana a tus usuarios (ej. *East US* o *South America (São Paulo)*).
4. Pulsa **Create new project** y espera 1–2 minutos a que se aprovisione.

### 1.2. Copiar las claves (las usarás en el hosting)
En el panel de tu proyecto, ve a **Project Settings** (engranaje) → **API** y copia:

| Clave en Supabase | Variable de entorno | ¿Pública? |
| ----------------- | ------------------- | --------- |
| **Project URL** | `NEXT_PUBLIC_SUPABASE_URL` | Sí |
| **Project API keys → anon public** | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Sí |
| **Project API keys → service_role** | `SUPABASE_SERVICE_ROLE_KEY` | ❌ **SECRETA** — solo servidor |

> 🔒 La `service_role` da acceso total a la base de datos. **Nunca** la publiques, ni la subas a GitHub, ni la pongas en el navegador. Solo va en las variables de entorno del hosting.

### 1.3. Crear las tablas (aplicar las migraciones)
1. En Supabase, ve a **SQL Editor** → **New query**.
2. Abre el archivo `supabase/migrations/0001_init.sql` del proyecto, copia **todo** su contenido, pégalo en el editor y pulsa **Run**.
3. Repite con `supabase/migrations/0002_app.sql`.
4. Repite con `supabase/migrations/0003_admin.sql`.

Con esto quedan creadas las tablas (`profiles`, `projects`, `missions`, `participations`, `courses`, `lessons`, `enrollments`, `lesson_progress`), la seguridad por filas (RLS) y los datos de ejemplo.

### 1.4. Ajustes de autenticación
1. Ve a **Authentication** → **URL Configuration**.
2. En **Site URL** pon la dirección final de tu web (ej. `https://www.gophora.com`).
3. En **Redirect URLs** añade también `https://www.gophora.com` y `https://gophora.com`.
4. (Opcional) En **Authentication → Providers → Email**, decide si quieres exigir confirmación por correo.

> Si aún no tienes el dominio, pon de momento la URL que te dé Vercel (paso 2) y vuelve a actualizarla cuando conectes el dominio.

---

# PARTE 2 · Camino A (recomendado): Desplegar en Vercel

### 2.1. Subir el código a GitHub
1. Crea una cuenta en [github.com](https://github.com) si no la tienes.
2. Crea un repositorio nuevo (botón **New**), por ejemplo `gophora-v2`, **privado**.
3. Sube el proyecto. Desde la carpeta del proyecto, en una terminal:
   ```bash
   git init
   git add .
   git commit -m "GOPHORA V2.0"
   git branch -M main
   git remote add origin https://github.com/TU-USUARIO/gophora-v2.git
   git push -u origin main
   ```
   > El proyecto ya incluye un `.gitignore` que evita subir `node_modules`, `.next` y tus claves (`.env`).

### 2.2. Importar el proyecto en Vercel
1. Entra en [vercel.com](https://vercel.com) y regístrate con tu cuenta de GitHub.
2. Pulsa **Add New… → Project**.
3. Selecciona el repositorio `gophora-v2` y pulsa **Import**.
4. Vercel detectará **Next.js** automáticamente. No cambies nada del build.

### 2.3. Añadir las variables de entorno
Antes de hacer el primer deploy, despliega **Environment Variables** y añade las tres:

| Name | Value |
| ---- | ----- |
| `NEXT_PUBLIC_SUPABASE_URL` | *(tu Project URL de Supabase)* |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | *(tu anon public key)* |
| `SUPABASE_SERVICE_ROLE_KEY` | *(tu service_role key)* |

Déjalas marcadas para **Production** (y también Preview/Development si quieres).

### 2.4. Desplegar
1. Pulsa **Deploy** y espera 1–2 minutos.
2. Vercel te dará una URL del tipo `https://gophora-v2.vercel.app`. Ábrela: la plataforma ya está en internet. 🎉

> Cada vez que hagas `git push` a la rama `main`, Vercel volverá a desplegar automáticamente la nueva versión.

---

# PARTE 3 · Conectar tu dominio de Namecheap

Tienes el dominio en Namecheap y quieres que `www.gophora.com` muestre la plataforma.

### 3.1. Añadir el dominio en Vercel
1. En tu proyecto de Vercel, ve a **Settings → Domains**.
2. Escribe tu dominio `gophora.com` y pulsa **Add**.
3. Añade también `www.gophora.com`.
4. Vercel te mostrará los **registros DNS** que debes crear. Normalmente:
   - Para `gophora.com` (dominio raíz): un registro **A** apuntando a `76.76.21.21`.
   - Para `www.gophora.com`: un registro **CNAME** apuntando a `cname.vercel-dns.com`.

   > Vercel te indicará los valores exactos en pantalla. **Usa siempre los que te muestre Vercel**, por si cambian.

### 3.2. Configurar el DNS en Namecheap
1. Entra en [namecheap.com](https://www.namecheap.com) → **Account → Domain List**.
2. En tu dominio, pulsa **Manage**.
3. Ve a la pestaña **Advanced DNS**.
4. En **Host Records**, borra los registros de aparcamiento que Namecheap pone por defecto (los `CNAME` o `URL Redirect` tipo "parkingpage").
5. Añade los registros que te dio Vercel:

   | Type | Host | Value | TTL |
   | ---- | ---- | ----- | --- |
   | A Record | `@` | `76.76.21.21` | Automatic |
   | CNAME Record | `www` | `cname.vercel-dns.com` | Automatic |

6. Guarda (icono del check verde).

### 3.3. Esperar la propagación
- Los cambios de DNS tardan entre **unos minutos y 24–48 horas** (normalmente < 1 hora).
- En Vercel, **Settings → Domains** mostrará un ✅ verde cuando el dominio esté verificado y con HTTPS activo (Vercel emite el certificado SSL automáticamente y gratis).

### 3.4. Actualizar Supabase con el dominio final
Vuelve a **Supabase → Authentication → URL Configuration** y pon tu dominio real en **Site URL** y **Redirect URLs** (ver paso 1.4).

> 💡 **¿Y si quiero gestionar el DNS desde cPanel en vez de Namecheap?**
> Solo aplica si has cambiado los *nameservers* de tu dominio a los de tu hosting. En ese caso, entra a **cPanel → Zone Editor**, elige tu dominio y crea los mismos registros (A `@ → 76.76.21.21` y CNAME `www → cname.vercel-dns.com`). El concepto es idéntico; solo cambia dónde los creas.

---

# PARTE 4 · Camino B (avanzado): Desplegar en cPanel con Node.js

Usa este camino **solo** si tu plan de hosting tiene la opción **"Setup Node.js App"** y prefieres alojarlo tú. Es más frágil que Vercel.

### 4.1. Requisitos
- Plan de hosting con **Node.js ≥ 18** (busca en cPanel el icono **"Setup Node.js App"**). Si no existe, este camino no es posible: usa Vercel.
- Acceso a **File Manager** o FTP.

### 4.2. Preparar el paquete
1. En tu PC, dentro de la carpeta del proyecto:
   ```bash
   npm install
   npm run build
   ```
2. El proyecto está configurado con `output: "standalone"`, así que el build genera un servidor autocontenido en `.next/standalone`.
3. Sube al servidor (vía File Manager o FTP) **estos elementos**:
   - La carpeta `.next/standalone/` (su contenido, incluido `server.js`).
   - La carpeta `.next/static/` → cópiala dentro como `.next/static/` junto al `server.js`.
   - La carpeta `public/`.

   > Estructura final en el servidor:
   > ```
   > /tu-app/
   >   server.js
   >   .next/static/...
   >   public/...
   >   package.json
   > ```

### 4.3. Crear la aplicación Node en cPanel
1. En cPanel abre **Setup Node.js App → Create Application**.
2. Configura:
   - **Node.js version:** 18 o superior.
   - **Application mode:** Production.
   - **Application root:** la carpeta donde subiste los archivos (ej. `gophora`).
   - **Application startup file:** `server.js`.
3. En **Environment variables**, añade las tres variables de Supabase (ver Parte 1.2).
4. Añade también:
   - `PORT` (cPanel suele asignarlo solo; respétalo).
   - `HOSTNAME=0.0.0.0`
5. Pulsa **Create**, luego **Run NPM Install** (si te lo ofrece) y finalmente **Start App**.

### 4.4. Apuntar el dominio
- Si el dominio ya está en este cPanel, asocia la app al dominio/subdominio en la propia pantalla de Node.js App.
- Si el dominio está en Namecheap con su DNS, ve a **Advanced DNS** y crea un registro **A** con `@` apuntando a la **IP del servidor de cPanel** (la encuentras en cPanel, sección "General Information → Shared IP Address"), y un **CNAME** `www → tudominio.com`.

> ⚠️ El SSL en cPanel se gestiona con **AutoSSL** (cPanel → SSL/TLS Status → Run AutoSSL). Asegúrate de activarlo para que la web cargue en `https://`.

---

# PARTE 5 · Crear tu usuario administrador

Para entrar al panel `/admin` con datos reales:

1. Abre tu web ya desplegada y regístrate en `/signup` con tu correo.
2. Asegúrate de tener `SUPABASE_SERVICE_ROLE_KEY` configurada en el hosting (sin ella el panel admin funciona solo en modo demo).
3. En **Supabase → SQL Editor**, ejecuta (cambia el correo):
   ```sql
   update public.profiles
   set role = 'admin'
   where id = (select id from auth.users where email = 'tu@correo.com');
   ```
4. Vuelve a entrar a la web. Ya tendrás acceso a `/admin`.

> Si al registrarte no se creó una fila en `profiles`, créala antes:
> ```sql
> insert into public.profiles (id, full_name, role)
> select id, 'Admin', 'admin' from auth.users where email = 'tu@correo.com'
> on conflict (id) do update set role = 'admin';
> ```

---

# PARTE 6 · Checklist de verificación final

Comprueba uno a uno:

- [ ] La home carga en tu dominio con `https://` y candado verde.
- [ ] La sección **"Proyectos en vivo"** muestra tarjetas (datos reales de Supabase).
- [ ] Puedes **registrarte** en `/signup` y **entrar** en `/login`.
- [ ] Tras iniciar sesión, el menú muestra **Panel** y **Cerrar sesión**.
- [ ] `/dashboard`, `/empresa` y `/academia` cargan **sin** el banner "Modo demo".
- [ ] En `/empresa/nuevo` puedes **publicar un proyecto** y aparece en tu lista.
- [ ] Tu usuario admin entra a `/admin` y ve usuarios/proyectos/entregas reales.
- [ ] En la Academia, marcar una lección como completada **guarda el progreso** al recargar.

---

# PARTE 7 · Mantenimiento y actualizaciones

- **Cambiar textos:** edita `content/site.ts` y haz `git push` (Vercel redepliega solo).
- **Añadir proyectos/cursos:** insértalos en las tablas de Supabase (Table Editor) o por SQL.
- **Actualizar el sitio (Vercel):** `git push` a `main`.
- **Actualizar el sitio (cPanel):** repite el build local, vuelve a subir `.next/standalone`, `.next/static` y `public`, y pulsa **Restart App**.
- **Copias de seguridad:** Supabase hace backups automáticos; revisa **Database → Backups**.

---

# 🆘 Solución de problemas frecuentes

| Síntoma | Causa probable | Solución |
| ------- | -------------- | -------- |
| Sale el banner "Modo demo" en producción | Faltan variables de entorno | Revisa que las 3 variables de Supabase estén en el hosting y vuelve a desplegar. |
| El dominio no carga / "DNS_PROBE" | DNS aún propagando o registros mal puestos | Espera, y verifica los registros A/CNAME exactamente como indica Vercel. |
| Login falla con "redirect" | Site URL / Redirect URLs incorrectas | Corrige las URLs en Supabase → Authentication. |
| `/admin` redirige a `/dashboard` | Tu usuario no es admin | Ejecuta el SQL de la Parte 5. |
| Admin entra pero ve datos demo | Falta `SUPABASE_SERVICE_ROLE_KEY` | Añádela en el hosting y redepliega. |
| Error 500 en cPanel | Faltan archivos o variables | Revisa que subiste `.next/static` y `public`, y reinicia la app. |

---

## ✅ Recomendación final

Para que **funcione perfectamente con el mínimo esfuerzo**:

1. **Base de datos →** Supabase (Parte 1).
2. **Hosting de la app →** Vercel (Parte 2). Es gratis y sin servidores que mantener.
3. **Dominio →** Namecheap apuntando a Vercel (Parte 3).
4. **cPanel →** úsalo solo para correo o, si lo prefieres, para gestionar el DNS.

Con eso tendrás GOPHORA en `https://www.gophora.com`, con HTTPS, base de datos real y panel de administración. 🚀
