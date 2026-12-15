import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { useTranslation } from "react-i18next";
import { handleAnchorClick } from "../utils/scrollTo";

const SECTIONS = ["about", "experience", "projects", "achievements", "contact"];
const LANGUAGES = [
  { code: "en", label: "EN", name: "English" },
  { code: "ru", label: "RU", name: "Русский" },
  { code: "uz", label: "UZ", name: "O'zbekcha" },
];

function LanguageSwitcher({ currentLang, onSelectLang, idPrefix }) {
  return (
    <div className="doni-lang-switcher" role="group" aria-label="Language">
      {LANGUAGES.map((n) => {
        const isCurrent = currentLang === n.code;
        return (
          <button
            key={n.code}
            type="button"
            lang={n.code}
            onClick={() => onSelectLang(n.code)}
            aria-label={n.name}
            aria-pressed={isCurrent}
            className="doni-lang-btn clickable"
          >
            {isCurrent && (
              <motion.span
                layoutId={`${idPrefix}-language-pill`}
                className="doni-lang-pill"
                transition={{ type: "spring", damping: 28, stiffness: 380 }}
              />
            )}
            <span className={`doni-lang-label ${isCurrent ? "active" : ""}`}>
              {n.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}

function ThemeToggle({ theme, toggleTheme }) {
  const isDark = theme === "dark";
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      className={`doni-theme-toggle clickable ${isDark ? "is-dark" : ""}`}
    >
      <span className="doni-theme-knob" aria-hidden="true">
        {isDark ? "☾" : "☀"}
      </span>
    </button>
  );
}

const getInitialTheme = () => {
  const saved = localStorage.getItem("theme");
  if (saved === "light" || saved === "dark") return saved;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
};

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [theme, setTheme] = useState(getInitialTheme);
  const headerRef = useRef(null);
  const { scrollY } = useScroll();

  // Theme -> document + persisted + browser UI colour
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-theme", theme);
    root.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "dark" ? "#0a0a0a" : "#ffffff");
  }, [theme]);

  // One scroll source (framer batches it per frame). Hysteresis avoids flicker.
  useMotionValueEvent(scrollY, "change", (y) => {
    setIsScrolled((prev) => (prev ? y > 20 : y > 45));
  });

  // Scroll spy: highlight the section crossing the upper third of the viewport
  useEffect(() => {
    const visible = new Map();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => visible.set(e.target.id, e.isIntersecting));
        const current = SECTIONS.find((id) => visible.get(id));
        setActiveSection(current || "");
      },
      { rootMargin: "-35% 0px -60% 0px" }
    );
    SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Close the mobile menu on Escape, outside tap, or when widening to desktop
  useEffect(() => {
    if (!isMenuOpen) return;
    const onKey = (e) => e.key === "Escape" && setIsMenuOpen(false);
    const onPointer = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) setIsMenuOpen(false);
    };
    const mq = window.matchMedia("(min-width: 901px)");
    const onMq = (e) => e.matches && setIsMenuOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    mq.addEventListener("change", onMq);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
      mq.removeEventListener("change", onMq);
    };
  }, [isMenuOpen]);

  const currentLang =
    LANGUAGES.find((l) => i18n.language?.startsWith(l.code))?.code || "en";

  const navLinks = SECTIONS.map((id) => ({
    id,
    href: `#${id}`,
    label: t(`nav_${id}`),
  }));

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="doni-header" ref={headerRef}>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <nav
        className={`doni-nav ${isScrolled ? "is-scrolled" : ""}`}
        aria-label="Main navigation"
      >
        <a
          href="#profile"
          onClick={handleAnchorClick("#profile", closeMenu)}
          className="doni-logo-text-link clickable"
          aria-label="Akbarshoh Ismatov — back to top"
        >
          Akbarshoh<span className="doni-logo-dot">.dev</span>
        </a>

        <ul className="doni-links-desktop">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <li key={link.id}>
                <a
                  href={link.href}
                  onClick={handleAnchorClick(link.href)}
                  className={`doni-link clickable ${isActive ? "active" : ""}`}
                  aria-current={isActive ? "location" : undefined}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="doni-link-pill"
                      transition={{ type: "spring", damping: 30, stiffness: 380 }}
                    />
                  )}
                  <span className="doni-link-label">{link.label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        <div className="doni-controls">
          <div className="doni-lang-desktop">
            <LanguageSwitcher
              idPrefix="desktop"
              currentLang={currentLang}
              onSelectLang={(code) => i18n.changeLanguage(code)}
            />
          </div>
          <ThemeToggle
            theme={theme}
            toggleTheme={() => setTheme((p) => (p === "dark" ? "light" : "dark"))}
          />
          <button
            type="button"
            className={`doni-burger-btn clickable ${isMenuOpen ? "open" : ""}`}
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
          >
            <span className="doni-burger-bar" />
            <span className="doni-burger-bar" />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="doni-mobile-dropdown"
          >
            <ul>
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    onClick={handleAnchorClick(link.href, closeMenu)}
                    className={`doni-mobile-link clickable ${
                      activeSection === link.id ? "active" : ""
                    }`}
                    aria-current={activeSection === link.id ? "location" : undefined}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="doni-mobile-lang-wrap">
              <LanguageSwitcher
                idPrefix="mobile"
                currentLang={currentLang}
                onSelectLang={(code) => i18n.changeLanguage(code)}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
