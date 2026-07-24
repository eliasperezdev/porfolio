# Informe del Proyecto — Marca Personal `eliasperez.com.ar`

> Actualizado tras definir la migración de portfolio-only a marca personal (sistemas + blog + hobbies). Este documento reemplaza al informe original y agrega identidad de marca, sistema de diseño y plan de desarrollo por fases.

**Documentos relacionados** — este archivo es el plan maestro (orquesta fases, no rompe nada). El diseño detallado de cada sección vive en su propio documento, para no dejarle a la IA margen de improvisación:
- `marca-principal.md` — diseño detallado de `/` (equivale a la Fase 3).
- `blog.md` — diseño detallado de `/blog` (equivale a la Fase 4).
- El diseño de `/portfolio` sigue documentado únicamente en este archivo (secciones 2-4) — si se retoca a fondo, conviene darle también su propio documento como los otros dos.

---

## 1. Stack tecnológico

| Capa | Tecnología |
|---|---|
| Framework | **Next.js 14.2** (App Router) |
| Lenguaje | **TypeScript 5** |
| UI | **React 18.3** + **Tailwind CSS 3.4** |
| Estilos extra | CSS custom (animaciones, grid texture, reveal on scroll) |
| Contenido blog | **MDX local**, versionado en git (decidido — sin CMS headless) |
| Email | **Resend** (API `/api/contact`) |
| OG Image | `next/og` (Edge runtime, `/api/og`) |
| Deploy | Vercel (CNAME: `eliasperez.com.ar`) |
| Fuentes | Inter, Syne, Syne Mono, **Fraunces** (nueva — voz editorial del blog) |

**No tiene**: ESLint, Prettier, testing, lint scripts.

---

## 2. Identidad de marca (definida)

**Posicionamiento**: Arquitecto de Sistemas. No solo desarrollador full-stack — diseña la arquitectura, dirige la IA que ejecuta bajo su criterio, y decide dónde vive cada pieza (incluyendo DevOps propio: VPS + Coolify, con resultados de SEO propios). La misma sensibilidad hacia "ver sistemas donde otros ven cosas sueltas" se extiende a temas fuera del software: teoría del caos, simbiosis planta-insecto, origami, cocina.

**Los tres niveles** (ya validados en el linktree existente):

| Nivel | Dominio | Acento de color | Público |
|---|---|---|---|
| Sistemas | Portfolio técnico, incluye paper CONAIISI (Nutriia) | Ámbar `#e8a030` | Reclutadores, clientes, colegas |
| Blog | Sistemas observados en lo cotidiano (clima, plantas, libros) | Verde `#7eb87a` | Lectores, red personal |
| Hobbies | Origami, cocina — enlaza a Instagram, no contenido propio en el sitio | Violeta `#a78edd` | Gente fuera del ambiente de sistemas |

**Home (`/`)**: hero con foto real del congreso (paper CONAIISI, con coautora) + bio breve (2-3 frases, primera persona, sin corporate-speak) + los tres bloques anteriores como **portada estática** (sin previews dinámicos — evita mantener contenido sincronizado en dos lugares). El paper se menciona en la home como credencial y se detalla en `/portfolio`.

**Arco narrativo a explotar en el copy** (portfolio o home): el paper CONAIISI sobre adaptación de recetas → prototipo Nutriia → futuro subdominio de cocina real. Investigación → software → producto. Vale la pena hacerlo explícito en algún lugar del sitio.

---

## 3. Sistema de diseño unificado

Extraído del `linktree.html` ya diseñado — no hay que inventar nada nuevo, solo formalizarlo como tokens compartidos.

```css
:root {
  /* Base global — unificar el offset entre #0a0a0f (portfolio/linktree) y #0f0f0d (blog) */
  --bg-global: #0a0a0f;
  --text-main: #d8d8e8;
  --text-muted: #6060a0;

  /* Sistemas (portfolio) */
  --tech-surface: #14141f;
  --tech-border: #1e1e30;
  --tech-accent: #e8a030;

  /* Blog (ideas) */
  --ideas-surface: #1a1a16;
  --ideas-border: #2a2a22;
  --ideas-accent: #7eb87a;

  /* Hobbies (creatividad) */
  --creative-surface: #16121a;
  --creative-border: #281d33;
  --creative-accent: #a78edd;
}
```

**Reglas de uso**:
- `/portfolio` usa el acento ámbar como dominante, tipografía Syne / Syne Mono, `border-radius: 0` (estética ingenieril).
- `/blog` usa el acento verde como dominante, tipografía Fraunces para títulos (voz editorial, itálicas incluidas).
- Bloque hobbies (dentro de `/` o `/about`) usa violeta, `border-radius` más orgánico (12px, como ya está en el linktree).
- `/` es el único espacio que combina los tres acentos a la vez — es el "puente" entre mundos.
- `/linktree` reutiliza el sistema tal cual ya está construido, sin cambios de diseño.
- Foto del hero: tratamiento en duotono oscuro con tinte ámbar (o blanco y negro con acento de color en un detalle), para integrarla visualmente con la paleta en vez de quedar "pegada".

---

## 4. Arquitectura objetivo (estructura de carpetas)

```
porfolio/
├── app/
│   ├── page.tsx                     ← NUEVA home de marca (hero + 3 bloques)
│   ├── layout.tsx                   ← Root layout, metadata de marca principal
│   ├── portfolio/
│   │   ├── page.tsx                 ← Contenido actual (Hero, Projects, Skills, Experience, Contact)
│   │   └── layout.tsx               ← Metadata específica de portfolio
│   ├── blog/
│   │   ├── page.tsx                 ← Índice del blog
│   │   ├── layout.tsx
│   │   └── [slug]/page.tsx          ← Posts individuales (MDX)
│   ├── linktree/
│   │   └── page.tsx                 ← noindex, reutiliza linktree.html tal cual
│   ├── api/
│   │   ├── contact/route.ts
│   │   └── og/route.tsx
│   ├── apple-icon.tsx
│   ├── icon.svg
│   ├── globals.css                  ← tokens unificados acá
│   ├── robots.ts                    ← actualizado (bloquea /api/ — /linktree NO se bloquea acá, ver Fase 5)
│   └── sitemap.ts                   ← actualizado (/, /portfolio, /blog, posts)
├── components/
│   ├── portfolio/                   ← componentes actuales movidos acá
│   ├── blog/                        ← nuevos componentes del índice/post
│   └── shared/                      ← Nav, Footer si se comparten
├── content/
│   └── blog/*.mdx                   ← posts en MDX local
├── .env / .env.local / .gitignore / CNAME / configs (sin cambios)
```

---

## 5. Plan de desarrollo por fases

Cada fase es **independiente y deployable por separado** — no se hace todo en un solo prompt/sesión. El orden respeta riesgo creciente: primero lo que no rompe nada, al final lo más estructural.

### Fase 0 — Quick wins de SEO (bajo riesgo, sin dependencias)
- ~~Reemplazar `verification.google: 'PEGAR_CODIGO_AQUI'` por el código real.~~ **Resuelto**: verificación ya completada vía registro DNS en Cloudflare (no requiere código en el sitio).
- Agregar `metadataBase` en `layout.tsx`.
- Footer: año dinámico (`new Date().getFullYear()`) en vez de "2024" hardcodeado.
- **Criterio de aceptación**: sitio actual sigue funcionando igual, solo se corrigen estos 2 puntos pendientes.
- **Por qué primero**: son cambios aislados, sin relación con la migración, y sacan pendientes de encima antes de tocar estructura.

### ~~Fase 1 — Tokens de diseño unificados~~ ✅
- Migrar la paleta del `linktree.html` a `globals.css` como CSS variables globales.
- Unificar `--bg-global` (resolver el offset `#0a0a0f` vs `#0f0f0d`).
- Ajustar Tailwind config para exponer los tokens (`tech-accent`, `ideas-accent`, `creative-accent`).
- **No se toca contenido ni rutas todavía** — el portfolio actual debe verse exactamente igual (ya usa ámbar).
- **Criterio de aceptación**: portfolio actual renderiza idéntico, pero ahora usando variables compartidas en vez de valores hardcodeados.

### Fase 2 — Migrar portfolio actual a `/portfolio`
- Crear `app/portfolio/page.tsx` y `app/portfolio/layout.tsx`.
- Mover `Nav.tsx`, `Hero.tsx`, `Projects.tsx`, `Skills.tsx`, `Experience.tsx`, `Contact.tsx`, `Footer.tsx` a `components/portfolio/`.
- Ajustar imports y rutas internas (anchors `#projects`, etc. siguen funcionando dentro de `/portfolio`).
- `app/page.tsx` queda temporalmente como placeholder simple (redirect o "próximamente") — **no se construye la home nueva en esta fase**.
- Actualizar `sitemap.ts` y `robots.ts` con `/portfolio`.
- **Criterio de aceptación**: `eliasperez.com.ar/portfolio` funciona igual que el `/` actual. `/` puede estar vacío o con placeholder — está bien, es transición.

### Fase 3 — Construir la home de marca (`/`)
- Diseño completo y detallado en **`marca-principal.md`** — seguir ese documento, no improvisar acá.
- Resumen: hero (foto tratada + bio + paper CONAIISI), tres bloques portada (Sistemas/Blog/Hobbies), CTA de contacto que enlaza a `/portfolio#contacto` (sin formulario propio), footer con `SocialLinks` compartido.
- **Dependencia**: usa los tokens de la Fase 1 y puede linkear a `/blog` aunque todavía devuelva 404 (se resuelve en Fase 4).
- **Criterio de aceptación**: `/` refleja la identidad de marca completa, con los 3 accesos funcionando (2 de 3 rutas ya existen).

### Fase 4 — Crear `/blog` con MDX local
- Diseño completo y detallado en **`blog.md`** — seguir ese documento, no improvisar acá.
- Resumen: setup de MDX, `content/posts/*.mdx`, `app/blog/page.tsx` (índice) y `app/blog/[slug]/page.tsx` (post), sin `/about` propio ni dark mode (diferido).
- Migrar 1 post real (o de prueba) para validar el pipeline completo antes de escribir contenido en volumen.
- Actualizar `sitemap.ts` para incluir posts dinámicamente.
- **Criterio de aceptación**: un post de prueba se renderiza correctamente end-to-end, con el diseño de `blog.md` aplicado.

### Fase 5 — Crear `/linktree`
- Reutilizar el HTML ya diseñado (`linktree.html`), convertido a componente React.
- **Noindex correcto**: agregar `<meta name="robots" content="noindex, follow">` (vía `metadata` en `app/linktree/layout.tsx`) — **no** bloquear la ruta en `robots.ts`. Bloquear por robots.txt le impide a Google leer la instrucción noindex y puede dejar la URL indexada sin contenido (peor resultado).
- `follow` (no `nofollow`): los links de esa página apuntan a `/portfolio`, `/blog`, etc. — son enlaces internos propios, no hay motivo para cortarles el rastreo.
- **Criterio de aceptación**: `/linktree` es crawleable pero excluida del índice de Google, y sigue pasando rastreo hacia el resto del sitio.

### Fase 6 — Pulido y cierre
- Revisar `sitemap.ts` y `robots.ts` completos con todas las rutas finales.
- Verificar Google Search Console con el dominio ya migrado.
- Revisión de accesibilidad y responsive (especialmente el nav mobile del portfolio, que hoy no tiene hamburger — pendiente heredado del informe original).
- QA general: links cruzados entre `/`, `/portfolio`, `/blog`, `/linktree`.

---

## 6. Fuera de alcance (backlog futuro)

- **Subdominio de cocina** (adaptación de recetas, extensión real del paper CONAIISI / Nutriia): proyecto aparte, con identidad visual propia pensada para el usuario final de cocina, no para la marca de sistemas. No bloquea nada del plan anterior — se encara como iniciativa independiente cuando esté lista.
- **Nav mobile con hamburger** en `/portfolio`: pendiente heredado, se resuelve en Fase 6 o en una iteración posterior si no es bloqueante.
- **CMS headless para el blog**: descartado por ahora — MDX local es la decisión tomada.

---

## 7. Decisiones tomadas (resumen para no repetir la conversación)

- Posicionamiento: **Arquitecto de Sistemas** (no solo dev full-stack).
- Estructura de marca: home con 3 niveles (Sistemas / Blog / Hobbies), portada estática, sin previews dinámicos.
- Paleta y tipografía: ya resueltas en `linktree.html`, se formalizan como tokens compartidos (Fase 1).
- Blog: MDX local, versionado en git.
- Paper CONAIISI: se muestra en la home como credencial (foto + mención), detalle completo en `/portfolio`.
- `/linktree`: página de utilidad para Instagram, `noindex, follow` vía meta tag (no vía `robots.ts`), no forma parte de la narrativa SEO del sitio pero sigue pasando rastreo a las demás rutas.
- Diseño detallado de `/` y `/blog` documentado por separado en `marca-principal.md` y `blog.md` — este archivo ya no contiene ese nivel de detalle, solo lo orquesta.
