# Portafolio de Aarón Josué Jácome Hernández

Sitio personal estático, de una sola página, hecho con Vite, React y Tailwind CSS. No tiene backend, cookies, analítica ni recursos de terceros en tiempo de ejecución: usa las fuentes del sistema y todas las imágenes van en el propio sitio.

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
- **Datos excluidos:** el sitio no publica teléfono, cédula, dirección ni fecha de nacimiento.
- **Hoja de vida original:** no forma parte del repositorio.
- **Imágenes:** el retrato es una versión de 480 px en WebP, con respaldo JPG y sin metadatos EXIF. Las capturas de BecaNexo se tomaron con cuentas de prueba.
