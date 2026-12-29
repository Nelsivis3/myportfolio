# Portfolio — Nelson Sivisstum (React + Vite + TypeScript)

Portfolio personal de Nelson Sivisstum. Código en [github.com/Nelsivis3](https://github.com/Nelsivis3).

Estética editorial monocromática (**Dirección B**): modo claro `#FFFFFF` / oscuro `#121212`, tipografías derivadas de **IBM Plex** (subset latino propio renombrado como Portfolio Serif / Sans / Mono) auto-hospedadas, barra lateral fija en escritorio, scroll-spy, aura suave del cursor, detalle de proyecto con URLs limpias, bilingüe ES/EN y CV descargable.

## Características

- **Rutas limpias y prerender por ruta:** `/` y `/en/`, más una ruta por proyecto (`/proyectos/<slug>/` y `/en/projects/<slug>/`) generada automáticamente cuando hay proyectos cargados en `src/data.ts`. El HTML de cada ruta se genera en el build con React SSR e hidrata en el cliente.
- **Detección automática de idioma:** al abrir `/` o una ruta de proyecto en español, detecta el idioma/región del navegador y redirige a `/en/...` si prefiere inglés. Respeta la elección manual guardada en `localStorage` (`ns_lang`) y no redirige a crawlers ni scrapers sociales.
- **SEO completo:** títulos y descripciones por página, canonical, hreflang ES/EN + `x-default`, Open Graph, Twitter Cards, JSON-LD (`Person` y `CreativeWork`), favicons, `robots.txt`, `404.html` y `sitemap.xml` generado automáticamente en cada build.
- **Rendimiento:** CSS crítico inlineado por ruta en el build, fuentes locales subseteadas con fallbacks de métricas equivalentes, imágenes optimizadas en WebP con `srcset` y fallback SVG local, sin dependencias externas en runtime.
- **CV real:** descarga directa de `public/cv.pdf` (ES) y `public/cv-en.pdf` (EN), más una vista previa imprimible accesible con foco atrapado/restaurado.
- **Accesibilidad:** skip link, enlaces semánticos, focus visible, fondo `inert` mientras el modal está abierto, foco al detalle/lista de proyectos, cierre con Escape, `prefers-reduced-motion` y textos alternativos.

## Estructura

```text
.
├── index.html
├── package.json
├── tsconfig.json
├── vercel.json
├── .github/workflows/ci.yml
├── public/
│   ├── cv.pdf / cv-en.pdf
│   ├── favicon.svg / favicon.ico / favicon-32.png / apple-touch-icon.png
│   ├── robots.txt / 404.html
│   ├── fonts/ (subset latino derivado de IBM Plex + licencia OFL)
│   └── img/ (capturas optimizadas + fallback + social previews)
├── scripts/
│   └── prerender.mjs
└── src/
    ├── main.tsx           # hidratación del cliente
    ├── entry-server.tsx   # render SSR por ruta
    ├── seo.ts             # rutas, metadatos y JSON-LD
    ├── globals.css
    ├── data.ts            # textos, stack, proyectos, formación
    ├── App.tsx
    └── components/
        ├── Icons.tsx
        ├── Spotlight.tsx
        ├── Sidebar.tsx
        ├── ProjectDetail.tsx
        └── CvModal.tsx
```

## Cómo correrlo en local

```bash
npm install
npm run dev
```

## Compilar para producción

```bash
npm run build
npm run preview
```

El build ejecuta:

1. `tsc --noEmit` (chequeo de tipos).
2. `vite build` (cliente + assets en `dist/`).
3. `vite build --ssr src/entry-server.tsx --outDir dist-ssr` (bundle SSR temporal).
4. `node scripts/prerender.mjs` (genera el HTML de todas las rutas, `dist/sitemap.xml` y elimina `dist-ssr`).

## Despliegue en Vercel

El proyecto se detecta como Vite (build `npm run build`, salida `dist`). `vercel.json` activa `trailingSlash` para que las URLs canónicas con `/` final coincidan con las carpetas prerenderizadas, agrega headers de seguridad y define cache para assets, fuentes e imágenes. El workflow de GitHub Actions (`.github/workflows/ci.yml`) corre `npm ci` y `npm run build` en cada push/PR.

## Personalización rápida

- **Textos, idiomas (ES/EN), proyectos, formación y contacto:** `src/data.ts`.
- **Imágenes de proyectos:** reemplazar `public/img/*-480.webp` y `*-960.webp` (y actualizar rutas en `src/data.ts` si cambian los nombres).
- **CV descargable:** reemplazar `public/cv.pdf` y `public/cv-en.pdf` por las versiones actualizadas.
- **Vista previa imprimible del CV:** `src/components/CvModal.tsx` + estilos `@media print` en `src/globals.css`.
- **SEO social:** regenerar `public/img/social-preview.png` y `social-preview-en.png` (1200×630) y actualizar `SITE_URL` en `src/seo.ts` si cambia el dominio.
- **Colores y tipografía:** variables CSS en `src/globals.css`.
