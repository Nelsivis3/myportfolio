import { useCallback, useEffect, useRef, useState } from 'react';
import {
  EDUCATION,
  PROFILE,
  PROJECTS,
  STACK_GROUPS,
  UI_COPY,
  type Lang,
  type ProjectEntry,
  type SectionId,
  type Theme,
} from './data';
import { CvModal } from './components/CvModal';
import {
  CopyIcon,
  GitHubIcon,
  LinkedInIcon,
  TechIcon,
} from './components/Icons';
import { ProjectDetail } from './components/ProjectDetail';
import { Sidebar } from './components/Sidebar';
import { Spotlight } from './components/Spotlight';
import {
  applyPageMeta,
  homePath,
  parseRoutePath,
  projectPath,
  routePath,
  type PageRoute,
} from './seo';

const SECTION_IDS: SectionId[] = [
  'sobre-mi',
  ...(PROJECTS.length > 0 ? (['proyectos'] as SectionId[]) : []),
  'formacion',
  'contacto',
];

interface AppProps {
  initialRoute?: PageRoute;
}

// Posición absoluta en el documento sin verse afectada por transforms (p. ej. .reveal)
function getDocumentTop(el: HTMLElement): number {
  let top = 0;
  let node: HTMLElement | null = el;
  while (node && node !== document.body) {
    top += node.offsetTop;
    node = node.offsetParent instanceof HTMLElement ? node.offsetParent : null;
  }
  return top;
}

export function App({ initialRoute = { lang: 'es', projectKey: null } }: AppProps) {
  const initialProject = initialRoute.projectKey
    ? PROJECTS.find((project) => project.key === initialRoute.projectKey) ?? null
    : null;

  const [lang, setLang] = useState<Lang>(initialRoute.lang);
  const [theme, setTheme] = useState<Theme>('light');
  const [selectedProject, setSelectedProject] = useState<ProjectEntry | null>(
    initialProject
  );
  const [activeSection, setActiveSection] = useState<SectionId>(() =>
    initialProject ? 'proyectos' : 'sobre-mi'
  );
  const [cvOpen, setCvOpen] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [toastText, setToastText] = useState<string>('');
  const [toastVisible, setToastVisible] = useState<boolean>(false);
  const [routeTick, setRouteTick] = useState<number>(0);

  const clickLockRef = useRef<boolean>(false);
  const pendingScrollRef = useRef<SectionId | null>(null);
  const pendingScrollYRef = useRef<number | null>(null);
  const homeScrollRef = useRef<number>(0);
  const selectedProjectRef = useRef<ProjectEntry | null>(initialProject);
  const lastProjectKeyRef = useRef<ProjectEntry['key'] | null>(initialProject?.key ?? null);
  const pendingFocusProjectRef = useRef<ProjectEntry['key'] | null>(null);
  const clickLockTimerRef = useRef<number | null>(null);
  const scrollEndHandlerRef = useRef<(() => void) | null>(null);
  const sectionPositionsRef = useRef<{ id: SectionId; top: number }[]>([]);
  const viewportRef = useRef({ height: 0, docHeight: 0 });
  const toastTimerRef = useRef<number | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  const copy = UI_COPY[lang];
  const hasProjects = PROJECTS.length > 0;

  // Sincroniza <html lang> y metadatos con la ruta activa
  useEffect(() => {
    if (document.documentElement.lang !== lang) {
      document.documentElement.lang = lang;
    }
    applyPageMeta({ lang, projectKey: selectedProject?.key ?? null });
  }, [lang, selectedProject]);

  useEffect(() => {
    selectedProjectRef.current = selectedProject;
  }, [selectedProject]);

  // Reserva el gutter solo cuando las scrollbars ocupan espacio (no en overlay/móvil)
  useEffect(() => {
    const root = document.documentElement;
    if (window.innerWidth - root.clientWidth > 0) {
      root.classList.add('has-scrollbar-gutter');
    }
  }, []);

  // Sincroniza el tema visual con el estado de React después de hidratar
  useEffect(() => {
    const attr = document.documentElement.getAttribute('data-theme');
    if (attr === 'light' || attr === 'dark') {
      setTheme(attr);
      return;
    }
    try {
      const saved = window.localStorage.getItem('theme');
      if (saved === 'light' || saved === 'dark') {
        setTheme(saved);
        return;
      }
    } catch {
      // Sin acceso a storage
    }
    setTheme(
      window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
    );
  }, []);

  // Escucha cambios del tema del sistema si el usuario no forzó uno
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e: MediaQueryListEvent) => {
      try {
        if (window.localStorage.getItem('theme')) return;
      } catch {
        // Ignorar
      }
      document.documentElement.removeAttribute('data-theme');
      setTheme(e.matches ? 'dark' : 'light');
    };
    if (typeof media.addEventListener === 'function') {
      media.addEventListener('change', handleChange);
      return () => media.removeEventListener('change', handleChange);
    }
    return undefined;
  }, []);

  const handleToggleLang = useCallback(() => {
    const nextLang: Lang = lang === 'es' ? 'en' : 'es';
    const nextRoute: PageRoute = {
      lang: nextLang,
      projectKey: selectedProject?.key ?? null,
    };
    const hash = selectedProject ? '' : window.location.hash;
    try {
      window.history.pushState(null, '', `${routePath(nextRoute)}${hash}`);
    } catch {
      // Entornos embebidos pueden restringir history.pushState
    }
    try {
      window.localStorage.setItem('ns_lang', nextLang);
    } catch {
      // Sin acceso a storage
    }
    setLang(nextLang);
  }, [lang, selectedProject]);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: Theme = prev === 'light' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', next);
      try {
        window.localStorage.setItem('theme', next);
      } catch {
        // Sin acceso a storage
      }
      return next;
    });
  }, []);

  // Cachea posiciones de secciones para evitar lecturas de layout en cada frame de scroll
  const measureSections = useCallback(() => {
    viewportRef.current = {
      height: window.innerHeight || document.documentElement.clientHeight,
      docHeight: document.documentElement.scrollHeight,
    };
    const positions: { id: SectionId; top: number }[] = [];
    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (!el) continue;
      positions.push({ id, top: getDocumentTop(el) });
    }
    sectionPositionsRef.current = positions;
  }, []);

  // Scroll-spy determinístico (se pausa cuando se muestra el detalle de un proyecto)
  const updateActiveFromScroll = useCallback(() => {
    if (clickLockRef.current || selectedProject !== null) return;

    const scrollTop =
      window.scrollY ||
      window.pageYOffset ||
      document.documentElement.scrollTop ||
      0;

    if (!sectionPositionsRef.current.length || viewportRef.current.height === 0) {
      measureSections();
    }
    const positions = sectionPositionsRef.current;
    if (!positions.length) return;
    const { height: winHeight, docHeight } = viewportRef.current;

    if (scrollTop < 100) {
      setActiveSection('sobre-mi');
      return;
    }

    if (docHeight > winHeight + 120 && scrollTop + winHeight >= docHeight - 40) {
      setActiveSection('contacto');
      return;
    }

    const triggerY = winHeight * 0.3;
    let current: SectionId = SECTION_IDS[0];
    for (const item of positions) {
      if (item.top - scrollTop <= triggerY) {
        current = item.id;
      }
    }
    setActiveSection(current);
  }, [measureSections, selectedProject]);

  // Refresca las métricas cuando cambia el layout (idioma, ruta, fuentes)
  useEffect(() => {
    measureSections();
  }, [lang, selectedProject, measureSections]);

  const prefersReducedMotion = useCallback(() => {
    try {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch {
      return false;
    }
  }, []);

  const scrollToSection = useCallback((id: SectionId, smooth: boolean) => {
    const behavior: ScrollBehavior = smooth ? 'smooth' : 'auto';
    if (id === 'sobre-mi') {
      window.scrollTo({ top: 0, behavior });
      return;
    }
    document.getElementById(id)?.scrollIntoView({ block: 'start', behavior });
  }, []);

  const finishScrollLock = useCallback(() => {
    if (scrollEndHandlerRef.current) {
      window.removeEventListener('scrollend', scrollEndHandlerRef.current);
      scrollEndHandlerRef.current = null;
    }
    if (clickLockTimerRef.current !== null) {
      window.clearTimeout(clickLockTimerRef.current);
      clickLockTimerRef.current = null;
    }
    clickLockRef.current = false;
    updateActiveFromScroll();
  }, [updateActiveFromScroll]);

  const lockScrollSpyUntilScrollEnd = useCallback(() => {
    if (scrollEndHandlerRef.current) {
      window.removeEventListener('scrollend', scrollEndHandlerRef.current);
      scrollEndHandlerRef.current = null;
    }
    if (clickLockTimerRef.current !== null) {
      window.clearTimeout(clickLockTimerRef.current);
      clickLockTimerRef.current = null;
    }
    const onScrollEnd = () => finishScrollLock();
    scrollEndHandlerRef.current = onScrollEnd;
    window.addEventListener('scrollend', onScrollEnd, { passive: true });
    // Fallback para navegadores sin evento scrollend.
    clickLockTimerRef.current = window.setTimeout(finishScrollLock, 900);
  }, [finishScrollLock]);

  const handleOpenProject = useCallback(
    (project: ProjectEntry) => {
      clickLockRef.current = false;
      pendingScrollRef.current = null;
      pendingScrollYRef.current = null;
      pendingFocusProjectRef.current = null;
      lastProjectKeyRef.current = project.key;
      if (selectedProject === null) {
        homeScrollRef.current =
          window.scrollY || window.pageYOffset || 0;
      }
      try {
        window.history.pushState(null, '', projectPath(lang, project.key));
      } catch {
        // Entornos embebidos pueden restringir history.pushState
      }
      setSelectedProject(project);
      setActiveSection('proyectos');
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [lang, selectedProject]
  );

  const handleBackToProjects = useCallback(() => {
    clickLockRef.current = true;
    pendingScrollRef.current = 'proyectos';
    pendingScrollYRef.current = null;
    pendingFocusProjectRef.current = lastProjectKeyRef.current;
    setSelectedProject(null);
    setActiveSection('proyectos');
    try {
      window.history.replaceState(null, '', `${homePath(lang)}#proyectos`);
    } catch {
      // Entornos embebidos pueden restringir history.replaceState
    }
  }, [lang]);

  const handleNavigate = useCallback(
    (id: SectionId) => {
      clickLockRef.current = true;
      setActiveSection(id);

      if (selectedProject !== null) {
        pendingScrollRef.current = id;
        pendingScrollYRef.current = null;
        pendingFocusProjectRef.current = null;
        setSelectedProject(null);
        try {
          window.history.pushState(null, '', `${homePath(lang)}#${id}`);
        } catch {
          // Ignorar en entornos restringidos
        }
        return;
      }

      try {
        window.history.pushState(null, '', `${homePath(lang)}#${id}`);
      } catch {
        // Ignorar en entornos restringidos
      }

      const smooth = !prefersReducedMotion();
      scrollToSection(id, smooth);
      if (smooth) {
        lockScrollSpyUntilScrollEnd();
      } else {
        clickLockRef.current = false;
      }
    },
    [
      lang,
      selectedProject,
      prefersReducedMotion,
      scrollToSection,
      lockScrollSpyUntilScrollEnd,
    ]
  );

  // Sincroniza navegación con los botones atrás/adelante del navegador
  useEffect(() => {
    const handlePopState = () => {
      const route = parseRoutePath(window.location.pathname);
      const nextProject = route.projectKey
        ? PROJECTS.find((project) => project.key === route.projectKey) ?? null
        : null;
      const wasProject = selectedProjectRef.current !== null;
      setLang(route.lang);

      if (nextProject) {
        pendingScrollRef.current = null;
        pendingScrollYRef.current = null;
        setSelectedProject(nextProject);
        setActiveSection('proyectos');
        window.scrollTo({ top: 0, behavior: 'auto' });
      } else {
        const hashId = window.location.hash.replace(/^#/, '') as SectionId;
        if (wasProject) {
          pendingScrollRef.current = null;
          pendingScrollYRef.current = homeScrollRef.current;
          pendingFocusProjectRef.current = lastProjectKeyRef.current;
          clickLockRef.current = true;
        } else if (SECTION_IDS.includes(hashId)) {
          pendingScrollRef.current = hashId;
          pendingScrollYRef.current = null;
        } else {
          pendingScrollRef.current = 'sobre-mi';
          pendingScrollYRef.current = null;
        }
        setSelectedProject(null);
      }
      setRouteTick((tick) => tick + 1);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Tecla Escape para volver al listado de proyectos
  useEffect(() => {
    if (!selectedProject || cvOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleBackToProjects();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [selectedProject, cvOpen, handleBackToProjects]);

  // Listeners de scroll y resize para actualizar la sección activa (scroll-spy)
  useEffect(() => {
    let rafId = 0;
    let scrollIdleTimer = 0;
    const root = document.documentElement;
    const schedule = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        updateActiveFromScroll();
      });
    };

    const handleScroll = () => {
      // Mientras se hace scroll evita transiciones de hover/reveal que obligan a recalcular estilos
      root.classList.add('is-scrolling');
      if (scrollIdleTimer) window.clearTimeout(scrollIdleTimer);
      scrollIdleTimer = window.setTimeout(() => {
        scrollIdleTimer = 0;
        root.classList.remove('is-scrolling');
      }, 140);
      schedule();
    };

    const handleResize = () => {
      measureSections();
      schedule();
    };

    const releaseClickLock = () => {
      clickLockRef.current = false;
    };

    measureSections();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('wheel', releaseClickLock, { passive: true });
    window.addEventListener('touchstart', releaseClickLock, { passive: true });
    window.addEventListener('load', schedule);

    let resizeObserver: ResizeObserver | undefined;
    if ('ResizeObserver' in window) {
      resizeObserver = new ResizeObserver(() => {
        measureSections();
      });
      resizeObserver.observe(document.body);
    }

    let cancelled = false;
    const remeasure = () => {
      if (cancelled) return;
      measureSections();
      schedule();
    };
    if (document.fonts) {
      document.fonts.ready.then(remeasure).catch(() => {});
      document.fonts.addEventListener('loadingdone', remeasure);
    }

    if (!window.location.hash) {
      updateActiveFromScroll();
    }

    return () => {
      cancelled = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      if (scrollIdleTimer) window.clearTimeout(scrollIdleTimer);
      root.classList.remove('is-scrolling');
      resizeObserver?.disconnect();
      if (document.fonts) {
        document.fonts.removeEventListener('loadingdone', remeasure);
      }
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('wheel', releaseClickLock);
      window.removeEventListener('touchstart', releaseClickLock);
      window.removeEventListener('load', schedule);
    };
  }, [measureSections, updateActiveFromScroll]);

  // Revelado suave de las secciones inferiores (se re-ejecuta al volver del detalle)
  useEffect(() => {
    if (selectedProject !== null) return;
    const els = Array.from(document.querySelectorAll('.reveal'));
    if (pendingScrollRef.current || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [selectedProject]);

  // Ejecuta el scroll pendiente al volver desde el detalle de proyecto
  useEffect(() => {
    if (selectedProject !== null) return;
    const targetY = pendingScrollYRef.current;
    const targetId = pendingScrollRef.current;
    if (targetY === null && !targetId) return;
    pendingScrollYRef.current = null;
    pendingScrollRef.current = null;

    const rafId = window.requestAnimationFrame(() => {
      if (targetY !== null) {
        window.scrollTo({ top: targetY, behavior: 'auto' });
        clickLockRef.current = false;
        updateActiveFromScroll();
        return;
      }
      if (!targetId) return;
      if (targetId === 'sobre-mi') {
        window.scrollTo({ top: 0, behavior: 'auto' });
      } else {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'auto', block: 'start' });
        }
      }
      setActiveSection(targetId);
      if (clickLockTimerRef.current !== null) {
        window.clearTimeout(clickLockTimerRef.current);
      }
      clickLockTimerRef.current = window.setTimeout(() => {
        clickLockRef.current = false;
      }, 250);
    });

    return () => window.cancelAnimationFrame(rafId);
  }, [selectedProject, routeTick, updateActiveFromScroll]);

  // Restaura el foco en la fila del proyecto al volver del detalle
  useEffect(() => {
    if (selectedProject !== null) return;
    const projectKey = pendingFocusProjectRef.current;
    if (!projectKey) return;
    const rafId = window.requestAnimationFrame(() => {
      pendingFocusProjectRef.current = null;
      const row = document.querySelector<HTMLElement>(
        `[data-project="${projectKey}"]`
      );
      row?.focus({ preventScroll: true });
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [selectedProject, routeTick]);

  // Limpieza de timers de scroll / toast / copiado al desmontar
  useEffect(() => {
    return () => {
      if (clickLockTimerRef.current !== null) {
        window.clearTimeout(clickLockTimerRef.current);
      }
      if (scrollEndHandlerRef.current) {
        window.removeEventListener('scrollend', scrollEndHandlerRef.current);
        scrollEndHandlerRef.current = null;
      }
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const showToast = useCallback((message: string) => {
    setToastText(message);
    setToastVisible(true);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastVisible(false);
    }, 2500);
  }, []);

  const closeCv = useCallback(() => setCvOpen(false), []);

  const handleCopyEmail = useCallback(async () => {
    const email = PROFILE.email;
    let ok = false;

    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(email);
        ok = true;
      } catch {
        ok = false;
      }
    }

    if (!ok) {
      const ta = document.createElement('textarea');
      ta.value = email;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        ok = document.execCommand('copy');
      } catch {
        ok = false;
      }
      document.body.removeChild(ta);
    }

    if (!ok) {
      showToast(UI_COPY[lang].toastCopyError);
      return;
    }

    showToast(UI_COPY[lang].toastCopied);
    setCopied(true);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopied(false);
    }, 2000);
  }, [lang, showToast]);

  return (
    <>
      <a href="#main-content" className="skip-link">
        {copy.skipLink}
      </a>

      <Spotlight />

      <div className="app-shell">
        <Sidebar
          activeSection={activeSection}
          lang={lang}
          theme={theme}
          onNavigate={handleNavigate}
          onToggleLang={handleToggleLang}
          onToggleTheme={handleToggleTheme}
        />

        <main id="main-content" className="main-content" tabIndex={-1}>
          {selectedProject ? (
            <ProjectDetail
              project={selectedProject}
              lang={lang}
              onBack={handleBackToProjects}
            />
          ) : (
            <>
              {/* ========================================
                  SECCIÓN 1: SOBRE MÍ (#sobre-mi)
              ========================================= */}
              <section id="sobre-mi" className="section-block">
                <h1 className="sr-only">
                  {PROFILE.fullName} — {copy.cvRole}
                </h1>
                <div className="about-copy">
                  <p>
                    {copy.aboutP1} {copy.aboutP2}
                  </p>
                </div>

                <div className="about-actions">
                  {hasProjects && (
                    <a
                      href="#proyectos"
                      className="underline-cta underline-cta-primary"
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavigate('proyectos');
                      }}
                    >
                      {copy.ctaProjects}
                    </a>
                  )}
                  <a
                    href={PROFILE.cvUrl[lang]}
                    download
                    className="underline-cta"
                  >
                    {copy.ctaCv}
                  </a>
                  <button
                    type="button"
                    className="underline-cta"
                    onClick={() => setCvOpen(true)}
                  >
                    {copy.ctaCvPreview}
                  </button>
                </div>

            <div className="section-divider" />

            <div>
              <h2 className="stack-heading">{copy.stackTitle}</h2>
              <div className="stack-grid">
                {STACK_GROUPS.map((group) => (
                  <div key={group.id}>
                    <h3 className="stack-category-title">
                      {group.title[lang]}
                    </h3>
                    <div className="stack-chips">
                      {group.items.map((item) => (
                        <span key={item.name} className="tech-chip">
                          <TechIcon id={item.icon} />
                          {lang === 'es' ? item.nameEs ?? item.name : item.name}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ========================================
              SECCIÓN 2: PROYECTOS (#proyectos)
          ========================================= */}
          {hasProjects && (
          <section id="proyectos" className="section-block reveal">
            <div className="projects-header">
              <p className="projects-eyebrow">{copy.projectsEyebrow}</p>
              <h2 className="projects-title">{copy.projectsTitle}</h2>
              <p className="projects-intro">{copy.projectsIntro}</p>
            </div>

            <div className="projects-list">
              {PROJECTS.map((project) => {
                const pCopy = project.copy[lang];
                return (
                  <a
                    key={project.key}
                    className="project-row"
                    data-project={project.key}
                    href={projectPath(lang, project.key)}
                    onClick={(e) => {
                      if (
                        e.metaKey ||
                        e.ctrlKey ||
                        e.shiftKey ||
                        e.altKey ||
                        e.button !== 0
                      ) {
                        return;
                      }
                      e.preventDefault();
                      handleOpenProject(project);
                    }}
                  >
                    <div className="project-row-content">
                      <p className="project-cat">{pCopy.cat}</p>
                      <h3 className="project-title">{pCopy.title}</h3>
                      {pCopy.subtitle && (
                        <p className="project-subtitle">{pCopy.subtitle}</p>
                      )}
                      <p className="project-summary">{pCopy.cardSummary}</p>
                      <div className="project-link-wrap">
                        <span className="project-link">
                          <span>{copy.projectsView}</span>
                          <span aria-hidden="true">↗</span>
                        </span>
                      </div>
                    </div>

                    <div className="project-preview">
                      <img
                        src={project.imgSmall}
                        srcSet={`${project.imgSmall} 480w, ${project.img} 960w`}
                        sizes="(min-width: 768px) 260px, 100vw"
                        width={960}
                        height={540}
                        alt={pCopy.title}
                        loading="lazy"
                        decoding="async"
                        onError={(e) => {
                          const target = e.currentTarget;
                          if (!target.src.endsWith(project.fallback)) {
                            target.removeAttribute('srcset');
                            target.src = project.fallback;
                          }
                        }}
                      />
                    </div>
                  </a>
                );
              })}
            </div>
          </section>
          )}

          {/* ========================================
              SECCIÓN 3: FORMACIÓN (#formacion)
          ========================================= */}
          <section id="formacion" className="section-block reveal">
            <div className="section-header">
              <h2 className="section-title">{copy.eduTitle}</h2>
              <span className="section-number">{hasProjects ? '03' : '02'}</span>
            </div>

            <div className="edu-list">
              {EDUCATION.map((item) => (
                <div key={item.id} className="edu-row">
                  <span className="edu-date">{item.date[lang]}</span>
                  <div className="edu-info">
                    <h3 className="edu-title">{item.title[lang]}</h3>
                    <p className="edu-sub">{item.sub[lang]}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="languages-block">
              <h3 className="languages-title">{copy.langTitle}</h3>
              <div className="languages-row">
                <span>
                  <strong>{copy.langEs}</strong> {copy.langEsLvl}
                </span>
                <span className="languages-dot" aria-hidden="true">
                  ·
                </span>
                <span>
                  <strong>{copy.langEn}</strong> {copy.langEnLvl}
                </span>
              </div>
            </div>
          </section>

          {/* ========================================
              SECCIÓN 4: CONTACTO (#contacto)
          ========================================= */}
          <section id="contacto" className="section-block reveal">
            <div className="section-header">
              <h2 className="section-title">{copy.contactTitle}</h2>
              <span className="section-number">{hasProjects ? '04' : '03'}</span>
            </div>

            <div className="contact-email-card">
              <div className="contact-email-info">
                <p className="contact-email-label">Email</p>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="contact-email-link"
                >
                  {PROFILE.email}
                </a>
              </div>
              <div className="contact-email-actions">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={handleCopyEmail}
                >
                  <CopyIcon />
                  <span>{copied ? copy.contactCopied : copy.contactCopy}</span>
                </button>
                <a href={`mailto:${PROFILE.email}`} className="btn-primary">
                  <span>{copy.contactSend}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>

            <div className="contact-social-grid">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-social-card"
              >
                <GitHubIcon className="contact-social-icon" />
                <div className="contact-social-text">
                  <p className="contact-social-name">GitHub</p>
                  <p className="contact-social-handle">{PROFILE.githubHandle}</p>
                </div>
                <span className="contact-social-arrow" aria-hidden="true">
                  ↗
                </span>
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-social-card"
              >
                <LinkedInIcon className="contact-social-icon" />
                <div className="contact-social-text">
                  <p className="contact-social-name">LinkedIn</p>
                  <p className="contact-social-handle">
                    {PROFILE.linkedinHandle}
                  </p>
                </div>
                <span className="contact-social-arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            </div>

            <footer className="site-footer">
              <p>
                {PROFILE.location} · {PROFILE.fullName} © 2026
              </p>
              <p className="footer-phone">{PROFILE.phone}</p>
            </footer>
            </section>
            </>
          )}
        </main>
      </div>

      <CvModal isOpen={cvOpen} lang={lang} onClose={closeCv} />

      <div
        className={`toast ${toastVisible ? 'is-visible' : ''}`}
        role="status"
        aria-live="polite"
      >
        {toastText}
      </div>
    </>
  );
}

export default App;
