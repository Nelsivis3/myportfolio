import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const projectRoot = fileURLToPath(new URL('..', import.meta.url));
const distDir = join(projectRoot, 'dist');
const serverDir = join(projectRoot, 'dist-ssr');

const templatePath = join(distDir, 'index.html');
const serverEntry = pathToFileURL(join(serverDir, 'entry-server.js')).href;

const { render, getAllRoutes, getPageMeta, routePath } = await import(serverEntry);
const rawTemplate = await readFile(templatePath, 'utf8');

if (!rawTemplate.includes('<!--app-head-->')) {
  throw new Error('No se encontró el marcador <!--app-head--> en dist/index.html');
}
if (!/<div id="root">\s*<\/div>/.test(rawTemplate)) {
  throw new Error('No se encontró <div id="root"></div> en dist/index.html');
}

// Inlinea el CSS crítico para eliminar una petición bloqueante en el primer render.
const stylesheetHrefs = [];
const template = await (async () => {
  const matches = [...rawTemplate.matchAll(/<link[^>]*rel="stylesheet"[^>]*>/g)];
  let result = rawTemplate;
  let inlinedCss = '';
  for (const match of matches) {
    const tag = match[0];
    const href = tag.match(/href="([^"]+)"/)?.[1];
    if (!href || !href.startsWith('/assets/')) continue;
    const css = await readFile(join(distDir, href.slice(1)), 'utf8').then(
      (value) => value.replace(/<\/style/gi, '<\\/style')
    );
    inlinedCss += css;
    result = result.replace(tag, '');
    stylesheetHrefs.push(href.slice(1));
  }
  if (inlinedCss) {
    result = result.replace(
      /<script type="module"/,
      () => `<style>${inlinedCss}</style>\n    <script type="module"`
    );
  }
  return result;
})();

const routes = getAllRoutes();
let rendered = 0;

for (const route of routes) {
  const path = routePath(route);
  const { html, head, lang } = render(route);

  const page = template
    .replace(/<html lang="[^"]*">/, `<html lang="${lang}">`)
    .replace(
      /<!--app-head-->[\s\S]*?<!--\/app-head-->/,
      `\n    ${head}\n    `
    )
    .replace(/<div id="root">\s*<\/div>/, `<div id="root">${html}</div>`);

  const relative = path.replace(/^\//, '');
  const outFile =
    relative === ''
      ? join(distDir, 'index.html')
      : join(distDir, relative, 'index.html');

  await mkdir(dirname(outFile), { recursive: true });
  await writeFile(outFile, page, 'utf8');
  rendered += 1;
  console.log(`prerendered ${path} -> ${outFile.replace(projectRoot, '.')}`);
}

const escapeXml = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

const lastmod = new Date().toISOString().slice(0, 10);
const sitemapEntries = routes.map((route) => {
  const meta = getPageMeta(route);
  const priority = route.projectKey
    ? route.lang === 'es'
      ? '0.8'
      : '0.7'
    : route.lang === 'es'
      ? '1.0'
      : '0.9';
  const alternates = meta.alternates
    .map(
      (alternate) =>
        `    <xhtml:link rel="alternate" hreflang="${alternate.lang}" href="${escapeXml(alternate.href)}" />`
    )
    .join('\n');
  const xDefault = `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(meta.alternates[0].href)}" />`;

  return [
    '  <url>',
    `    <loc>${escapeXml(meta.canonical)}</loc>`,
    `    <lastmod>${lastmod}</lastmod>`,
    '    <changefreq>monthly</changefreq>',
    `    <priority>${priority}</priority>`,
    alternates,
    xDefault,
    '  </url>',
  ].join('\n');
});

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml"
>
${sitemapEntries.join('\n')}
</urlset>
`;

await writeFile(join(distDir, 'sitemap.xml'), sitemap, 'utf8');
console.log(`sitemap.xml generado con ${routes.length} URLs`);

for (const href of stylesheetHrefs) {
  await rm(join(distDir, href), { force: true });
  console.log(`CSS inlineado y archivo eliminado: /${href}`);
}

await rm(serverDir, { recursive: true, force: true });
console.log(`\n${rendered} rutas prerenderizadas.`);
