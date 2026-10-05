import { Link } from "react-router-dom";
import {
  ReceiptText,
  FileText,
  Calculator,
  Building2,
  ClipboardCheck,
  FolderCheck,
  ArrowUpRight,
} from "lucide-react";
import { serviceDetails } from "../../../data/serviceDetails";
import { localizeService, useLanguage } from "../../../lib/language";

import "./Services.scss";

const serviceIcons = {
  "income-tax": ReceiptText,
  gst: FileText,
  "tax-planning": Calculator,
  "business-registration": Building2,
  compliance: ClipboardCheck,
  revenue: FolderCheck,
};

const Services = () => {
  const { t } = useLanguage();
  return (
    <section className="services-section" id="practice-areas">
      <div className="services-container">

        <div className="services-heading">
          <div>
            <span className="section-label">{t("OUR SERVICES")}</span>

            <h2>
              {t("Professional Support for")}
              <span> {t("Your Tax & Business Needs")}</span>
            </h2>
          </div>

          <p>
            {t("From Income Tax and GST to business registrations and compliance, we provide practical professional assistance tailored to your requirements.")}
          </p>
        </div>

        <div className="services-grid">
          {serviceDetails.map((service, index) => {
            const Icon = serviceIcons[service.slug];
            const localizedService = localizeService(service, t);

            return (
              <div className="service-card" key={service.slug}>

                <div className="service-card__top">
                  <span className="service-card__number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="service-card__icon">
                    <Icon size={24} strokeWidth={1.5} />
                  </div>
                </div>

                <div className="service-card__content">
                  <h3>{localizedService.title}</h3>

                  <p>{localizedService.description}</p>

                  <Link to={`/services/${service.slug}`} className="service-card__link">
                    <span>{t("Learn More")}</span>
                    <ArrowUpRight size={17} />
                  </Link>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Services;