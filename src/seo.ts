import { PROFILE, PROJECTS, type Lang, type ProjectKey } from './data';

export const SITE_URL = 'https://nelsonsivisstum.pages.dev';

export interface PageRoute {
  lang: Lang;
  projectKey: ProjectKey | null;
}

export function homePath(lang: Lang): string {
  return lang === 'en' ? '/en/' : '/';
}

export function projectPath(lang: Lang, key: ProjectKey): string {
  const project = PROJECTS.find((item) => item.key === key);
  const slug = project?.slug ?? key;
  return lang === 'en' ? `/en/projects/${slug}/` : `/proyectos/${slug}/`;
}

export function routePath(route: PageRoute): string {
  return route.projectKey
    ? projectPath(route.lang, route.projectKey)
    : homePath(route.lang);
}

export function parseRoutePath(pathname: string): PageRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/en') return { lang: 'en', projectKey: null };
  if (clean === '/') return { lang: 'es', projectKey: null };

  const esMatch = clean.match(/^\/proyectos\/([a-z0-9-]+)$/i);
  if (esMatch) {
    const slug = esMatch[1];
    const project = PROJECTS.find((item) => item.slug === slug);
    if (project) return { lang: 'es', projectKey: project.key };
  }

  const enMatch = clean.match(/^\/en\/projects\/([a-z0-9-]+)$/i);
  if (enMatch) {
    const slug = enMatch[1];
    const project = PROJECTS.find((item) => item.slug === slug);
    if (project) return { lang: 'en', projectKey: project.key };
  }

  return { lang: 'es', projectKey: null };
}

export function getAllRoutes(): PageRoute[] {
  const routes: PageRoute[] = [
    { lang: 'es', projectKey: null },
    { lang: 'en', projectKey: null },
  ];
  for (const project of PROJECTS) {
    routes.push({ lang: 'es', projectKey: project.key });
    routes.push({ lang: 'en', projectKey: project.key });
  }
  return routes;
}

export interface PageMeta {
  title: string;
  description: string;
  path: string;
  canonical: string;
  image: string;
  locale: string;
  alternates: { lang: Lang; href: string }[];
  type: 'website' | 'article';
  personJsonLd: Record<string, unknown>;
  projectJsonLd?: Record<string, unknown>;
}

const HOME_META: Record<Lang, { title: string; description: string }> = {
  es: {
    title: 'Nelson Sivisstum — Desarrollador de Software Junior (Python / Django)',
    description:
      'Portfolio de Nelson Sivisstum, desarrollador de software junior con foco en backend y desarrollo de aplicaciones web: Python, Django, PostgreSQL, React, Docker y CI/CD. Formosa, Argentina.',
  },
  en: {
    title: 'Nelson Sivisstum — Junior Software Developer (Python / Django)',
    description:
      'Portfolio of Nelson Sivisstum, Junior Software Developer focused on backend and web application development: Python, Django, PostgreSQL, React, Docker, and CI/CD. Formosa, Argentina.',
  },
};

export function getPageMeta(route: PageRoute): PageMeta {
  const { lang, projectKey } = route;
  const project = projectKey
    ? PROJECTS.find((item) => item.key === projectKey) ?? null
    : null;
  const path = routePath(route);
  const canonical = `${SITE_URL}${path}`;
  const image = `${SITE_URL}${lang === 'es' ? '/img/social-preview.png' : '/img/social-preview-en.png'}`;
  const locale = lang === 'es' ? 'es_AR' : 'en_US';

  const alternates = [
    {
      lang: 'es' as const,
      href: `${SITE_URL}${routePath({ lang: 'es', projectKey })}`,
    },
    {
      lang: 'en' as const,
      href: `${SITE_URL}${routePath({ lang: 'en', projectKey })}`,
    },
  ];

  const personJsonLd: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: PROFILE.fullName,
    url: SITE_URL,
    jobTitle:
      lang === 'es' ? 'Desarrollador de Software Junior' : 'Junior Software Developer',
    email: `mailto:${PROFILE.email}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Formosa',
      addressCountry: 'AR',
    },
    sameAs: [PROFILE.githubUrl, PROFILE.linkedinUrl],
    knowsAbout: [
      'Python',
      'Django',
      'Django REST Framework',
      'SQL',
      'PostgreSQL',
      'React',
      'TypeScript',
      'Vite',
      'REST APIs',
      'RBAC',
      'Docker',
      'GitHub Actions',
      'Playwright',
    ],
  };

  if (project) {
    const copy = project.copy[lang];
    return {
      title: `${copy.title} — ${copy.subtitle ?? (lang === 'es' ? 'Proyecto' : 'Project')} | Nelson Sivisstum`,
      description: copy.cardSummary,
      path,
      canonical,
      image,
      locale,
      alternates,
      type: 'article',
      personJsonLd,
      projectJsonLd: {
        '@context': 'https://schema.org',
        '@type': 'CreativeWork',
        name: copy.title,
        description: copy.cardSummary,
        url: canonical,
        inLanguage: lang,
        author: {
          '@type': 'Person',
          name: PROFILE.fullName,
          url: SITE_URL,
        },
        keywords: project.techs.map((tech) => tech.name).join(', '),
      },
    };
  }

  return {
    title: HOME_META[lang].title,
    description: HOME_META[lang].description,
    path,
    canonical,
    image,
    locale,
    alternates,
    type: 'website',
    personJsonLd,
  };
}

function setMetaTag(
  attr: 'name' | 'property',
  key: string,
  content: string
): void {
  let el = document.head.querySelector<HTMLMetaElement>(
    `meta[${attr}="${key}"]`
  );
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  if (el.getAttribute('content') !== content) {
    el.setAttribute('content', content);
  }
}

function setCanonical(href: string): void {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.rel = 'canonical';
    document.head.appendChild(el);
  }
  if (el.getAttribute('href') !== href) {
    el.href = href;
  }
}

function setAlternate(lang: string, href: string): void {
  let el = document.head.querySelector<HTMLLinkElement>(
    `link[rel="alternate"][hreflang="${lang}"]`
  );
  if (!el) {
    el = document.createElement('link');
    el.rel = 'alternate';
    el.hreflang = lang;
    document.head.appendChild(el);
  }
  if (el.getAttribute('href') !== href) {
    el.href = href;
  }
}

function setJsonLd(id: string, data: Record<string, unknown> | undefined): void {
  const existing = document.getElementById(id);
  if (!data) {
    existing?.remove();
    return;
  }
  let script = existing as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = id;
    document.head.appendChild(script);
  }
  const json = JSON.stringify(data);
  if (script.textContent !== json) {
    script.textContent = json;
  }
}

export function applyPageMeta(route: PageRoute): void {
  if (typeof document === 'undefined') return;
  const meta = getPageMeta(route);

  if (document.title !== meta.title) {
    document.title = meta.title;
  }
  setMetaTag('name', 'description', meta.description);
  setCanonical(meta.canonical);
  for (const alternate of meta.alternates) {
    setAlternate(alternate.lang, alternate.href);
  }
  setAlternate('x-default', meta.alternates[0].href);

  setMetaTag('property', 'og:type', meta.type);
  setMetaTag('property', 'og:title', meta.title);
  setMetaTag('property', 'og:description', meta.description);
  setMetaTag('property', 'og:url', meta.canonical);
  setMetaTag('property', 'og:image', meta.image);
  setMetaTag('property', 'og:image:width', '1200');
  setMetaTag('property', 'og:image:height', '630');
  setMetaTag('property', 'og:locale', meta.locale);
  setMetaTag(
    'property',
    'og:locale:alternate',
    meta.locale === 'es_AR' ? 'en_US' : 'es_AR'
  );
  setMetaTag('property', 'og:site_name', PROFILE.fullName);

  setMetaTag('name', 'twitter:card', 'summary_large_image');
  setMetaTag('name', 'twitter:title', meta.title);
  setMetaTag('name', 'twitter:description', meta.description);
  setMetaTag('name', 'twitter:image', meta.image);

  setJsonLd('ld-person', meta.personJsonLd);
  setJsonLd('ld-project', meta.projectJsonLd);
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escapeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function renderSeoHead(meta: PageMeta): string {
  const tags: string[] = [
    `<title>${escapeHtml(meta.title)}</title>`,
    `<meta name="description" content="${escapeHtml(meta.description)}" />`,
    '<meta name="robots" content="index,follow" />',
    `<link rel="canonical" href="${escapeHtml(meta.canonical)}" />`,
  ];

  for (const alternate of meta.alternates) {
    tags.push(
      `<link rel="alternate" hreflang="${alternate.lang}" href="${escapeHtml(alternate.href)}" />`
    );
  }
  tags.push(
    `<link rel="alternate" hreflang="x-default" href="${escapeHtml(meta.alternates[0].href)}" />`
  );

  tags.push(
    `<meta property="og:type" content="${meta.type}" />`,
    `<meta property="og:title" content="${escapeHtml(meta.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(meta.description)}" />`,
    `<meta property="og:url" content="${escapeHtml(meta.canonical)}" />`,
    `<meta property="og:image" content="${escapeHtml(meta.image)}" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    `<meta property="og:locale" content="${meta.locale}" />`,
    `<meta property="og:locale:alternate" content="${meta.locale === 'es_AR' ? 'en_US' : 'es_AR'}" />`,
    `<meta property="og:site_name" content="${escapeHtml(PROFILE.fullName)}" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${escapeHtml(meta.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(meta.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(meta.image)}" />`,
    `<script type="application/ld+json" id="ld-person">${escapeJsonLd(meta.personJsonLd)}</script>`
  );

  if (meta.projectJsonLd) {
    tags.push(
      `<script type="application/ld+json" id="ld-project">${escapeJsonLd(meta.projectJsonLd)}</script>`
    );
  }

  return tags.join('\n    ');
}
