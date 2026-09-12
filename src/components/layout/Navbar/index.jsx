import { useEffect, useRef, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { navigateToSection, navItems } from "../../../lib/navigation";
import "./Navbar.scss";

const Navbar = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#home");
  const [navbarVisible, setNavbarVisible] = useState(true);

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

  return (
    <>
      <header className={`navbar ${navbarVisible ? "" : "navbar--hidden"}`}>
        <div className="navbar__container">

          {/* Logo */}
          <a
            href="#home"
            className="navbar__logo"
            onClick={(event) => handleNavigation(event, "#home")}
          >
            <span className="navbar__logo-mark">RD</span>

            <span className="navbar__logo-text">
              <strong>Adv. Raj Dobariya</strong>
              <small>ADVOCATE & LEGAL CONSULTANT</small>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="navbar__nav">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`navbar__link ${activeHref === item.href ? "active" : ""}`}
                aria-current={activeHref === item.href ? "page" : undefined}
                onClick={(event) => handleNavigation(event, item.href)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop Button */}
          <a
            href="#contact"
            className="navbar__cta"
            onClick={(event) => handleNavigation(event, "#contact")}
          >
            Book Consultation
            <ArrowUpRight size={17} />
          </a>

          {/* Menu */}
          <button
            className="navbar__menu-btn"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>
        </div>
      </header>

      {/* Overlay */}
      <div
        className={`sidebar-overlay ${
          sidebarOpen ? "sidebar-overlay--active" : ""
        }`}
        onClick={closeSidebar}
      />

      {/* Sliding Sidebar */}
      <aside
        className={`sidebar ${
          sidebarOpen ? "sidebar--open" : ""
        }`}
      >
        <div className="sidebar__header">
          <div className="sidebar__brand">
            <span className="sidebar__logo">AD</span>

            <div>
              <strong>Adv. Raj Dobariya</strong>
              <small>LEGAL CONSULTANT</small>
            </div>
          </div>

          <button
            className="sidebar__close"
            onClick={closeSidebar}
            aria-label="Close menu"
          >
            <X size={24} />
          </button>
        </div>

        <div className="sidebar__line" />

        <nav className="sidebar__nav">
          {navItems.map((item, index) => (
            <a
              key={item.label}
              href={item.href}
              className={`sidebar__link ${activeHref === item.href ? "active" : ""}`}
              aria-current={activeHref === item.href ? "page" : undefined}
              onClick={(event) => handleNavigation(event, item.href)}
            >
              <span className="sidebar__number">
                0{index + 1}
              </span>

              <span>{item.label}</span>

              <ArrowUpRight size={18} />
            </a>
          ))}
        </nav>

        <div className="sidebar__bottom">
          <p>Need legal assistance?</p>

          <a
            href="#contact"
            className="sidebar__consultation"
            onClick={(event) => handleNavigation(event, "#contact")}
          >
            Book a Consultation
            <ArrowUpRight size={18} />
          </a>
        </div>
      </aside>
    </>
  );
};

export default Navbar;