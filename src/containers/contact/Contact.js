import React, {useContext} from "react";
import "./Contact.scss";
import {contactInfo, socialMediaLinks} from "../../portfolio";
import {Fade} from "react-reveal";
import StyleContext from "../../contexts/StyleContext";
import useTranslation from "../../hooks/useTranslation";

function NetworkIllustration({isDark}) {
  const nodeFill = isDark ? "#1a1f2c" : "#ffffff";
  const chipFill = isDark ? "#1a1f2c" : "#ffffff";
  const ring = isDark ? "#464555" : "#c9cdd6";
  const muted = isDark ? "#918fa1" : "#868e96";
  const lineStrong = isDark ? "#dee2f3" : "#495057";
  const accent = "#8781ff";
  const accentSoft = "#c4c0ff";

  return (
    <svg
      className="contact-illustration"
      viewBox="0 0 400 400"
      fill="none"
      aria-label="Abstract connectivity network illustration"
      role="img"
    >
      <defs>
        <radialGradient id="nodeGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={accentSoft} stopOpacity="0.45" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle
        cx="200"
        cy="200"
        r="145"
        stroke={ring}
        strokeWidth="1"
        strokeDasharray="4 6"
        strokeOpacity="0.55"
      />
      <circle
        cx="200"
        cy="200"
        r="95"
        stroke={ring}
        strokeWidth="1"
        strokeOpacity="0.65"
      />

      <g stroke={accent} strokeOpacity="0.35" strokeWidth="1.25">
        <line x1="200" y1="200" x2="105" y2="115" />
        <line x1="200" y1="200" x2="300" y2="120" />
        <line x1="200" y1="200" x2="295" y2="275" />
        <line x1="200" y1="200" x2="110" y2="280" />
        <line x1="105" y1="115" x2="300" y2="120" strokeOpacity="0.2" />
        <line x1="300" y1="120" x2="295" y2="275" strokeOpacity="0.2" />
        <line x1="110" y1="280" x2="295" y2="275" strokeOpacity="0.2" />
        <line x1="105" y1="115" x2="110" y2="280" strokeOpacity="0.2" />
      </g>

      <circle
        cx="200"
        cy="200"
        r="44"
        fill="url(#nodeGlow)"
        className="contact-pulse"
      />
      <circle
        cx="200"
        cy="200"
        r="22"
        fill={nodeFill}
        stroke={accentSoft}
        strokeWidth="1.5"
      />
      <circle cx="200" cy="200" r="7" fill={accentSoft} />

      <g>
        <circle
          cx="105"
          cy="115"
          r="10"
          fill={nodeFill}
          stroke={accent}
          strokeWidth="1.5"
        />
        <circle cx="105" cy="115" r="3.5" fill={accentSoft} />

        <circle
          cx="300"
          cy="120"
          r="10"
          fill={nodeFill}
          stroke={accent}
          strokeWidth="1.5"
        />
        <circle cx="300" cy="120" r="3.5" fill={accentSoft} />

        <circle
          cx="295"
          cy="275"
          r="10"
          fill={nodeFill}
          stroke={accent}
          strokeWidth="1.5"
        />
        <circle cx="295" cy="275" r="3.5" fill={accentSoft} />

        <circle
          cx="110"
          cy="280"
          r="10"
          fill={nodeFill}
          stroke={accent}
          strokeWidth="1.5"
        />
        <circle cx="110" cy="280" r="3.5" fill={accentSoft} />
      </g>

      <g className="contact-float">
        <rect
          x="235"
          y="64"
          width="88"
          height="32"
          rx="8"
          fill={chipFill}
          stroke={ring}
          strokeWidth="1"
        />
        <line
          x1="250"
          y1="76"
          x2="296"
          y2="76"
          stroke={accentSoft}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="250"
          y1="84"
          x2="278"
          y2="84"
          stroke={muted}
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>

      <g className="contact-float contact-float-delay">
        <rect
          x="68"
          y="295"
          width="96"
          height="32"
          rx="8"
          fill={chipFill}
          stroke={ring}
          strokeWidth="1"
        />
        <circle cx="84" cy="311" r="4" fill={accent} />
        <line
          x1="96"
          y1="307"
          x2="146"
          y2="307"
          stroke={lineStrong}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="96"
          y1="315"
          x2="132"
          y2="315"
          stroke={muted}
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

export default function Contact() {
  const {isDark} = useContext(StyleContext);
  const {t, L} = useTranslation();
  const github = socialMediaLinks.github;
  const facebook = socialMediaLinks.facebook;

  return (
    <Fade bottom duration={1000} distance="20px">
      <div
        className={`main contact-margin-top ${isDark ? "contact-dark" : "contact-light"}`}
        id="contact"
      >
        <div className="contact-grid">
          <div className="contact-left">
            <h1 className="heading contact-title">{L(contactInfo.title)}</h1>

            <p className="contact-subtitle">{L(contactInfo.subtitle)}</p>

            <div className="contact-detail-cards">
              {contactInfo.number && (
                <a
                  className="contact-card-link"
                  href={"tel:" + contactInfo.number}
                >
                  <span className="contact-card-icon">
                    <i className="fas fa-phone" />
                  </span>
                  <span className="contact-card-text">
                    {contactInfo.number}
                  </span>
                </a>
              )}
              {contactInfo.email_address && (
                <a
                  className="contact-card-link"
                  href={"mailto:" + contactInfo.email_address}
                >
                  <span className="contact-card-icon">
                    <i className="fas fa-envelope" />
                  </span>
                  <span className="contact-card-text">
                    {contactInfo.email_address}
                  </span>
                </a>
              )}
            </div>

            <div className="contact-social-row" aria-label="Social Links">
              {contactInfo.email_address && (
                <a
                  className="contact-social-btn contact-social-gmail"
                  href={"mailto:" + contactInfo.email_address}
                  aria-label={t("contact.emailViaGmail")}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
                  </svg>
                </a>
              )}
              {github && (
                <a
                  className="contact-social-btn"
                  href={github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t("contact.github")}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                    />
                  </svg>
                </a>
              )}
              {facebook && (
                <a
                  className="contact-social-btn"
                  href={facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t("contact.facebook")}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M22 12.07C22 6.48 17.52 2 11.93 2S1.86 6.48 1.86 12.07c0 5.02 3.66 9.18 8.44 9.93v-7.03H7.9v-2.9h2.4V9.41c0-2.37 1.4-3.69 3.56-3.69 1.03 0 2.12.19 2.12.19v2.34h-1.2c-1.18 0-1.55.74-1.55 1.5v1.8h2.64l-.42 2.9h-2.22V22c4.78-.75 8.44-4.91 8.44-9.93z" />
                  </svg>
                </a>
              )}
            </div>
          </div>

          <div className="contact-right">
            <div className="contact-illustration-wrap">
              <div className="contact-illustration-glow" />
              <NetworkIllustration isDark={isDark} />
            </div>
          </div>
        </div>
      </div>
    </Fade>
  );
}
