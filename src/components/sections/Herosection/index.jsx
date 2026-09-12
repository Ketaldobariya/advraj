import { ArrowUpRight, FileCheck2 } from "lucide-react";
import "./herosection.scss";
import HeroImage from "../../../assets/images/hero.png";

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero__container">

        {/* Left Content */}
        <div className="hero__content">

          <div className="hero__eyebrow">
            <span className="hero__eyebrow-line"></span>
            <span>INCOME TAX • GST • COMPLIANCE</span>
          </div>

          <h1 className="hero__title">
            Reliable Tax &
            <span>Compliance Guidance.</span>
          </h1>

          <p className="hero__description">
            Professional assistance for Income Tax, GST, business
            documentation, registrations, and compliance with a clear,
            practical, and client-focused approach.
          </p>

          <div className="hero__actions">
            <a href="#contact" className="hero__primary-btn">
              <span>Book a Consultation</span>
              <ArrowUpRight size={18} />
            </a>

            <a href="#practice-areas" className="hero__secondary-btn">
              Explore Services
              <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="hero__trust">
            <div className="hero__trust-icon">
              <FileCheck2 size={18} />
            </div>

            <div>
              <strong>Professional & Trusted Service</strong>
              <span>Focused on your tax & compliance needs</span>
            </div>
          </div>

        </div>

        {/* Right Visual */}
        <div className="hero__visual">

          <div className="hero__image-wrapper">
            <img
              src={HeroImage}
              alt="Professional Tax and Compliance Consultant"
              className="hero__image"
            />

            <div className="hero__image-frame"></div>

            <div className="hero__badge">
              <span>TAX &</span>
              <strong>COMPLIANCE</strong>
            </div>
          </div>

          <div className="hero__gold-detail hero__gold-detail--one"></div>
          <div className="hero__gold-detail hero__gold-detail--two"></div>

        </div>

      </div>

      {/* Bottom Scroll Indicator */}
      <div className="hero__scroll">
        <span>SCROLL TO EXPLORE</span>
        <div className="hero__scroll-line"></div>
      </div>
    </section>
  );
};

export default Hero;