import {
  Target,
  Clock3,
  ShieldCheck,
  UserRoundCheck,
} from "lucide-react";

import "./WhyChooseUs.scss";
import { useLanguage } from "../../../lib/language";

const benefits = [
  {
    icon: Target,
    number: "01",
    title: "Accuracy & Attention",
    description:
      "Every tax and compliance requirement is handled with careful attention to accuracy and detail.",
  },
  {
    icon: Clock3,
    number: "02",
    title: "Timely Support",
    description:
      "Stay organized with timely assistance for returns, registrations, filings, and compliance requirements.",
  },
  {
    icon: ShieldCheck,
    number: "03",
    title: "Trusted & Confidential",
    description:
      "Your financial and business information is handled with professionalism, privacy, and care.",
  },
  {
    icon: UserRoundCheck,
    number: "04",
    title: "Personalized Guidance",
    description:
      "Practical guidance based on your individual, professional, or business requirements.",
  },
];

const WhyChooseUs = () => {
  const { t } = useLanguage();
  return (
    <section className="why-section" id="experience">
      <div className="why-container">

        <div className="why-header">
          <div>
            <span className="why-label">{t("Why Choose Us")}</span>

            <h2>
              {t("Reliable Guidance.")}
              <span>{t("Professional Support.")}</span>
            </h2>
          </div>

          <p>
            {t("We focus on providing clear, accurate, and practical professional support for your tax, GST, documentation, and compliance requirements.")}
          </p>
        </div>

        <div className="why-grid">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <div className="why-card" key={benefit.number}>
                <div className="why-card__top">
                  <span>{benefit.number}</span>

                  <div className="why-card__icon">
                    <Icon size={23} strokeWidth={1.5} />
                  </div>
                </div>

                <div className="why-card__content">
                  <h3>{t(benefit.title)}</h3>

                  <p>{t(benefit.description)}</p>

                  {/* <a href="#contact">
                    Get Professional Assistance
                    <ArrowUpRight size={16} />
                  </a> */}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;