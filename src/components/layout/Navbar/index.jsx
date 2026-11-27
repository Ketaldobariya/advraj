import { useEffect, useRef, useState } from "react";
import { Menu, X, ArrowUpRight, Languages } from "lucide-react";
import { Link } from "react-router-dom";
import { navigateToSection, navItems } from "../../../lib/navigation";
import { serviceDetails } from "../../../data/serviceDetails";
import { localizeService, useLanguage } from "../../../lib/language";
import "./Navbar.scss";
import Advocate from "../../../assets/images/advocate.png"
const Navbar = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#home");
  const [navbarVisible, setNavbarVisible] = useState(true);
  const { language, setLanguage, t } = useLanguage();

  const previousScrollY = useRef(0);
  const pendingNavigation = useRef(null);

  useEffect(() => {
    const scrollThreshold = 8;

    const updateNavbarVisibility = () => {
      const currentScrollY = window.scrollY;
      const scrollDifference = currentScrollY - previousScrollY.current;

      if (currentScrollY <= 0) {
        setNavbarVisible(true);
      } else if (scrollDifference > scrollThreshold) {
        setNavbarVisible(false);
      } else if (scrollDifference < -scrollThreshold) {
        setNavbarVisible(true);
      }

      previousScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", updateNavbarVisibility, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateNavbarVisibility);
    };
  }, []);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter(Boolean);

    const updateActiveSection = () => {
      const viewportAnchor = Math.min(120, window.innerHeight * 0.25);

      if (pendingNavigation.current) {
        const targetSection = document.querySelector(pendingNavigation.current);
        const targetTop = targetSection?.getBoundingClientRect().top;

        setActiveHref(pendingNavigation.current);

        if (typeof targetTop === "number" && targetTop >= -12 && targetTop <= viewportAnchor + 12) {
          pendingNavigation.current = null;
        }

        return;
      }

      const currentSection = sections
        .map((section) => ({
          section,
          top: section.getBoundingClientRect().top,
        }))
        .filter(({ top }) => top <= viewportAnchor)
        .sort((first, second) => second.top - first.top)[0];

      if (currentSection) {
        setActiveHref(`#${currentSection.section.id}`);
      }
    };

    const observer = new IntersectionObserver(
      updateActiveSection,
      {
        rootMargin: "-20% 0px -60%",
        threshold: [0, 0.25, 0.5, 0.75, 1],
      },
    );

    sections.forEach((section) => observer.observe(section));
    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateActiveSection);
    };
  }, []);

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  const handleNavigation = (event, href) => {
    pendingNavigation.current = href;
    navigateToSection(event, href, setActiveHref);
    closeSidebar();
  };

  const toggleLanguage = () => setLanguage(language === "en" ? "gu" : "en");

  const changeLanguageFromSidebar = () => {
    toggleLanguage();
    closeSidebar();
    pendingNavigation.current = "#home";
    setActiveHref("#home");
    document.getElementById("home")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <header className={`navbar ${navbarVisible ? "" : "navbar--hidden"}`}>
        <div className="navbar__container">
          <a
            href="#home"
            className="navbar__logo"
            onClick={(event) => handleNavigation(event, "#home")}
          >
            <div className="logo-design">
              <img src={Advocate} alt={t("logo")} className="navbar__logo-mark" />
            </div>
            <span className="navbar__logo-text">
              <strong>Adv. Raj Dobariya</strong>
              <small>{t("TAX ADVOCATE")}</small>
            </span>
          </a>

          <nav className="navbar__nav">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`navbar__link ${activeHref === item.href ? "active" : ""}`}
                aria-current={activeHref === item.href ? "page" : undefined}
                onClick={(event) => handleNavigation(event, item.href)}
              >
                {t(item.label)}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            className="navbar__cta"
            onClick={(event) => handleNavigation(event, "#contact")}
          >
            Book Consultation
            <ArrowUpRight size={17} />
          </a>

          <div className="navbar__actions">
            <button
              className="navbar__language"
              type="button"
              onClick={toggleLanguage}
              aria-pressed={language === "gu"}
              aria-label={t(language === "en" ? "Switch language to Gujarati" : "Switch language to English")}
              title={t(language === "en" ? "Switch language to Gujarati" : "Switch language to English")}
            >
              <Languages size={17} aria-hidden="true" />
              <span>{language === "en" ? "ગુજરાતી" : "English"}</span>
            </button>

            <button
              className="navbar__menu-btn"
              onClick={() => setSidebarOpen(true)}
              aria-label={t("Open menu")}
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </header>

      <div
        className={`sidebar-overlay ${sidebarOpen ? "sidebar-overlay--active" : ""}`}
        onClick={closeSidebar}
      />

      <aside className={`sidebar ${sidebarOpen ? "sidebar--open" : ""}`}>
        <div className="sidebar__header">
          <div className="sidebar__brand">
            <div className="logo-design">
              <img src={Advocate} alt={t("logo")} className="navbar__logo-mark" />
            </div>
            <div>
              <strong>Adv. Raj Dobariya</strong>
              <small>{t("TAX ADVOCATE")}</small>
            </div>
          </div>

          <button
            className="sidebar__close"
            onClick={closeSidebar}
            aria-label={t("Close menu")}
          >
            <X size={24} />
          </button>
        </div>

        <div className="sidebar__language-row">
          <button
            className="sidebar__language"
            type="button"
            onClick={changeLanguageFromSidebar}
            aria-pressed={language === "gu"}
            aria-label={t(language === "en" ? "Switch language to Gujarati" : "Switch language to English")}
            title={t(language === "en" ? "Switch language to Gujarati" : "Switch language to English")}
          >
            <Languages size={17} aria-hidden="true" />
            <span>{language === "en" ? "ગુજરાતી" : "English"}</span>
          </button>
        </div>

        <div className="sidebar__line" />

        <nav className="sidebar__nav" aria-label={t("Our services")}>
          {serviceDetails.map((service, index) => (
            <Link
              key={service.slug}
              to={`/services/${service.slug}`}
              className="sidebar__link sidebar__link--service"
              onClick={closeSidebar}
            >
              <span className="sidebar__number">{String(index + 1).padStart(2, "0")}</span>
              <span>{localizeService(service, t).title}</span>
              <ArrowUpRight size={18} />
            </Link>
          ))}
        </nav>
      </aside>
    </>
  );
};

export default Navbar;