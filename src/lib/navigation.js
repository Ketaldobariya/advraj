export const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#practice-areas" },
  { label: "Why Choose Us", href: "#experience" },
  { label: "Our Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export const navigateToSection = (event, href, onNavigate) => {
  event.preventDefault();

  const section = document.querySelector(href);

  if (!section) {
    window.location.assign(`/${href}`);
    return;
  }

  window.history.replaceState(null, "", href);
  section.scrollIntoView({ behavior: "smooth", block: "start" });
  onNavigate?.(href);
};