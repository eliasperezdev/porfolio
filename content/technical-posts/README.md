# Posts del log técnico

Este directorio contiene exclusivamente las entradas de `/technical-blog`. No mezclar
estos archivos con `content/posts/`, que pertenece al blog editorial.

## Cómo agregar una entrada

Crear un archivo `.mdx` cuyo nombre sea el slug en minúsculas, usando guiones (`mi-post.mdx`),
con este frontmatter obligatorio:

```yaml
---
title: "Título del problema técnico"
date: "2026-08-12"
tags: ["infraestructura"]
excerpt: "Resumen breve de lo que se aprende en la entrada."
---
```

La fecha debe usar `YYYY-MM-DD`, `tags` debe ser una lista de strings y no puede haber slugs
repetidos. El tiempo de lectura se calcula automáticamente a partir del cuerpo, a razón de
200 palabras por minuto y con un mínimo de un minuto.

Validar el contenido con:

```bash
npm run validate:technical-posts
```