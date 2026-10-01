import {
  ArrowUpRight,
  Phone,
  Mail,
  MapPin,
  ShieldUser,
  AtSign,
} from "lucide-react";
import Advocate from "../../../assets/images/advocate.png"
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { navigateToSection, navItems } from "../../../lib/navigation";
import { getContactInformation } from "../../../services/supabase/contactInfo";
import { serviceDetails } from "../../../data/serviceDetails";

import "./Footer.scss";

const Footer = () => {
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
                <img src={Advocate} alt="logo" className="navbar__logo-mark" />
              </div>

              <span className="footer-logo__text">
                <strong>Adv Raj Dobariya</strong>
                <small>Tax & Compliance Consultant</small>
              </span>
            </a>

            <p>
              Professional assistance for Income Tax, GST, business
              documentation, registrations, and compliance requirements.
            </p>

            <a
              href="#contact"
              className="footer-cta"
              onClick={(event) => handleNavigation(event, "#contact")}
            >
              Book a Consultation
              <ArrowUpRight size={16} />
            </a>

          </div>

          {/* Quick Links */}
          <div className="footer-column">

            <h3>Quick Links</h3>

            <nav>
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(event) => handleNavigation(event, item.href)}
                >
                  {item.label}
                </a>
              ))}
            </nav>

          </div>

          {/* Services */}
          <div className="footer-column">

            <h3>Services</h3>

            <nav>
              {serviceDetails.map((service) => (
                <Link key={service.slug} to={`/services/${service.slug}`}>
                  {service.title}
                </Link>
              ))}
            </nav>

          </div>

          {/* Contact */}
          <div className="footer-column footer-contact">

            <h3>Contact</h3>

            <div className="footer-contact__item">
              <Phone size={17} strokeWidth={1.5} />
              <span className="footer-contact__label">Company:</span>
              {contact.phone ?

                <a href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`}>
                  {formatPhoneNumber(contact.phone)}
                </a> :
                <span>Contact information unavailable</span>}
            </div>

            {contact.phone_2 &&
              <div className="footer-contact__item">
                <ShieldUser size={17} strokeWidth={1.5} />
                <span className="footer-contact__label">Personal:</span>
                <a href={`tel:${contact.phone_2.replace(/[^\d+]/g, "")}`}>
                  {formatPhoneNumber(contact.phone_2)}
                </a>
              </div>}

            <div className="footer-contact__item">
              <Mail size={17} strokeWidth={1.5} />

              {contact.email ? <a href={`mailto:${contact.email}`}>{contact.email}</a> : <span>Contact information unavailable</span>}
            </div>

            <div className="footer-contact__item">
              <MapPin size={17} strokeWidth={1.5} />

              {contact.address ? <a href={contact.map_url || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.address)}`} target="_blank" rel="noreferrer">{contact.address}</a> : <span>Contact information unavailable</span>}
            </div>
            <div className="footer-contact__item">
              <AtSign size={17} strokeWidth={1.5}  />
              <a href="https://www.instagram.com/taxationwithub/" target="_blank" rel="noreferrer">
                Follow On Instagram
              </a>
            </div>

          </div>

        </div>

        {/* Bottom */}
        <div className="footer-bottom">

          <p>
            © {currentYear} Raj Dobariya. All Rights Reserved.
          </p>

        </div>

      </div>

    </footer>
  );
};

export default Footer;