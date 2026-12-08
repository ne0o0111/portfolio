import React, {useContext} from "react";
import {Fade} from "react-reveal";
import "./PersonalProjects.scss";
import {personalProjects} from "../../portfolio";
import StyleContext from "../../contexts/StyleContext";
import useTranslation from "../../hooks/useTranslation";

function ErgonicLogo() {
  return (
    <span className="pp-logo-mark" aria-hidden="true">
      <span />
      <span />
      <span />
    </span>
  );
}

function KanbanPreview({workspace}) {
  const columns = [
    {title: "Backlog", count: 3, cards: 3},
    {title: "In Progress", count: 2, cards: 2},
    {title: "Done", count: 4, cards: 4}
  ];

  return (
    <div className="pp-preview" aria-hidden="true">
      <div className="pp-preview-chrome">
        <span className="pp-preview-dot" />
        <span className="pp-preview-dot" />
        <span className="pp-preview-dot" />
        <span className="pp-preview-path">{workspace}</span>
      </div>
      <div className="pp-preview-board">
        {columns.map(col => (
          <div key={col.title} className="pp-preview-col">
            <div className="pp-preview-col-head">
              <span>{col.title}</span>
              <span className="pp-preview-count">{col.count}</span>
            </div>
            {Array.from({length: col.cards}).map((_, i) => (
              <div key={i} className="pp-preview-card" />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function PersonalProjects() {
  const {isDark} = useContext(StyleContext);
  const {L} = useTranslation();

  if (!personalProjects.display) {
    return null;
  }

  return (
    <Fade bottom duration={1000} distance="20px">
      <section
        className={
          isDark
            ? "main personal-projects personal-projects-dark"
            : "main personal-projects"
        }
        id="personal-projects"
      >
        <div className="pp-header">
          <p className="pp-eyebrow">{L(personalProjects.eyebrow)}</p>
          <h1 className="skills-heading pp-title">
            {L(personalProjects.title)}
          </h1>
          <p
            className={
              isDark ? "dark-mode project-subtitle" : "subTitle project-subtitle"
            }
          >
            {L(personalProjects.subtitle)}
          </p>
        </div>

        <div className="pp-list">
          {personalProjects.projects.map(project => (
            <article
              key={project.name}
              className={
                isDark ? "pp-featured pp-featured-dark" : "pp-featured"
              }
            >
              <div className="pp-featured-copy">
                <div className="pp-brand-row">
                  <ErgonicLogo />
                  <h2 className="pp-brand-name">{project.name}</h2>
                </div>
                <p className="pp-tagline">{L(project.tagline)}</p>
                <p className="pp-desc">{L(project.description)}</p>
                <div className="pp-chips">
                  {project.chips.map((chip, i) => (
                    <span key={i} className="pp-chip">
                      {L(chip)}
                    </span>
                  ))}
                </div>
                <div className="pp-actions">
                  <a
                    className="pp-cta"
                    href={project.ctaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {L(project.ctaLabel)}
                    <i className="fas fa-external-link-alt" />
                  </a>
                  <span className="pp-badge">{L(project.badge)}</span>
                </div>
              </div>
              <KanbanPreview workspace={project.previewWorkspace} />
            </article>
          ))}
        </div>

        <p className="pp-coming-soon">{L(personalProjects.comingSoon)}</p>
      </section>
    </Fade>
  );
}
