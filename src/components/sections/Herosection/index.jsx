import { useEffect, useState } from "react";
import { ArrowRight, MessageCircle } from "lucide-react";
import { getContactInformation } from "../../../services/supabase/contactInfo";
import { useLanguage } from "../../../lib/language";
import "./herosection.scss";
import HeroImage from "../../../assets/images/hero.png";

const Hero = () => {
  const { t } = useLanguage();
  const [whatsAppPhone, setWhatsAppPhone] = useState("");

  useEffect(() => {
    let mounted = true;

    getContactInformation().then(({ data, error }) => {
      if (error) {
        console.error("Failed to load contact information:", error);
        return;
      }

      if (mounted) setWhatsAppPhone(data?.phone || data?.phone_2 || "");
    });

    return () => {
      mounted = false;
    };
  }, []);

  const phoneDigits = whatsAppPhone.replace(/\D/g, "");
  const whatsAppNumber = phoneDigits
    ? phoneDigits.startsWith("91")
      ? phoneDigits
      : `91${phoneDigits}`
    : "";

  return (
    <section className="hero" id="home">
      <div className="hero__container">

        {/* Left Content */}
        <div className="hero__content">

          <div className="hero__eyebrow">
            <span className="hero__eyebrow-line"></span>
            <span>{t("TAX CLARITY. PROFESSIONAL GUIDANCE.")}</span>
          </div>

          <h1 className="heroName">
            Adv. Raj Dobariya
            <span>{t("Tax Advocate")}</span>
          </h1>

          <p className="hero__services">
            <span>{t("Income Tax")}</span>
            <span>GST</span>
            <span>TDS</span>
            <span>{t("Compliance")}</span>
          </p>

          <p className="hero__description">
            {t("Practical tax and compliance solutions for individuals and businesses.")}
          </p>

          <div className="hero__actions">
            <a
              href={whatsAppNumber ? `https://wa.me/${whatsAppNumber}` : "#contact"}
              className="hero__primary-btn"
              target={whatsAppNumber ? "_blank" : undefined}
              rel={whatsAppNumber ? "noopener noreferrer" : undefined}
            >
              <MessageCircle size={17} />
              <span>{t(whatsAppNumber ? "WhatsApp Me" : "Contact Me")}</span>
            </a>

            <a href="#contact" className="hero__secondary-btn">
              {t("Book Consultation")}
              <ArrowRight size={17} />
            </a>
          </div>

        </div>

        {/* Right Visual */}
        <div className="hero__visual">

          <div className="hero__image-wrapper">
            <img
              src={HeroImage}
              alt={t("Professional Tax and Compliance Consultant")}
              className="hero__image"
            />

            <div className="hero__image-frame"></div>

            <div className="hero__badge">
              <span>{t("TAX &")}</span>
              <strong>{t("Compliance").toUpperCase()}</strong>
            </div>
          </div>

          <div className="hero__gold-detail hero__gold-detail--one"></div>
          <div className="hero__gold-detail hero__gold-detail--two"></div>

        </div>

      </div>

      {/* Bottom Scroll Indicator */}
      <div className="hero__scroll">
        <span>{t("SCROLL TO EXPLORE")}</span>
        <div className="hero__scroll-line"></div>
      </div>
    </section>
  );
};

export default Hero;