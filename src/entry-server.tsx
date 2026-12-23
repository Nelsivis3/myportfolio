import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { App } from './App';
import {
  getAllRoutes,
  getPageMeta,
  renderSeoHead,
  routePath,
  type PageRoute,
} from './seo';

export { getAllRoutes, getPageMeta, routePath };
export type { PageRoute };

export interface RenderResult {
  html: string;
  head: string;
  lang: 'es' | 'en';
}

export function render(route: PageRoute): RenderResult {
  const html = renderToString(
    <StrictMode>
      <App initialRoute={route} />
    </StrictMode>
  );
  const meta = getPageMeta(route);

  return {
    html,
    head: renderSeoHead(meta),
    lang: route.lang,
  };
}
