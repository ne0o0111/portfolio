import React, {useContext, useState} from "react";
import "./WorkExperience.scss";
import ExperienceCard from "../../components/experienceCard/ExperienceCard";
import ExperienceModal from "../../components/experienceModal/ExperienceModal";
import {workExperiences} from "../../portfolio";
import {Fade} from "react-reveal";
import StyleContext from "../../contexts/StyleContext";
import useTranslation from "../../hooks/useTranslation";

function getStartYear(date) {
  const m = String(date || "").match(/(19|20)\d{2}/);
  return m ? m[0] : "";
}

function getCardVariant() {
  return "compact";
}

export default function WorkExperience() {
  const {isDark} = useContext(StyleContext);
  const {t, L, localize} = useTranslation();
  const [selectedExperience, setSelectedExperience] = useState(null);

  if (!workExperiences.display) return null;

  const items = workExperiences.experience.map((card, i) => {
    const year = getStartYear(L(card.date));
    const prevYear =
      i > 0
        ? getStartYear(L(workExperiences.experience[i - 1].date))
        : null;
    return {
      card,
      variant: getCardVariant(),
      year: year && year !== prevYear ? year : ""
    };
  });

  return (
    <div id="experience">
      <Fade bottom duration={1000} distance="20px">
        <div
          className={`experience-container ${
            isDark ? "experience-container-dark" : ""
          }`}
          id="workExperience"
        >
          <h1 className="experience-heading">{t("experience.title")}</h1>

          <div className="experience-timeline">
            <div className="experience-timeline-line" aria-hidden="true" />

            <div className="experience-timeline-list">
              {items.map(({card, variant, year}, i) => (
                <ExperienceCard
                  key={`${card.company}-${i}`}
                  isDark={isDark}
                  variant={variant}
                  year={year}
                  onClick={() => setSelectedExperience(card)}
                  cardInfo={{
                    company: card.company,
                    desc: L(card.desc),
                    date: L(card.date),
                    role: L(card.role),
                    descBullets: (card.descBullets || []).map(item => L(item))
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </Fade>

      <ExperienceModal
        experience={
          selectedExperience ? localize(selectedExperience) : null
        }
        isDark={isDark}
        onClose={() => setSelectedExperience(null)}
      />
    </div>
  );
}
