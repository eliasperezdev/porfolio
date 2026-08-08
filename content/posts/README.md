# Guía para publicar posts en el blog

Esta carpeta contiene los artículos de **Emergent.**. Cada publicación debe ser un archivo `.mdx` dentro de `content/posts/`.

> El sistema solo carga archivos que terminan en `.mdx`. Este `README.md` sirve como guía y no se publicará como post.

## 1. Crear el archivo

Usá un nombre descriptivo en minúsculas, sin espacios ni tildes. El nombre se convierte en la URL del artículo:

```text
content/posts/mi-nuevo-articulo.mdx
```

Ese archivo se publicará en:

```text
/blog/mi-nuevo-articulo
```

Recomendaciones para el nombre:

- usar palabras separadas por guiones (`-`);
- mantenerlo corto y estable;
- evitar fechas salvo que sean importantes para identificar el artículo;
- no cambiarlo después de publicar, porque cambiaría la URL.

## 2. Agregar el frontmatter

El archivo debe comenzar con un bloque YAML entre dos líneas de tres guiones (`---`). Los cuatro campos son obligatorios:

```mdx
---
title: "El jardín como sistema distribuido"
date: "2025-05-18"
tags: ["sistemas naturales", "jardinería"]
excerpt: "Cada planta toma decisiones locales sin coordinación central."
---
```

### Campos disponibles

| Campo | Tipo | Requerido | Uso |
| --- | --- | --- | --- |
| `title` | texto | Sí | Título principal del artículo. |
| `date` | `YYYY-MM-DD` | Sí | Fecha de publicación. También ordena los posts del más nuevo al más antiguo. |
| `tags` | lista de textos | Sí | Categorías del artículo. Se usan para filtros y posts relacionados. |
| `excerpt` | texto | Sí | Resumen breve para el índice, RSS y metadatos futuros. |

### Reglas del frontmatter

- Usá siempre la fecha con formato `YYYY-MM-DD`, por ejemplo `2025-06-03`.
- Escribí `tags` como una lista, aunque el post tenga un solo tag.
- Los tags son sensibles a mayúsculas, tildes y espacios. Elegí una forma y mantenela consistente.
- Preferí entre 1 y 3 tags relevantes.
- Mantené el `excerpt` en una o dos frases y tratá de que sea claro por sí solo.
- Si un texto contiene `:` o caracteres especiales, encerralo entre comillas.

## 3. Escribir el contenido

Después del segundo `---`, escribí el artículo usando Markdown estándar:

```mdx
---
title: "Mi nuevo artículo"
date: "2025-06-03"
tags: ["sistemas digitales"]
excerpt: "Una introducción breve a la idea principal del artículo."
---

## Introducción

Presentá el problema, la observación o la pregunta que guía el artículo.

## Desarrollo

Explicá la idea con párrafos cortos, ejemplos y subtítulos.

## Conclusión

Resumí el aprendizaje principal y, si corresponde, dejá una pregunta abierta.
```

### Elementos de Markdown útiles

#### Subtítulos

Usá `##` para las secciones principales y `###` para subsecciones. No hace falta agregar un título `#`: el título del frontmatter ya se muestra como encabezado principal.

```mdx
## Una sección

### Una subsección
```

#### Énfasis, enlaces y listas

```mdx
Este texto tiene **negrita**, *cursiva* y un [enlace externo](https://example.com).

- Primer punto
- Segundo punto

1. Primer paso
2. Segundo paso
```

#### Citas destacadas

Las citas se muestran con el estilo editorial del blog:

```mdx
> Un sistema complejo puede surgir de reglas muy simples.
```

#### Bloques de código

Indicá el lenguaje después de las tres comillas invertidas. El blog agrega resaltado de sintaxis y un botón para copiar:

````mdx
```ts
type System = {
  name: string
  feedback: boolean
}
```
````

También podés usar `js`, `jsx`, `tsx`, `css`, `html`, `bash`, `json`, `yaml`, entre otros lenguajes reconocidos por el resaltador.

#### Código inline

Para mencionar una función, archivo o comando dentro de un párrafo, usá una sola comilla invertida: `getAllPosts()`.

## 4. Agregar imágenes

Guardá las imágenes públicas en `public/` y referencialas desde la raíz del sitio:

```mdx
![Descripción accesible de la imagen](/images/mi-imagen.jpg)
```

La descripción (`alt`) es importante para accesibilidad. Usá una imagen con el tamaño y la calidad adecuados, y evitá nombres de archivo con espacios o tildes.

Si la imagen necesita una explicación, agregá un párrafo debajo:

```mdx
![Un sistema de riego casero](/images/riego-casero.jpg)

*Un sistema simple también puede tener ciclos de feedback.*
```

## 5. Plantilla completa

Copiá esta plantilla para empezar un artículo nuevo:

````mdx
---
title: "Título del artículo"
date: "2025-06-03"
tags: ["sistemas digitales"]
excerpt: "Resumen breve y atractivo de la idea principal del artículo."
---

## Introducción

Contá qué problema, pregunta u observación vas a desarrollar.

## Desarrollo

Explicá la idea principal.

Podés usar **negrita**, *cursiva*, [enlaces](https://example.com), listas y citas:

> Una observación que sintetiza el argumento.

```ts
const idea = 'Los sistemas emergen de sus relaciones'
console.log(idea)
```

## Conclusión

Cerrá con el aprendizaje principal o una pregunta para continuar la conversación.
````

## 6. Checklist antes de publicar

- [ ] El archivo está dentro de `content/posts/` y termina en `.mdx`.
- [ ] El nombre usa minúsculas y guiones, sin espacios ni tildes.
- [ ] El frontmatter tiene `title`, `date`, `tags` y `excerpt`.
- [ ] La fecha tiene formato `YYYY-MM-DD`.
- [ ] El título y el excerpt están revisados.
- [ ] Los tags coinciden con los ya utilizados cuando corresponde.
- [ ] Las imágenes tienen una descripción `alt` y rutas válidas desde `public/`.
- [ ] Los bloques de código indican su lenguaje.
- [ ] Se revisaron enlaces, ortografía y formato en móvil.
- [ ] Se ejecutó el proyecto localmente y se visitó `/blog/<slug>`.

## 7. Verificación local

Desde la raíz del proyecto:

```bash
npm run dev
```

Después abrí:

```text
http://localhost:3000/blog/mi-nuevo-articulo
```

El tiempo de lectura se calcula automáticamente a partir del contenido, usando una velocidad estimada de 200 palabras por minuto.