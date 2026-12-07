import React, {useEffect} from "react";
import ReactDOM from "react-dom";
import "./ExperienceModal.scss";
import useTranslation from "../../hooks/useTranslation";

function BulletList({items, tone = "primary"}) {
  if (!items || items.length === 0) {
    return null;
  }

  return (
    <ul className={`experience-modal-list experience-modal-list-${tone}`}>
      {items.map((item, index) => (
        <li key={index}>
          <span className="experience-modal-bullet" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function getCompanyIcon(company) {
  const name = (company || "").toLowerCase();
  if (name.includes("school") || name.includes("health")) {
    return "fas fa-heartbeat";
  }
  if (name.includes("sao") || name.includes("khu")) {
    return "fas fa-laptop-medical";
  }
  if (name.includes("base")) {
    return "fas fa-building";
  }
  if (name.includes("solashi")) {
    return "fab fa-bitcoin";
  }
  if (name.includes("freelancer")) {
    return "fas fa-user-tie";
  }
  return "fas fa-briefcase";
}

export default function ExperienceModal({experience, isDark, onClose}) {
  const {t} = useTranslation();

  useEffect(() => {
    if (!experience) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = event => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [experience, onClose]);

  if (!experience) {
    return null;
  }

  const projects = experience.projects || [];

  return ReactDOM.createPortal(
    <div
      className={`experience-modal-overlay ${
        isDark ? "experience-modal-overlay-dark" : ""
      }`}
      onClick={onClose}
      role="presentation"
    >
      <div
        className={`experience-modal ${isDark ? "experience-modal-dark" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="experience-modal-role"
        onClick={event => event.stopPropagation()}
      >
        <header className="experience-modal-header">
          <div className="experience-modal-company">
            <div
              className="experience-modal-logo-wrap"
              aria-hidden="true"
            >
              <i
                className={`experience-modal-logo-icon ${getCompanyIcon(
                  experience.company
                )}`}
              />
            </div>
            <span className="experience-modal-company-name">
              {experience.company}
            </span>
          </div>
          <button
            type="button"
            className="experience-modal-close-icon"
            aria-label={t("experience.closeModal")}
            onClick={onClose}
          >
            <i className="fas fa-times" aria-hidden="true" />
          </button>
        </header>

        <div className="experience-modal-body">
          <div className="experience-modal-intro">
            <h2 id="experience-modal-role" className="experience-modal-role">
              {experience.role}
            </h2>
            <span className="experience-modal-date-chip">
              <i className="far fa-clock" aria-hidden="true" />
              {experience.date}
            </span>
            {experience.desc ? (
              <p className="experience-modal-summary">{experience.desc}</p>
            ) : null}
          </div>

          {experience.descBullets && experience.descBullets.length > 0 ? (
            <section className="experience-modal-section">
              <h3>{t("experience.keyResponsibilities")}</h3>
              <BulletList items={experience.descBullets} tone="primary" />
            </section>
          ) : null}

          {projects.length > 0 ? (
            <section className="experience-modal-section">
              <h3>{t("experience.projects")}</h3>
              <div className="experience-modal-projects">
                {projects.map((project, index) => (
                  <article key={index} className="experience-modal-project">
                    <div className="experience-modal-project-top">
                      <h4>{project.name}</h4>
                      {project.meta ? (
                        <span className="experience-modal-project-meta">
                          {project.meta}
                        </span>
                      ) : null}
                    </div>
                    <BulletList items={project.bullets} tone="muted" />
                    {project.tech && project.tech.length > 0 ? (
                      <div className="experience-modal-tech">
                        {project.tech.map(tag => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
                    ) : null}
                  </article>
                ))}
              </div>
            </section>
          ) : null}
        </div>

        <footer className="experience-modal-footer">
          <button
            type="button"
            className="experience-modal-close-button"
            onClick={onClose}
          >
            {t("experience.close")}
          </button>
        </footer>
      </div>
    </div>,
    document.body
  );
}
