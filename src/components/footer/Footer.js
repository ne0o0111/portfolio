import React, {useContext} from "react";
import "./Footer.scss";
import {Fade} from "react-reveal";
import StyleContext from "../../contexts/StyleContext";
import useTranslation from "../../hooks/useTranslation";

export default function Footer() {
  const {isDark} = useContext(StyleContext);
  const {t} = useTranslation();
  const year = new Date().getFullYear();
  return (
    <Fade bottom duration={1000} distance="5px">
      <div className="footer-div">
        <p className={isDark ? "dark-mode footer-text" : "footer-text"}>
          © {year} Trần Hoàng. {t("footer.rights")}
        </p>
      </div>
    </Fade>
  );
}
