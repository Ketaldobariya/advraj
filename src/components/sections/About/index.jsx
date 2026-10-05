import { useEffect, useState } from "react";
import { Mail, MapPin, Phone, Scale } from "lucide-react";
import AboutImage from "../../../assets/images/about2.png";
import { useLanguage } from "../../../lib/language";
import { getContactInformation } from "../../../services/supabase/contactInfo";
import "./About.scss";

const About = () => {
  const { t } = useLanguage();
  const [contact, setContact] = useState({ phone: "", email: "", address: "", map_url: "" });

  useEffect(() => {
    let mounted = true;

    getContactInformation().then(({ data, error }) => {
      if (error) {
        console.error("Failed to load About contact information:", error);
        return;
      }

      if (mounted && data) setContact(data);
    });

    return () => {
      mounted = false;
    };
  }, []);

  const phoneDigits = contact.phone.replace(/\D/g, "");
  const companyPhone = phoneDigits.length === 10
    ? `+91 ${phoneDigits.slice(0, 5)} ${phoneDigits.slice(5)}`
    : contact.phone;
  const addressHref = contact.map_url
    || (contact.address ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.address)}` : "");
  const details = [
    { icon: Scale, label: t("Tax Advocate"), value: t("Income Tax, GST & Compliance") },
    ...(contact.address ? [{ icon: MapPin, label: t("Location"), value: contact.address, href: addressHref }] : []),
    ...(contact.phone ? [{ icon: Phone, label: t("Company:"), value: companyPhone, href: `tel:${contact.phone.replace(/[^\d+]/g, "")}` }] : []),
    ...(contact.email ? [{ icon: Mail, label: t("Email"), value: contact.email, href: `mailto:${contact.email}` }] : []),
  ];

  return (
    <section className="about-section" id="about">
      <div className="about-container">
        <div className="about-image-wrapper">
          <div className="about-image">
            <img
              src={AboutImage}
              alt={t("Professional Tax and Compliance Consultant")}
            />
          </div>
        </div>

        <div className="about-content">
          <span className="section-label">{t("ABOUT ME")}</span>
          <h2>Adv. Raj Dobariya</h2>
          <p className="about-intro">
            {t("Adv. Raj H. Dobariya provides professional assistance in Income Tax, GST, tax planning and regulatory compliance, helping individuals and businesses understand and manage their tax responsibilities with clarity.")}
          </p>

          <div className="about-details">
            {details.map(({ icon: Icon, label, value, href }) => (
              <div className="about-detail" key={label}>
                <Icon size={18} strokeWidth={2.2} aria-hidden="true" />
                <span className="about-detail__label">{label}</span>
                {href ? (
                  <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noreferrer" : undefined}>
                    {value}
                  </a>
                ) : (
                  <span className="about-detail__value">{value}</span>
                )}
              </div>
            ))}
          </div>

          <a href="#contact" className="about-button">
            {t("Know More")}
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default About;
