# mabuvi

El blog profesional de Miguel Buriticá: tecnología y desarrollo agéntico, temas de harness y diseño de pipelines de agentes.

**[mabuvi.vercel.app](https://mabuvi.vercel.app/)**

## El diseño

El nombre se parte en tres sílabas y cada una es un tema del blog. Un post toma el color y la sílaba de la primera de sus etiquetas que coincida con un tema.

| Sílaba | Tema                 | Etiqueta en el post    |
| :----- | :------------------- | :--------------------- |
| ma     | Desarrollo agéntico  | `Desarrollo agéntico`  |
| bu     | Harness              | `Harness`              |
| vi     | Pipelines de agentes | `Pipelines de agentes` |

Un post sin ninguna de esas etiquetas usa la primera sílaba.

| Qué cambiar                          | Dónde                                                                      |
| :----------------------------------- | :------------------------------------------------------------------------- |
| Título, URL, redes y opciones        | `astro-paper.config.ts`                                                    |
| Temas y sus descripciones            | `src/topics.ts`                                                            |
| Colores                              | `src/styles/theme.css`                                                     |
| Transiciones entre páginas           | clases `vt-*` en `src/styles/global.css` y `src/utils/toTransitionName.ts` |
| Siempre oscuro o con botón de tema   | `lightAndDarkMode` en `astro-paper.config.ts`                              |
| Colores de las imágenes al compartir | `src/utils/renderOgImage.ts`                                               |
| Letras del logo                      | `src/utils/glyphs.ts`                                                      |
| Texto de "Sobre mí"                  | `src/content/pages/about.md`                                               |

## Escribir un post

Copia `src/content/posts/_plantilla.md` con otro nombre, sin el guion bajo inicial, y quita `draft: true`. El nombre del archivo es la URL: `mi-post.md` queda en `/posts/mi-post/`.

## Comandos

| Comando        | Qué hace                                   |
| :------------- | :----------------------------------------- |
| `pnpm install` | Instala las dependencias                   |
| `pnpm dev`     | Abre el sitio en `localhost:4321`          |
| `pnpm build`   | Revisa tipos, compila y genera el buscador |
| `pnpm preview` | Muestra el resultado de `pnpm build`       |

## Publicación

Cada push a `main` se publica solo en Vercel.

## Créditos

Construido con [Astro](https://astro.build/) sobre el tema [AstroPaper](https://github.com/satnaing/astro-paper) de [Sat Naing](https://satnaing.dev), con licencia MIT.
