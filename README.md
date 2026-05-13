# Prisma Cultural

Revista digital de cultura construida con Next.js para publicar articulos semanales sobre cine, moda, literatura y temas variados, con SEO base y espacios preparados para monetizacion futura con Google AdSense.

## Tecnologias

- Next.js 16 con App Router
- React 19
- TypeScript
- Tailwind CSS 4
- Markdown local para articulos

## Como ejecutar el proyecto

1. Abre una terminal en esta carpeta:

```bash
cd "C:\Users\ACER NITRO\Documents\Codex\2026-05-10\crea-una-web-moderna-responsive-y\guia-facil-online"
```

2. Instala dependencias si hace falta:

```bash
npm install
```

3. Crea un `.env.local` a partir de `.env.example` si vas a personalizar dominio, correo o AdSense.

4. Inicia el entorno de desarrollo:

```bash
npm run dev
```

5. Abre en el navegador:

```text
http://localhost:3000
```

## Configuracion de AdSense

1. Usa `.env.example` como base.
2. Define tu dominio real:

```text
NEXT_PUBLIC_SITE_URL=https://tudominio.com
```

3. Define un correo visible del proyecto:

```text
NEXT_PUBLIC_CONTACT_EMAIL=contacto@tudominio.com
```

4. Cuando tengas AdSense, añade tu identificador:

```text
NEXT_PUBLIC_ADSENSE_CLIENT_ID=ca-pub-tu-id
```

5. Añade los `slot id` reales para cada ubicacion.

Ubicaciones preparadas ahora:

- `HOME_HERO`
- `HOME_INLINE`
- `ARTICLE_TOP`
- `ARTICLE_INLINE`
- `ARTICLE_BOTTOM`
- `SIDEBAR`
- `SECTION_TOP`
- `AUTHOR_TOP`

La app ya deja preparado:

- Script global de AdSense en el layout
- Meta `google-adsense-account` para verificacion
- Ruta `/ads.txt`
- Huecos de anuncio con fallback visual hasta que pongas IDs reales

## Scripts disponibles

- `npm run dev`: inicia el entorno local
- `npm run build`: genera la version de produccion
- `npm run start`: levanta la build compilada
- `npm run lint`: revisa calidad basica del codigo

## Estructura principal

```text
content/
  articles/
src/
  app/
    ads.txt/
    articulos/
    autores/
    categorias/
    contacto/
    politica-editorial/
    politica-de-privacidad/
    sobre-nosotros/
    terminos-y-condiciones/
  components/
  data/
  lib/
  types/
public/
  images/articles/
```

## Que incluye

- Pagina de inicio con hero, articulos destacados, secciones y bloques publicitarios
- Pagina de listado de articulos con buscador y sidebar
- Pagina individual de articulo con tabla de contenido, firma editorial y anuncios en posiciones estrategicas
- Paginas legales y politica editorial
- 6 articulos iniciales en archivos Markdown con slugs amigables
- Perfiles de firmas en `src/data/authors.ts`, listos para crear nuevos redactores o firmas editoriales
- Integracion base de AdSense con fallback visual
- `sitemap.xml`, `robots.txt` y `/ads.txt`

## Donde personalizar

- Contenido de articulos: `content/articles/*.md`
- Autores y firmas editoriales: `src/data/authors.ts`
- Categorias y textos del sitio: `src/data/site.ts`
- Componentes publicitarios: `src/components/ad-placeholder.tsx`
- Configuracion de AdSense: `src/lib/adsense.ts`
- Seller file de AdSense: `src/app/ads.txt/route.ts`
- Diseno global: `src/app/globals.css`

## Nota para produccion

- Define `NEXT_PUBLIC_SITE_URL` con tu dominio real.
- Define `NEXT_PUBLIC_CONTACT_EMAIL` con un correo operativo.
- Revisa y adapta los textos legales antes de publicar.
- Completa `.env.local` con tu `ca-pub-...` y tus `slot id` reales cuando vayas a activar anuncios.
- Si vas a usar firmas editoriales o seudonimos, deja esa condicion explicada en la presentacion del autor y en la politica editorial.
