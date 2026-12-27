import { memo, useEffect, useRef, useState } from 'react';
import { UI_COPY, type Lang, type ProjectEntry } from '../data';
import { ArrowLeftIcon, GitHubIcon, TechIcon } from './Icons';

interface ProjectDetailProps {
  project: ProjectEntry;
  lang: Lang;
  onBack: () => void;
}

export const ProjectDetail = memo(function ProjectDetail({ project, lang, onBack }: ProjectDetailProps) {
  const [imgSrc, setImgSrc] = useState<string>(project.img);
  const headingRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    setImgSrc(project.img);
  }, [project]);

  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
  }, [project.key]);

  const handleImgError = () => {
    if (imgSrc !== project.fallback) setImgSrc(project.fallback);
  };

  const copy = project.copy[lang];
  const ui = UI_COPY[lang];
  const eyebrow = `${copy.cat} · ${copy.period}`;

  return (
    <article className="project-detail" aria-labelledby="pd-title">
      <button type="button" className="pd-back" onClick={onBack}>
        <ArrowLeftIcon />
        <span>{ui.backToProjects}</span>
      </button>

      <header className="pd-header">
        <p className="pd-eyebrow">{eyebrow}</p>
        <h1
          id="pd-title"
          className="pd-title"
          tabIndex={-1}
          ref={headingRef}
        >
          {copy.title}
        </h1>
        {copy.subtitle && <p className="pd-subtitle">{copy.subtitle}</p>}
      </header>

      <div className="pd-hero">
        <img
          src={imgSrc}
          alt={copy.title}
          width={960}
          height={540}
          decoding="async"
          onError={handleImgError}
        />
      </div>

      <dl className="pd-specs">
        <div className="pd-row">
          <dt className="pd-label">{ui.detailOverview}</dt>
          <dd className="pd-value">{copy.overview}</dd>
        </div>

        <div className="pd-row">
          <dt className="pd-label">{ui.detailProblem}</dt>
          <dd className="pd-value">{copy.problem}</dd>
        </div>

        <div className="pd-row">
          <dt className="pd-label">{ui.detailSolution}</dt>
          <dd className="pd-value">{copy.solution}</dd>
        </div>

        <div className="pd-row">
          <dt className="pd-label">{ui.detailTechnical}</dt>
          <dd className="pd-value">
            <ul className="pd-bullets">
              {copy.technicalDetails.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </dd>
        </div>

        <div className="pd-row">
          <dt className="pd-label">{ui.detailStatus}</dt>
          <dd className="pd-value">{copy.status}</dd>
        </div>

        <div className="pd-row">
          <dt className="pd-label">{ui.detailTechs}</dt>
          <dd className="pd-value">
            <div className="pd-chips">
              {project.techs.map((tech) => (
                <span key={tech.name} className="tech-chip">
                  <TechIcon id={tech.icon} />
                  {tech.name}
                </span>
              ))}
            </div>
          </dd>
        </div>
      </dl>

      <div className="pd-actions">
        <a
          href={project.repo}
          target="_blank"
          rel="noopener noreferrer"
          className="pd-action-link"
        >
          <GitHubIcon />
          <span>{ui.detailViewRepo}</span>
        </a>
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="pd-action-link"
          >
            <span>{ui.detailViewDemo}</span>
          </a>
        )}
      </div>
    </article>
  );
});
