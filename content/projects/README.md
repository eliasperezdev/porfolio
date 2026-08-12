# Publicaciones de proyectos

Cada archivo `.mdx` de esta carpeta se publica automáticamente en
`/portfolio/proyectos/<slug>`, donde `slug` es el nombre del archivo sin `.mdx`.

## Crear una publicación

Copiá un archivo existente y completá este frontmatter obligatorio:

```yaml
---
title: "Nombre del proyecto"
year: "2026"
category: "Categoría"
excerpt: "Resumen de una o dos líneas."
tags: ["Next.js", "TypeScript"]
featured: false
order: 4
---
```

También podés usar `cover`, `status`, `repositoryUrl`, `repositoryLabel`,
`demoUrl` y `canonicalUrl`. El `order` controla el orden del portfolio y la
navegación anterior/siguiente.

## Componentes disponibles

El cuerpo acepta Markdown y `ProjectSection`, `DecisionList`, `AIUsage`,
`EvidenceGrid` e `ImpactGrid`. Usá `src="/asset.png"` en `EvidenceGrid` para
imágenes guardadas en `public/`; si lo omitís se muestra un placeholder.

## Checklist

- [ ] Frontmatter completo y slug en minúsculas con guiones.
- [ ] No hay métricas, evidencias o usos de IA sin verificar.
- [ ] Los enlaces externos usan HTTPS y funcionan.
- [ ] La publicación se revisó en móvil y teclado.

Verificación local: `npm run build`.