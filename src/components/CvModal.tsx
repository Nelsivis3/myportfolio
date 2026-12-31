import { memo, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import {
  CV_EXPERIENCE,
  EDUCATION,
  PROFILE,
  PROJECTS,
  STACK_GROUPS,
  UI_COPY,
  type Lang,
} from '../data';

interface CvModalProps {
  isOpen: boolean;
  lang: Lang;
  onClose: () => void;
}

export const CvModal = memo(function CvModal({ isOpen, lang, onClose }: CvModalProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    previouslyFocusedRef.current = document.activeElement as HTMLElement | null;
    dialogRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const rootEl = document.getElementById('root');
    const hadInert = rootEl?.hasAttribute('inert') ?? false;
    const prevAriaHidden = rootEl?.getAttribute('aria-hidden') ?? null;
    if (rootEl) {
      rootEl.setAttribute('inert', '');
      rootEl.setAttribute('aria-hidden', 'true');
    }

    const getFocusable = () =>
      Array.from(
        dialogRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        ) ?? []
      );

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== 'Tab') return;
      const focusable = getFocusable();
      if (focusable.length === 0) {
        e.preventDefault();
        dialogRef.current?.focus();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      if (e.shiftKey) {
        if (active === first || active === dialogRef.current) {
          e.preventDefault();
          last.focus();
        }
      } else if (active === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
      if (rootEl) {
        if (!hadInert) rootEl.removeAttribute('inert');
        if (prevAriaHidden === null) {
          rootEl.removeAttribute('aria-hidden');
        } else {
          rootEl.setAttribute('aria-hidden', prevAriaHidden);
        }
      }
      previouslyFocusedRef.current?.focus?.();
    };
  }, [isOpen, onClose]);

  if (!isOpen || typeof document === 'undefined') return null;

  const ui = UI_COPY[lang];
  const cvHref = PROFILE.cvUrl[lang];

  return createPortal(
    <div
      id="cv-modal"
      className="modal-root"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
    >
      <div
        id="cv-modal-backdrop"
        className="modal-backdrop"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        ref={dialogRef}
        className="modal-panel modal-panel--cv"
        tabIndex={-1}
      >
        <div id="cv-modal-toolbar" className="modal-toolbar">
          <h2 id="cv-modal-title" className="modal-toolbar-title">
            {ui.cvModalTitle}
          </h2>
          <div className="modal-toolbar-actions">
            <a href={cvHref} download className="modal-print-btn">
              {ui.cvDownloadPdf}
            </a>
            <button
              type="button"
              className="modal-ghost-btn"
              onClick={() => window.print()}
            >
              {ui.cvPrint}
            </button>
            <button
              type="button"
              className="modal-close-btn"
              onClick={onClose}
              aria-label={ui.closeAria}
            >
              <span aria-hidden="true">×</span>
            </button>
          </div>
        </div>

        <div id="cv-paper" className="cv-paper">
          <div className="cv-header">
            <h3 className="cv-name">{PROFILE.fullName}</h3>
            <p className="cv-role">{ui.cvRole}</p>
            <p className="cv-contact">
              {PROFILE.location} |{' '}
              <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a> |{' '}
              {PROFILE.phone} |{' '}
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {PROFILE.linkedinHandle}
              </a>{' '}
              |{' '}
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {PROFILE.githubHandle}
              </a>{' '}
              |{' '}
              <a
                href={`https://${PROFILE.site}/`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {PROFILE.site}
              </a>
            </p>
          </div>

          <div>
            <h4 className="cv-section-title">{ui.cvSecProfile}</h4>
            <p className="cv-text">{ui.cvProfile}</p>
          </div>

          {PROJECTS.length > 0 && (
            <div>
              <h4 className="cv-section-title">{ui.cvSecProjects}</h4>
              {PROJECTS.map((project) => {
                const copy = project.copy[lang];
                const demoLabel = project.demo
                  ?.replace(/^https?:\/\//, '')
                  .replace(/\/$/, '');
                const repoLabel = project.repo.replace(/^https?:\/\//, '');
                return (
                  <div key={project.key} className="cv-project">
                    <p className="cv-row-between">
                      <span className="cv-row-title">
                        {copy.title} — {copy.subtitle}
                      </span>
                      <span className="cv-row-date">{copy.period}</span>
                    </p>
                    <p className="cv-project-meta">
                      {ui.cvProjectType}
                      {project.demo && (
                        <>
                          {' · Demo: '}
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {demoLabel}
                          </a>
                        </>
                      )}
                      {' · GitHub: '}
                      <a
                        href={project.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {repoLabel}
                      </a>
                    </p>
                    <ul className="cv-bullets">
                      {copy.cvBullets.map((bullet, idx) => (
                        <li key={idx}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          )}

          <div>
            <h4 className="cv-section-title">{ui.cvSecOther}</h4>
            {CV_EXPERIENCE.map((job) => (
              <div key={job.id} className="cv-project">
                <p className="cv-row-between">
                  <span className="cv-row-title">{job.title[lang]}</span>
                  <span className="cv-row-date">{job.date[lang]}</span>
                </p>
                {job.bullets && (
                  <ul className="cv-bullets">
                    {job.bullets[lang].map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>
                )}
                {job.description && (
                  <p className="cv-text">{job.description[lang]}</p>
                )}
              </div>
            ))}
          </div>

          <div>
            <h4 className="cv-section-title">{ui.cvSecEdu}</h4>
            {EDUCATION.map((item) => (
              <div key={item.id} className="cv-project">
                <p className="cv-row-between">
                  <span className="cv-row-title">{item.sub[lang]}</span>
                  <span className="cv-row-date">{item.date[lang]}</span>
                </p>
                <p className="cv-text">{item.title[lang]}</p>
              </div>
            ))}
          </div>

          <div>
            <h4 className="cv-section-title">{ui.cvSecSkills}</h4>
            {STACK_GROUPS.map((group) => (
              <p key={group.id} className="cv-text">
                <strong>{group.title[lang]}:</strong>{' '}
                {group.items
                  .map((item) =>
                    lang === 'es' ? item.nameEs ?? item.name : item.name
                  )
                  .join(', ')}
              </p>
            ))}
            <p className="cv-text">
              <strong>{ui.langTitle}:</strong> {ui.cvLanguages}
            </p>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
});
