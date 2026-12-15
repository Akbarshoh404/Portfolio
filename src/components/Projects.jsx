import React, { useState } from "react";
import { webProjects, mobileProjects } from "../data/projects";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";

const fadeIn = (direction, type, delay, duration) => ({
  hidden: {
    x: direction === "left" ? 30 : direction === "right" ? -30 : 0,
    y: direction === "up" ? 30 : direction === "down" ? -30 : 0,
    opacity: 0,
  },
  show: {
    x: 0,
    y: 0,
    opacity: 1,
    transition: { type, delay, duration, ease: "easeOut" },
  },
});

const Projects = () => {
  const [activeTab, setActiveTab] = useState("web");
  const { t, i18n } = useTranslation();

  // Pick the right description based on current language
  const getDescription = (project) => {
    const lang = i18n.language?.slice(0, 2);
    if (lang === "ru") return project.description_ru;
    if (lang === "uz") return project.description_uz;
    return project.description_en;
  };

  const projects = activeTab === "web" ? webProjects : mobileProjects;
  const isMobileTab = activeTab === "mobile";

  return (
    <section id="projects">
      <motion.div variants={fadeIn("up", "tween", 0, 0.6)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }}>
        <p className="section__text__p1">{t("browse_recent")}</p>
        <h2 className="title">{t("projects_title")}</h2>
      </motion.div>
      
      <div className="project-tabs" role="tablist" aria-label={t("projects_title")}>
        <button 
          className={`tab-btn clickable ${activeTab === "web" ? "active" : ""}`} 
          onClick={() => setActiveTab("web")}
          type="button"
          role="tab"
          aria-selected={activeTab === "web"}
          style={{ position: "relative" }}
        >
          {activeTab === "web" && (
            <motion.div 
              layoutId="activeTabIndicator" 
              className="tab-active-bg" 
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
            />
          )}
          <span style={{ position: "relative", zIndex: 1 }}>{t("web_dev")}</span>
        </button>
        <button 
          className={`tab-btn clickable ${activeTab === "mobile" ? "active" : ""}`} 
          onClick={() => setActiveTab("mobile")}
          type="button"
          role="tab"
          aria-selected={activeTab === "mobile"}
          style={{ position: "relative" }}
        >
          {activeTab === "mobile" && (
            <motion.div 
              layoutId="activeTabIndicator" 
              className="tab-active-bg" 
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
            />
          )}
          <span style={{ position: "relative", zIndex: 1 }}>{t("mobile_apps")}</span>
        </button>
      </div>

      <div className="experience-details-container animated-grid" style={{ flexDirection: "column", alignItems: "center" }}>
        <AnimatePresence mode="wait">
          <motion.div 
            key={activeTab}
            className="about-containers mobile-layout-fix"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
          >
            {projects.map((project, index) => (
              <motion.div 
                className="details-container color-container project-card card-hover" 
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: Math.min(index, 6) * 0.05, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className={`project-picture ${isMobileTab ? "project-picture-logo" : ""}`}>
                  {project.img ? (
                    <img
                      src={project.img}
                      alt={isMobileTab ? `${project.title} app icon` : `${project.title} website screenshot`}
                      className={`project-img ${isMobileTab ? "project-logo-img" : ""}`}
                      loading="lazy"
                      decoding="async"
                      width={isMobileTab ? 180 : 334}
                      height={isMobileTab ? 180 : 250}
                    />
                  ) : (
                    <div className="project-img project-img-placeholder" role="img" aria-label={`${project.title} preview`}>
                      <span>{project.title}</span>
                    </div>
                  )}
                </div>
                <h3 className="experience-sub-title project-title">{project.title}</h3>
                {getDescription(project) && <p className="project-desc">{getDescription(project)}</p>}
                <div className="btn-container">
                  {project.github ? (
                    <motion.a 
                      href={project.github} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="btn btn-color-2 project-btn clickable"
                      whileTap={{ scale: 0.96 }}
                    >
                      {t("github")}
                    </motion.a>
                  ) : isMobileTab ? (
                    <button type="button" className="btn btn-color-2 project-btn btn-disabled" disabled>
                      {t("github")}
                    </button>
                  ) : null}
                  {isMobileTab ? (
                    project.playMarket ? (
                      <motion.a 
                        href={project.playMarket} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="btn btn-color-2 project-btn clickable"
                        whileTap={{ scale: 0.96 }}
                      >
                        {t("play_market")}
                      </motion.a>
                    ) : (
                      <button type="button" className="btn btn-color-2 project-btn btn-disabled" disabled>
                        {t("in_process")}
                      </button>
                    )
                  ) : (
                    project.demo && (
                      <motion.a 
                        href={project.demo} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="btn btn-color-2 project-btn clickable"
                        whileTap={{ scale: 0.96 }}
                      >
                        {t("live_demo")}
                      </motion.a>
                    )
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Projects;
