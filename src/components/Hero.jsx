import React from "react";
import profileImg from "../assets/hz.webp";
import resume from "../assets/resume.pdf";
import linkedinIcon from "../assets/linkedin.webp";
import githubIcon from "../assets/github.webp";
import telegramIcon from "../assets/telegram.webp";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { handleAnchorClick } from "../utils/scrollTo";

const socials = [
  { href: "https://t.me/akbarshohi", icon: telegramIcon, label: "Telegram @akbarshohi", rotate: 5 },
  { href: "https://www.linkedin.com/in/akbarshoh-ismatov-4179b52a8/", icon: linkedinIcon, label: "LinkedIn", rotate: -5 },
  { href: "https://github.com/Akbarshoh404", icon: githubIcon, label: "GitHub", rotate: 5 },
];

const Hero = () => {
  const { t } = useTranslation();

  return (
    <section id="profile" aria-label="Introduction">
      <motion.div
        className="section__pic-container"
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <img
          src={profileImg}
          alt="Akbarshoh Ismatov, Full Stack and Mobile Developer"
          className="profile-img"
          width="705"
          height="800"
          fetchpriority="high"
          decoding="async"
        />
      </motion.div>
      <motion.div
        className="section__text"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
      >
        <p className="section__text__p1">{t("hero_hi")}</p>
        <h1 className="title">Akbarshoh Ismatov</h1>
        <p className="section__text__p2">{t("hero_title")}</p>
        <div className="btn-container">
          <motion.a
            href={resume}
            download="Akbarshoh Ismatov Resume.pdf"
            className="btn btn-color-2 clickable"
            whileTap={{ scale: 0.96 }}
          >
            {t("download_cv")}
          </motion.a>
          <motion.a
            href="#contact"
            onClick={handleAnchorClick("#contact")}
            className="btn btn-color-1 clickable"
            whileTap={{ scale: 0.96 }}
          >
            {t("contact_title")}
          </motion.a>
        </div>
        <div id="socials-container">
          {socials.map((s) => (
            <motion.a
              key={s.href}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="clickable"
              whileHover={{ scale: 1.15, rotate: s.rotate }}
              whileTap={{ scale: 0.9 }}
              aria-label={s.label}
            >
              <img
                src={s.icon}
                alt=""
                className="icon social-icon"
                width="40"
                height="40"
              />
            </motion.a>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
