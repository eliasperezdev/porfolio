# Emergent.
### Blog Personal — Documento de Diseño (adaptado al plan maestro de marca)

> **Concepto:** Ver sistemas en todo — ingeniería de sistemas aplicada a lo cotidiano.
> **Stack:** Next.js 14 (App Router), MDX, Tailwind CSS, TypeScript
> **Contexto:** Este blog vive como sección `/blog` dentro de `eliasperez.com.ar`, no como sitio independiente. Ver `agente.md` (plan maestro) para el sistema de diseño compartido y las fases de migración generales — este documento es el detalle de diseño específico del blog, equivalente a la Fase 4 del plan maestro.

---

## 1. Concepto del Blog

### 1.1 Idea central

Emergent es la sección del sitio dedicada a sistemas en lo cotidiano: el jardín, las manualidades, los libros, el código — todo mirado con la misma lente de ingeniería de sistemas. No es un blog de tecnología en abstracto; la tecnología es solo uno de los territorios donde se observan estos patrones.

El nombre refiere al concepto de **comportamiento emergente**: propiedades complejas que surgen de reglas simples.

### 1.2 Audiencia

- Lectores técnicos que disfrutan de perspectivas no convencionales.
- Personas curiosas que encuentran patrones en disciplinas distintas.
- Comunidad hispanohablante de tecnología e ingeniería.

### 1.3 Temáticas

| Tag | Descripción |
|-----|-------------|
| `sistemas naturales` | Jardinería, biología, ecosistemas vistos como arquitecturas de software. |
| `sistemas hechos a mano` | Manualidades, crafteo, diseño físico y sus analogías con el desarrollo. |
| `sistemas digitales` | Tecnología, programación, infraestructura. |
| `lecturas` | Reseñas de libros que generan pensamiento sistémico. |
| `personal` | Reflexiones sobre rutinas, hábitos y aprendizaje como sistemas de feedback. |

---

## 2. Diseño Visual

### 2.1 Identidad

Estética editorial científico mezclada con cuaderno personal. Tipografía protagonista, sin ornamentos innecesarios. Es la voz reflexiva del sitio, en contraste con la voz técnica/ingenieril de `/portfolio`.

### 2.2 Paleta de colores — hereda del sistema de marca unificado

**Importante**: el blog **ya no define su propio fondo**. Usa las variables globales definidas en `agente.md`:

```css
/* Heredadas del sistema global (no redefinir acá) */
--bg-global: #0a0a0f;       /* antes era #0f0f0d propio del blog — se unifica */
--text-main: #d8d8e8;
--ideas-surface: #1a1a16;
--ideas-border: #2a2a22;
--ideas-accent: #7eb87a;    /* verde musgo — coincide con el token de marca "ideas" */

/* Propio y exclusivo del blog (no forma parte de los 3 tokens de marca) */
--blog-accent-secondary: #c4a882; /* arena — cursivas destacadas, tags secundarios */
```

Modo claro y toggle dark/light: **fuera de alcance por ahora** (ver sección 7, Backlog).

### 2.3 Tipografía

| Rol | Fuente | Justificación |
|-----|--------|---------------|
| Títulos | **Fraunces** | Serif variable, orgánica. Ya es la fuente editorial del sitio (compartida con el resto de la marca). |
| Cuerpo | **Inter** | Sans-serif técnica, ya usada en portfolio y home — consistencia tipográfica del sitio. |
| Código | **JetBrains Mono** | Monoespaciada con ligaduras opcionales para bloques de código. |

- Carga vía `next/font` (autohospedado, sin FOUT), compartiendo la config de fuentes del root layout.
- Ancho de columna: 65–72 caracteres (`max-width ~680px`).
- Tamaño base 16px, `line-height: 1.75`.

---

## 3. Estructura y Vistas

### 3.1 Mapa de rutas (todo bajo `/blog`)

| Ruta | Descripción |
|------|-------------|
| `/blog` | Intro breve + post destacado + listado de recientes. Es el índice del blog (no la home del sitio). |
| `/blog/[slug]` | Post individual. Vista principal de lectura. |
| `/blog/tags/[tag]` | Listado de posts filtrado por tag. |
| `/blog/rss.xml` | Feed RSS generado estáticamente. |

**`/about` queda eliminado del blog.** En su lugar, un link explícito y visible ("Sobre mí →" o similar) que lleva a `/` — la home de marca ya cumple la función de bio, no hace falta duplicarla. Evita mantener dos biografías sincronizadas.

### 3.2 `/blog` (índice)

Tres zonas sin sidebar:

- **Hero:** nombre "Emergent.", frase concepto, último post destacado (título grande en Fraunces, excerpt, tags).
- **Recientes:** lista compacta de los últimos 4–5 posts — título, fecha, tiempo de lectura. Sin imágenes, solo tipografía.
- **Volver a la marca:** línea simple con link a `/` (reemplaza el bloque "About mini" original).

### 3.3 `/blog` listado completo

Si el volumen de posts lo justifica más adelante, se puede separar el índice (destacado + recientes) de un listado completo filtrable — por ahora, con pocos posts, `/blog` cubre ambas funciones en una sola vista con filtro de tags arriba.

### 3.4 Post individual — `/blog/[slug]`

La vista más importante — debe ser impecable para leer.

- **Eyebrow:** tag principal + fecha + tiempo de lectura.
- **Título:** Fraunces grande (36–42px), cursivas para énfasis.
- **Cuerpo:** Inter 16px, `line-height: 1.75`, `max-width: 680px` centrado.
- **Pullquotes:** borde izquierdo verde musgo (`--ideas-accent`), Fraunces italic.
- **Bloques de código:** fondo `--ideas-surface`, JetBrains Mono, botón de copiar.
- **Imágenes:** ancho completo de columna con caption en Inter pequeño.
- **Posts relacionados:** 2–3 posts al final por mismo tag.
- Sin comentarios nativos. Link a X/Twitter para continuar la conversación.

### 3.5 Tags — `/blog/tags/[tag]`

Título del tag, descripción opcional de 1–2 líneas, listado de posts con la misma estructura que el índice, filtrado.

---

## 4. Funciones Importantes

### 4.1 RSS Feed

`/blog/rss.xml` generado estáticamente en build. Título, excerpt, fecha y URL de cada post.

### 4.2 Tiempo de lectura estimado

Calculado en build desde el MDX. Fórmula: `palabras / 200`. Se muestra en listado y encabezado de post.

### 4.3 Open Graph y SEO — diferido a la fase de pulido general

No se implementa como parte del desarrollo del blog en sí. Cuando se llegue a la Fase 6 del plan maestro (pulido y cierre), se define en conjunto para todo el sitio:
- OG tags e imagen autogenerada con `next/og`.
- Meta descripción desde excerpt.
- Canonical URLs.
- Schema.org `BlogPosting` por artículo.

Esto evita auditar SEO dos veces (una por sección y otra al final).

### 4.4 Bloques de código

- Syntax highlighting con **Shiki** (server-side, cero JS en cliente).
- Tema personalizado respetando la paleta del sitio.
- Botón de copiar con feedback visual.
- Soporte para líneas destacadas.

### 4.5 Búsqueda

No incluida en la versión inicial. Cuando el volumen de posts crezca: **Pagefind** (indexado estático, sin servidor).

### 4.6 Performance

- Páginas generadas estáticamente (SSG), ISR opcional para `/blog`.
- Fuentes autohospedadas vía `next/font` (compartidas con el resto del sitio).
- Imágenes con `next/image`.
- Target: Lighthouse 95+, auditado junto con el resto del sitio en la fase de pulido.

---

## 5. Stack Técnico

| Categoría | Tecnología |
|-----------|------------|
| Framework | Next.js 14, App Router, dentro del proyecto único del sitio (no repo aparte). |
| Lenguaje | TypeScript. |
| Contenido | MDX — Markdown con componentes React custom. |
| Estilos | Tailwind CSS v3, usando los tokens globales del sitio (no una paleta propia aislada). |
| Fuentes | `next/font`, compartidas con el root layout. |
| Código | Shiki, server-side. |
| Deploy | Vercel, mismo proyecto que `/` y `/portfolio`. |

### 5.1 Estructura de archivos (dentro del proyecto único)

```
app/
├── blog/
│   ├── page.tsx                  ← Índice del blog
│   ├── [slug]/page.tsx           ← Post individual
│   ├── tags/[tag]/page.tsx
│   └── rss.xml/route.ts
content/
└── posts/                        ← Archivos .mdx
components/
└── blog/                         ← UI específica del blog
lib/
└── blog/                         ← Utilidades: leer posts, calcular tiempo de lectura, etc.
```

### 5.2 Frontmatter de los posts

```yaml
---
title: "El jardín como sistema distribuido"
date: "2025-05-18"
tags: ["sistemas naturales", "jardinería"]
excerpt: "Cada planta toma decisiones locales sin coordinación central."
---
```

---

## 6. Roadmap del blog (detalle de la Fase 4 del plan maestro)

### Sub-fase A — Base
- [ ] Setup de MDX dentro del proyecto existente (sin crear repo/proyecto nuevo).
- [ ] Sistema de lectura de archivos MDX (`lib/blog/`).
- [ ] `/blog` y `/blog/[slug]` funcionales.
- [ ] Tipografía y tokens de color aplicados (heredados, no redefinidos).

### Sub-fase B — Contenido y detalles
- [ ] `/blog/tags/[tag]`.
- [ ] Tiempo de lectura y posts relacionados.
- [ ] Bloques de código con Shiki y botón copiar.
- [ ] `/blog/rss.xml`.
- [ ] Migrar 1 post real para validar el pipeline completo.

**No incluye en esta fase**: OG images, Schema.org, auditoría Lighthouse, analytics, búsqueda — todo eso se decide y ejecuta en la Fase 6 (pulido) del plan maestro, para todo el sitio a la vez.

---

## 7. Backlog / Diferido

- **Dark/light mode toggle**: evitado por ahora. Si se retoma más adelante, se evalúa si aplica solo al blog o a todo el sitio — no se decide hoy.
- **Analytics (Umami/Plausible)**: diferido a la fase de pulido general, junto con SEO.
- **Búsqueda con Pagefind**: cuando el volumen de posts lo justifique.
- **Modo de impresión CSS para posts**: post-lanzamiento.

---

*Emergent. — Ver sistemas en todo.*
