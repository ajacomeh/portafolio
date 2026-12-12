# Portafolio de Aarón Josué Jácome Hernández

Sitio personal estático, de una sola página, hecho con Vite, React y Tailwind CSS. No tiene backend, cookies, analítica ni recursos de terceros en tiempo de ejecución: las fuentes y todas las imágenes van en el propio sitio.

## Diseño

- **Tema oscuro por defecto** y tema claro opcional (botón del menú). Solo se guarda al pulsar el botón, en `localStorage` con la clave `tema` y valor `claro` u `oscuro`; cualquier otro valor se ignora y se usa el oscuro, sin mirar la preferencia del sistema. `public/tema.js` aplica `<html data-tema="claro">` antes de pintar la página (es un archivo aparte porque la CSP no admite scripts en línea).
- **Colores y tipografía:** variables en `src/index.css` (`--c-*` por tema, expuestas a Tailwind como `bg-fondo`, `text-tinta`, `text-acento`, etc.). Acentos en degradado cian → violeta.
- **Fuentes:** Inter (texto), Space Grotesk (títulos) y JetBrains Mono (detalles técnicos), en WOFF2 dentro de `src/assets/fuentes/` con su licencia SIL OFL 1.1.
- **Movimiento:** CSS e `IntersectionObserver`, sin librerías; todo se desactiva con `prefers-reduced-motion`.

## Requisitos

- Node.js 24 (`"engines": { "node": ">=24 <25" }`)
- npm

## Uso local

```sh
npm ci            # instala las dependencias fijadas en package-lock.json
npm run dev       # servidor de desarrollo
npm test          # pruebas (Vitest)
npm run lint      # ESLint
npm run build     # construcción de producción en dist/
npm run preview   # sirve dist/ en local
```

> **Si cambias de rama o fusionas con `npm run dev` abierto, reinícialo** (Ctrl+C y `npm run dev`). Un `git checkout`
> seguido de un `git merge` en el mismo segundo puede dejar al servidor de desarrollo con una versión intermedia de
> `src/index.css` en caché: la página se ve sin el diseño (fondo blanco, títulos pequeños) y el botón de tema parece
> no hacer nada. `npm run build` y `npm run preview` no se ven afectados. `npm test` incluye una prueba del build
> (`src/build.test.js`) que comprueba que el CSS compilado trae la paleta, las fuentes y las piezas del diseño.

## Publicación en Vercel

1. En la web de Vercel, importa el repositorio `ajacomeh/portafolio` (Add New → Project).
2. Vercel detecta **Vite**. Valores que deben quedar:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm ci` (o el que proponga Vercel)
   - **Node.js Version:** 24.x
3. No hace falta ninguna variable de entorno.

`vercel.json` solo añade cabeceras de seguridad básicas: CSP restrictiva, `nosniff`, `Referrer-Policy`, `X-Frame-Options` y `Permissions-Policy`.

## Contenido

- **Textos:** están en `src/contenido.js` y salen literalmente de la hoja de vida del autor.
- **Datos excluidos:** el sitio no publica cédula, dirección ni fecha de nacimiento. El teléfono no aparece escrito: solo hay un botón «WhatsApp» que enlaza a `wa.me` (el número va dentro de ese enlace).
- **Imagen para redes:** `public/og-imagen.png` (1200×630, PNG de 256 colores), referenciada con URL absoluta en las metaetiquetas `og:image` y `twitter:image`.
- **Hoja de vida original:** no forma parte del repositorio.
- **Imágenes:** el retrato es una versión de 480 px en WebP, con respaldo JPG y sin metadatos EXIF. Las capturas de BecaNexo se tomaron con cuentas de prueba.
