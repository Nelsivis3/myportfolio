import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const projectRoot = fileURLToPath(new URL('..', import.meta.url));
const distDir = join(projectRoot, 'dist');
const serverDir = join(projectRoot, 'dist-ssr');

const templatePath = join(distDir, 'index.html');
const serverEntry = pathToFileURL(join(serverDir, 'entry-server.js')).href;

const { render, getAllRoutes, routePath } = await import(serverEntry);
const template = await readFile(templatePath, 'utf8');

if (!template.includes('<!--app-head-->')) {
  throw new Error('No se encontró el marcador <!--app-head--> en dist/index.html');
}
if (!/<div id="root">\s*<\/div>/.test(template)) {
  throw new Error('No se encontró <div id="root"></div> en dist/index.html');
}

const routes = getAllRoutes();
let rendered = 0;

for (const route of routes) {
  const path = routePath(route);
  const { html, head, lang } = render(route);

  const page = template
    .replace(/<html lang="[^"]*">/, `<html lang="${lang}">`)
    .replace(
      /<!--app-head-->[\s\S]*?<!--\/app-head-->/,
      `<!--app-head-->\n    ${head}\n    <!--/app-head-->`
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

await rm(serverDir, { recursive: true, force: true });
console.log(`\n${rendered} rutas prerenderizadas.`);
