import React from "react";
import { useTranslation } from "react-i18next";
import { handleAnchorClick } from "../utils/scrollTo";

const SECTIONS = ["about", "experience", "projects", "achievements", "contact"];

const Footer = () => {
  const { t } = useTranslation();
  return (
    <footer>
      <nav aria-label="Footer navigation">
        <div className="nav-links-container">
          <ul className="nav-links">
            {SECTIONS.map((id) => (
              <li key={id}>
                <a href={`#${id}`} onClick={handleAnchorClick(`#${id}`)}>
                  {t(`nav_${id}`)}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
      <p>{t("footer_copyright", { year: new Date().getFullYear() })}</p>
    </footer>
  );
};

export default Footer;
