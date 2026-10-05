import {
  ArrowUpRight,
  Phone,
  Mail,
  MapPin,
  AtSign,
} from "lucide-react";
import Advocate from "../../../assets/images/advocate.png"
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { navigateToSection, navItems } from "../../../lib/navigation";
import { getContactInformation } from "../../../services/supabase/contactInfo";
import { serviceDetails } from "../../../data/serviceDetails";
import { localizeService, useLanguage } from "../../../lib/language";

import "./Footer.scss";

const Footer = () => {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();
  const [contact, setContact] = useState({ phone: "", phone_2: "", email: "", address: "" });

  useEffect(() => {
    let mounted = true;
    getContactInformation().then(({ data }) => mounted && data && setContact(data));
    return () => { mounted = false; };
  }, []);

  const formatPhoneNumber = (phone) => {
    if (!phone) return "";

    const digits = phone.replace(/\D/g, "");

    if (digits.length === 10) {
      return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
    }

    return phone;
  };

  const handleNavigation = (event, href) => {
    navigateToSection(event, href);
  };

  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Top */}
        <div className="footer-top">

          {/* Brand */}
          <div className="footer-brand">

            <a
              href="#home"
              className="footer-logo"
              onClick={(event) => handleNavigation(event, "#home")}
            >
              <div className="logo-design">
                <img src={Advocate} alt={t("logo")} className="navbar__logo-mark" />
              </div>

              <span className="footer-logo__text">
                <strong>Adv Raj Dobariya</strong>
                <small>{t("TAX ADVOCATE")}</small>
              </span>
            </a>

            <p>
              {t("Adv. Raj Dobariya provides professional assistance in Income Tax, GST, tax planning and regulatory compliance, helping individuals and businesses understand and manage their tax responsibilities with clarity.")}
            </p>

            <a
              href="#contact"
              className="footer-cta"
              onClick={(event) => handleNavigation(event, "#contact")}
            >
              {t("Book a Consultation")}
              <ArrowUpRight size={16} />
            </a>

          </div>

          {/* Quick Links */}
          <div className="footer-column">

            <h3>{t("Quick Links")}</h3>

            <nav>
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(event) => handleNavigation(event, item.href)}
                >
                  {t(item.label)}
                </a>
              ))}
            </nav>

          </div>

          {/* Services */}
          <div className="footer-column">

            <h3>{t("Services")}</h3>

            <nav>
              {serviceDetails.map((service) => (
                <Link key={service.slug} to={`/services/${service.slug}`}>
                  {localizeService(service, t).title}
                </Link>
              ))}
            </nav>

          </div>

          {/* Contact */}
          <div className="footer-column footer-contact">

            <h3>{t("Contact")}</h3>

            <div className="footer-contact__item">
              <Phone size={17} strokeWidth={1.5} />
              <span className="footer-contact__label">{t("Company:")}</span>
              {contact.phone ? (
                <a href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`}>
                  {formatPhoneNumber(contact.phone)}
                </a>
              ) : (
                <span>{t("Contact information unavailable")}</span>
              )}
            </div>

            {contact.phone_2 && (
              <div className="footer-contact__item">
                <Phone size={17} strokeWidth={1.5} />
                <span className="footer-contact__label">{t("Personal:")}</span>
                <a href={`tel:${contact.phone_2.replace(/[^\d+]/g, "")}`}>
                  {formatPhoneNumber(contact.phone_2)}
                </a>
              </div>
            )}

            <div className="footer-contact__item">
              <Mail size={17} strokeWidth={1.5} />

              {contact.email ? <a href={`mailto:${contact.email}`}>{contact.email}</a> : <span>{t("Contact information unavailable")}</span>}
            </div>

            <div className="footer-contact__item">
              <MapPin size={17} strokeWidth={1.5} />

              {contact.address ? <a href={contact.map_url || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.address)}`} target="_blank" rel="noreferrer">{contact.address}</a> : <span>{t("Contact information unavailable")}</span>}
            </div>
            <div className="footer-contact__item">
              <AtSign size={17} strokeWidth={1.5}  />
              <a href="https://www.instagram.com/taxationwithub/" target="_blank" rel="noreferrer">
                {t("Follow On Instagram")}
              </a>
            </div>

          </div>

        </div>

        {/* Bottom */}
        <div className="footer-bottom">

          <p>
            © {currentYear} Adv Raj Dobariya. {t("All Rights Reserved.")}
          </p>

        </div>

      </div>

    </footer>
  );
};

export default Footer;