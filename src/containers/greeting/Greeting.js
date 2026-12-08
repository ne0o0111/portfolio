import React, {useContext} from "react";
import {Fade} from "react-reveal";
import emoji from "react-easy-emoji";
import "./Greeting.scss";
import SocialMedia from "../../components/socialMedia/SocialMedia";
import Button from "../../components/button/Button";
import {greeting} from "../../portfolio";
import StyleContext from "../../contexts/StyleContext";
import useTranslation from "../../hooks/useTranslation";
import profileImage from "../../assets/images/profile.jpg";

function renderRichText(text) {
  const parts = String(text).split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={index} className="greeting-emphasis">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={index}>{part}</React.Fragment>;
  });
}

export default function Greeting() {
  const {isDark} = useContext(StyleContext);
  const {t, L} = useTranslation();
  if (!greeting.displayGreeting) {
    return null;
  }
  const title = L(greeting.title);
  const nameStart = title.indexOf(greeting.username);
  const titleBefore =
    nameStart === -1 ? title : title.slice(0, nameStart);
  const titleAfter =
    nameStart === -1
      ? ""
      : title.slice(nameStart + greeting.username.length);
  return (
    <Fade bottom duration={1000} distance="40px">
      <div className="greet-main" id="greeting">
        <div className="greeting-main">
          <div className="greeting-text-div">
            <div>
              <h1
                className={isDark ? "dark-mode greeting-text" : "greeting-text"}
              >
                {titleBefore}
                {nameStart === -1 ? null : (
                  <span className="greeting-name">{greeting.username}</span>
                )}
                {titleAfter}{" "}
                <span className="wave-emoji">{emoji("👋")}</span>
              </h1>
              <div className="greeting-bio">
                {(Array.isArray(greeting.subTitle)
                  ? greeting.subTitle
                  : [greeting.subTitle]
                ).map((paragraph, index) => (
                  <p
                    key={index}
                    className={
                      isDark
                        ? "dark-mode greeting-text-p"
                        : "greeting-text-p subTitle"
                    }
                  >
                    {renderRichText(L(paragraph))}
                  </p>
                ))}
              </div>
              <div id="resume" className="empty-div"></div>
              <SocialMedia />
              <div className="button-greeting-div">
                <Button text={t("greeting.contactMe")} href="#contact" />
                {greeting.resumeLink && (
                  <a
                    href={require("./resume.pdf")}
                    download="Tran-Hoang-CV.pdf"
                    className="download-link-button"
                  >
                    <Button text={t("greeting.downloadResume")} />
                  </a>
                )}
              </div>
            </div>
          </div>
          <div className="greeting-image-div">
            <div
              className={
                isDark
                  ? "profile-badge profile-badge-dark"
                  : "profile-badge"
              }
              aria-label={`${greeting.username} profile badge`}
              tabIndex={0}
            >
              <span className="profile-badge-hole" aria-hidden="true" />
              <p className="profile-badge-name">{greeting.badgeName}</p>
              <div className="profile-badge-photo">
                <img
                  className="profile-badge-img"
                  alt={greeting.username}
                  src={profileImage}
                />
              </div>
              <p className="profile-badge-handle">{greeting.badgeHandle}</p>
            </div>
          </div>
        </div>
      </div>
    </Fade>
  );
}
