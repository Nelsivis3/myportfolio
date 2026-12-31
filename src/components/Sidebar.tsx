import { memo, useEffect, useRef, useState } from 'react';
import {
  NAV_ITEMS,
  PROFILE,
  PROJECTS,
  UI_COPY,
  type Lang,
  type SectionId,
  type Theme,
} from '../data';
import { homePath } from '../seo';
import { GitHubIcon, LinkedInIcon, MailIcon } from './Icons';

interface SidebarProps {
  activeSection: SectionId;
  lang: Lang;
  theme: Theme;
  onNavigate: (id: SectionId) => void;
  onToggleLang: () => void;
  onToggleTheme: () => void;
}

const argentinaTimeFormatter = (() => {
  try {
    return new Intl.DateTimeFormat('es-AR', {
      timeZone: 'America/Argentina/Buenos_Aires',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    });
  } catch {
    return null;
  }
})();

function formatArgentinaTime(): string {
  if (!argentinaTimeFormatter) return 'ART UTC-3';
  return 'ART ' + argentinaTimeFormatter.format(new Date());
}

export const Sidebar = memo(function Sidebar({
  activeSection,
  lang,
  theme,
  onNavigate,
  onToggleLang,
  onToggleTheme,
}: SidebarProps) {
  const [clock, setClock] = useState<string>('');
  const mobileNavRef = useRef<HTMLElement | null>(null);
  const copy = UI_COPY[lang];
  const navItems = PROJECTS.length > 0
    ? NAV_ITEMS
    : NAV_ITEMS.filter((item) => item.id !== 'proyectos');
  const themeLabel = theme === 'light' ? copy.themeToDark : copy.themeToLight;
  const themeAria = theme === 'light' ? copy.themeToDarkAria : copy.themeToLightAria;

  useEffect(() => {
    setClock(formatArgentinaTime());
    const timer = window.setInterval(() => {
      setClock(formatArgentinaTime());
    }, 30000);
    return () => window.clearInterval(timer);
  }, []);

  // Mantiene visible la sección activa en la navegación móvil al hacer scroll.
  useEffect(() => {
    const nav = mobileNavRef.current;
    if (!nav || !window.matchMedia('(max-width: 1023px)').matches) return;
    const activeLink = nav.querySelector<HTMLElement>(
      '.mobile-nav-link.is-active'
    );
    if (!activeLink) return;
    const navRect = nav.getBoundingClientRect();
    const linkRect = activeLink.getBoundingClientRect();
    const target =
      nav.scrollLeft +
      (linkRect.left - navRect.left) -
      (nav.clientWidth - linkRect.width) / 2;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    nav.scrollTo({
      left: Math.max(0, target),
      behavior: reduced ? 'auto' : 'smooth',
    });
  }, [activeSection, lang]);

  const renderUtilityControls = () => (
    <div className="utility-row">
      <button
        type="button"
        className="ghost-btn lang-btn"
        onClick={onToggleLang}
        aria-label={copy.langAria}
      >
        <span className={`lang-label ${lang === 'es' ? 'is-active' : ''}`}>ES</span>
        <span className="lang-slash">/</span>
        <span className={`lang-label ${lang === 'en' ? 'is-active' : ''}`}>EN</span>
      </button>
      <span className="utility-sep" aria-hidden="true" />
      <button
        type="button"
        className="ghost-btn"
        onClick={onToggleTheme}
        aria-label={themeAria}
        aria-pressed={theme === 'dark'}
      >
        {themeLabel}
      </button>
    </div>
  );

  return (
    <>
      {/* Header sticky para móvil y tablet (< 1024px) */}
      <header className="mobile-header">
        <div className="mobile-header-top">
          <a
            href={homePath(lang)}
            className="mobile-brand"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('sobre-mi');
            }}
          >
            {PROFILE.inlineName}
          </a>
          {renderUtilityControls()}
        </div>
        <nav
          ref={mobileNavRef}
          className="mobile-nav"
          aria-label={copy.navAria}
        >
          {navItems.map((item) => {
            const active = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`${homePath(lang)}#${item.id}`}
                aria-current={active ? 'true' : undefined}
                className={`mobile-nav-link ${active ? 'is-active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.id);
                }}
              >
                {item.label[lang]}
              </a>
            );
          })}
        </nav>
      </header>

      {/* Barra lateral fija en escritorio (>= 1024px) */}
      <aside id="desktop-sidebar" className="desktop-sidebar">
        <div>
          <a
            href={homePath(lang)}
            className="desktop-wordmark"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('sobre-mi');
            }}
          >
            {PROFILE.nameLines[0]}
            <br />
            {PROFILE.nameLines[1]}
          </a>

          <nav className="desktop-nav" aria-label={copy.navAria}>
            {navItems.map((item) => {
              const active = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`${homePath(lang)}#${item.id}`}
                  aria-current={active ? 'true' : undefined}
                  className={`desktop-nav-link ${active ? 'is-active' : ''}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.id);
                  }}
                >
                  <span className="nav-indicator" aria-hidden="true" />
                  <span>{item.label[lang]}</span>
                </a>
              );
            })}
          </nav>
        </div>

        <div className="sidebar-bottom">
          {renderUtilityControls()}

          <div className="social-links">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              aria-label="GitHub"
            >
              <GitHubIcon />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              aria-label="LinkedIn"
            >
              <LinkedInIcon />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="social-link"
              aria-label="Email"
            >
              <MailIcon />
            </a>
          </div>

          <p className="location-line">
            <span>{PROFILE.location}</span>
            <span aria-hidden="true">·</span>
            <span className="live-clock">{clock}</span>
          </p>
        </div>
      </aside>
    </>
  );
});
