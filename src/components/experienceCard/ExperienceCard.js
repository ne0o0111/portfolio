import React from "react";
import "./ExperienceCard.scss";
import useTranslation from "../../hooks/useTranslation";

export default function ExperienceCard({
  cardInfo,
  isDark,
  onClick,
  variant = "compact",
  year = ""
}) {
  const {t} = useTranslation();
  const bullets = (cardInfo.descBullets || []).slice(0, 2);
  const darkClass = isDark ? "experience-card-dark" : "";

  return (
    <div className={`experience-row ${isDark ? "experience-row-dark" : ""}`}>
      <div className="experience-year-col">
        {year ? (
          <span className="experience-year-label">{year}</span>
        ) : (
          <span className="experience-year-spacer" aria-hidden="true" />
        )}
        <span
          className={`experience-year-dot experience-year-dot-${variant}`}
          aria-hidden="true"
        />
      </div>

      <article
        className={`experience-card experience-card-${variant} ${darkClass} experience-card-clickable`}
        onClick={onClick}
        onKeyDown={e => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onClick && onClick();
          }
        }}
        role={onClick ? "button" : undefined}
        tabIndex={onClick ? 0 : undefined}
        aria-label={
          onClick
            ? `View details for ${cardInfo.role} at ${cardInfo.company}`
            : undefined
        }
      >
        <div className="experience-compact-body">
          <div className="experience-compact-header">
            <div className="experience-compact-title">
              <h2 className="experience-text-role">{cardInfo.role}</h2>
              <span className="experience-title-dot" aria-hidden="true">
                •
              </span>
              <span className="experience-text-company">
                {cardInfo.company}
              </span>
            </div>
            <span className="experience-date-chip">{cardInfo.date}</span>
          </div>

          <p className="experience-text-desc">{cardInfo.desc}</p>

          <div className="experience-compact-footer">
            <ul className="experience-bullet-list">
              {bullets.map((item, i) => (
                <li key={i}>
                  <span className="experience-bullet-arrow" aria-hidden="true">
                    →
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            {onClick && (
              <p className="experience-card-hint experience-card-hint-right">
                {t("experience.viewDetailsHint")}
              </p>
            )}
          </div>
        </div>
      </article>
    </div>
  );
}
