# Marca Principal — `eliasperez.com.ar`
### Documento de Diseño (equivalente a la Fase 3 del plan maestro)

> **Concepto:** Arquitecto de sistemas — el punto de entrada que conecta portfolio técnico, blog personal y hobbies bajo una sola identidad.
> **Stack:** Next.js 14 (App Router), Tailwind CSS, TypeScript, Resend (vía `/portfolio`)
> **Contexto:** Este documento es el detalle de diseño de `/` (home de marca). Ver `agente.md` (plan maestro) para el sistema de diseño compartido y las fases generales, y `blog.md` para el detalle de `/blog`. Página **estática** — sin formulario propio (ver sección 5).

---

## 1. Concepto

### 1.1 Idea central

`/` no es un portfolio ni un blog — es la carta de presentación que engloba ambos y los hobbies. Responde a una sola pregunta: *¿quién es esta persona y por dónde quiero seguir?* No compite en profundidad con `/portfolio` ni `/blog`, los enmarca.

**Posicionamiento**: Arquitecto de Sistemas. Diseña la arquitectura, dirige la IA que ejecuta bajo su criterio, decide dónde vive cada pieza (DevOps propio, SEO propio). La misma mirada de "ver sistemas donde otros ven cosas sueltas" se extiende a lo académico (paper CONAIISI), lo cotidiano (blog) y lo creativo (origami, cocina).

### 1.2 Audiencia

- Gente de sistemas (reclutadores, clientes, colegas) que llega buscando "quién construyó esto".
- Lectores del blog o de redes que quieren saber quién escribe.
- Gente de Instagram/fuera del ambiente técnico, que llega vía `/linktree` y quiere entender el resto del mundo de esta persona.

### 1.3 Los tres niveles (portada estática, sin previews dinámicos)

| Nivel | Dominio | Acento | Lleva a |
|---|---|---|---|
| Sistemas | Portfolio técnico (incluye paper CONAIISI / Nutriia) | Ámbar `--tech-accent` | `/portfolio` |
| Blog | Sistemas en lo cotidiano | Verde `--ideas-accent` | `/blog` |
| Hobbies | Origami, cocina | Violeta `--creative-accent` | Instagram (link directo) |

Portada estática por decisión ya tomada: evita sincronizar contenido dinámico (último post, último proyecto) en dos lugares cada vez que se publica algo.

---

## 2. Diseño Visual

### 2.1 Identidad

Es el único espacio del sitio que combina los tres acentos de marca a la vez — actúa de puente entre los mundos. Portfolio y blog tienen un acento dominante propio; acá conviven los tres.

### 2.2 Paleta — usa los tokens globales, sin definir nada propio

```css
/* Todos heredados de agente.md — no redefinir acá */
--bg-global: #0a0a0f;
--text-main: #d8d8e8;
--text-muted: #6060a0;

--tech-surface: #14141f;   --tech-border: #1e1e30;   --tech-accent: #e8a030;
--ideas-surface: #1a1a16;  --ideas-border: #2a2a22;  --ideas-accent: #7eb87a;
--creative-surface: #16121a; --creative-border: #281d33; --creative-accent: #a78edd;
```

### 2.3 Tipografía

| Rol | Fuente | Uso en esta página |
|---|---|---|
| Nombre / títulos de bloque | **Syne** (800) | Nombre en el hero, títulos de los 3 bloques |
| Bio / cuerpo | **Inter** | Texto de la bio, descripciones cortas de cada bloque |
| Acento editorial (opcional) | **Fraunces** italic | Solo si se quiere una frase destacada en el hero (ver 3.2) |

### 2.4 Tratamiento de la foto

Foto real del congreso (con coautora del paper) — no es un asset de diseño, es evidencia. Para integrarla a la paleta oscura sin que quede "pegada":

- **Duotono oscuro con tinte ámbar** (recomendado — conecta visualmente con el bloque Sistemas, ya que la foto es evidencia de trabajo técnico), o
- Blanco y negro con un detalle de color puntual (ej. un borde o marco fino en ámbar).

Definir cuál de las dos en el momento de maquetar, según cómo se vea con la foto real.

---

## 3. Estructura y Vistas

### 3.1 Mapa de la página (single-page, sin rutas adicionales)

`/` es una sola vista con scroll — no tiene sub-rutas propias, a diferencia de portfolio y blog.

```
Nav (mínimo)
Hero (foto + bio + paper)
Bloque Sistemas
Bloque Blog
Bloque Hobbies
CTA de contacto
Footer (redes)
```

### 3.2 Nav

Mínimo: nombre/logo a la izquierda, un solo link a la derecha ("Contacto" → scroll al CTA final, o directo a `/portfolio#contacto`). No necesita menú de anclas complejo — hay poco contenido para navegar en una sola página.

### 3.3 Hero

- Foto tratada (ver 2.4), con la coautora del paper visible — es una foto de equipo, no un headshot solo.
- Bio breve, 2-3 frases, primera persona, sin corporate-speak. Patrón: rol → cómo trabajás → por qué el paper importa.
- Mención del paper CONAIISI como credencial (no el detalle completo — eso vive en `/portfolio`).

### 3.4 Bloques Sistemas / Blog / Hobbies

Cada uno como card o sección con:
- Título corto (Syne), 1-2 líneas de descripción (Inter), acento de color propio (ámbar/verde/violeta) heredado del sistema de diseño.
- Sistemas y Blog llevan a `/portfolio` y `/blog` respectivamente.
- Hobbies lleva directo a Instagram (origami) — no hay contenido de hobbies dentro del sitio, ver `agente.md` sección 2.

### 3.5 CTA de contacto — sin formulario propio

Decisión tomada: **no hay formulario en `/`**. En su lugar, un CTA simple tipo *"¿Trabajamos juntos? →"* que enlaza a `/portfolio#contacto`, donde vive el único formulario del sitio (Resend, ya existente en `Contact.tsx`). Esto evita mantener dos formularios sincronizados — ver detalle de la decisión en la sección 5.

### 3.6 Footer — redes sociales (componente compartido)

`components/shared/SocialLinks.tsx`, reutilizado entre `/` y `/portfolio` (misma fuente de verdad, se actualiza una vez):

| Red | Dónde aparece | Motivo |
|---|---|---|
| GitHub + LinkedIn | Footer de `/` **y** footer/contacto de `/portfolio` | Identidad profesional general, tiene sentido en ambos por si alguien aterriza directo en `/portfolio` |
| Instagram (origami) | Solo en el bloque Hobbies de `/` | Específico de ese mundo |
| X/Twitter | Solo en `/blog` (no en `/`) | Canal de comentarios del blog, no pertenece acá |

---

## 4. Flujo completo del sitio (referencia)

```
/  (home / marca)
├── Nav (nombre + link a contacto)
├── Hero: foto + bio + paper CONAIISI
├── Bloque Sistemas  → /portfolio
├── Bloque Blog      → /blog
├── Bloque Hobbies   → Instagram (directo)
├── CTA "¿Trabajamos juntos? →" → /portfolio#contacto
└── Footer: SocialLinks (GitHub, LinkedIn)

/portfolio
├── ...contenido actual (Hero, Projects, Skills, Experience)...
├── #contacto → único formulario del sitio (Resend)
└── Footer: SocialLinks (GitHub, LinkedIn) — mismo componente

/blog
├── ...posts...
└── Footer / fin de post → link a X (conversación)
```

---

## 5. Por qué no hay formulario propio en `/`

Se evaluaron tres opciones (componente compartido con copy distinto, un único formulario con link desde home, o formularios separados por propósito). Se eligió la **segunda**: un solo formulario real en todo el sitio, ubicado en `/portfolio#contacto`, porque:

- La home es una carta de presentación, no un funnel de ventas — el contacto "serio" siempre termina siendo sobre trabajo/proyectos, que es exactamente lo que ya resuelve el formulario de portfolio.
- Evita duplicar lógica de Resend y el riesgo de que diverjan los campos entre dos formularios con el tiempo.
- Menos superficie de mantenimiento: un solo componente, un solo endpoint (`/api/contact`).

---

## 6. Stack Técnico

| Categoría | Tecnología |
|---|---|
| Framework | Next.js 14, App Router, mismo proyecto que `/portfolio` y `/blog`. |
| Lenguaje | TypeScript. |
| Estilos | Tailwind CSS, tokens globales del sitio (sin paleta propia). |
| Fuentes | Syne, Syne Mono, Inter — compartidas vía `next/font` en el root layout. |
| Imagen | `next/image` para la foto del hero, con el tratamiento de duotono aplicado (CSS filter o preprocesado). |
| Formulario | Ninguno propio — reutiliza `/api/contact` de `/portfolio`. |

### 6.1 Estructura de archivos

```
app/
├── page.tsx                 ← Home de marca (esta página)
├── layout.tsx                ← Root layout, metadata de marca principal
components/
├── brand/
│   ├── Hero.tsx              ← Foto + bio + paper
│   ├── LevelBlock.tsx         ← Componente reutilizable para Sistemas/Blog/Hobbies
│   └── ContactCTA.tsx         ← Botón/link a /portfolio#contacto
└── shared/
    └── SocialLinks.tsx        ← GitHub, LinkedIn (reutilizado en /portfolio)
```

---

## 7. Roadmap (detalle de la Fase 3 del plan maestro)

- [ ] Definir copy final de la bio (2-3 frases) y del texto de cada bloque.
- [ ] Tratamiento de la foto (duotono ámbar vs. blanco y negro con detalle de color) — decidir viendo la foto real.
- [ ] Construir `Hero.tsx`, `LevelBlock.tsx`, `ContactCTA.tsx`.
- [ ] Extraer `SocialLinks.tsx` a `components/shared/` y actualizar el footer de `/portfolio` para usarlo (en vez de tener redes hardcodeadas ahí, si las tuviera).
- [ ] Metadata de marca principal en el root `layout.tsx` (ya cubierto por la Fase 0/1 del plan maestro en cuanto a `metadataBase`).
- [ ] Verificar que `/portfolio#contacto` funcione como ancla desde `/` antes de dar la fase por cerrada.

---

## 8. Backlog / Diferido

- Previews dinámicos en los bloques (último post, último proyecto): descartado por decisión — portada estática.
- Formulario propio en `/`: descartado — ver sección 5.
- Contenido de hobbies dentro del sitio: descartado — Instagram es la fuente, `/` solo enlaza.

---

*Arquitecto de sistemas — de la biología al código, de lo emergente a lo construido.*
