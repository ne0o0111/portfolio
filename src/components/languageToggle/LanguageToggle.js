import React, {useContext} from "react";
import "./LanguageToggle.scss";
import LanguageContext from "../../i18n/LanguageContext";
import StyleContext from "../../contexts/StyleContext";
import {getTranslation} from "../../i18n/translations";

export default function LanguageToggle() {
  const {lang, setLang} = useContext(LanguageContext);
  const {isDark} = useContext(StyleContext);

  return (
    <div
      className={`lang-toggle ${isDark ? "lang-toggle-dark" : ""}`}
      role="group"
      aria-label={getTranslation(lang, "lang.switchTo")}
    >
      <button
        type="button"
        className={`lang-toggle-btn ${lang === "en" ? "is-active" : ""}`}
        onClick={() => setLang("en")}
        aria-pressed={lang === "en"}
      >
        EN
      </button>
      <button
        type="button"
        className={`lang-toggle-btn ${lang === "vi" ? "is-active" : ""}`}
        onClick={() => setLang("vi")}
        aria-pressed={lang === "vi"}
      >
        VI
      </button>
    </div>
  );
}
