import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { getServiceDetails } from "../../data/serviceDetails";
import { localizeService, useLanguage } from "../../lib/language";
import "./ServiceDetail.scss";

export default function ServiceDetail() {
  const { serviceSlug } = useParams();
  const { t } = useLanguage();
  const serviceData = getServiceDetails(serviceSlug);
  const service = serviceData ? localizeService(serviceData, t) : null;

  if (!service) {
    return (
      <main className="service-detail service-detail--not-found">
        <span className="service-detail__eyebrow">{t("SERVICE NOT FOUND")}</span>
        <h1>{t("This service page isn’t available.")}</h1>
        <p>{t("The link may be incorrect, or this service may have moved.")}</p>
        <Link to="/" state={{ scrollTo: "practice-areas" }} className="service-detail__back">
          <ArrowLeft size={17} />
          <span>{t("Back to Services")}</span>
        </Link>
      </main>
    );
  }

  return (
    <main className="service-detail">
      <div className="service-detail__container">
        <Link to="/" state={{ scrollTo: "practice-areas" }} className="service-detail__back">
          <ArrowLeft size={17} />
          <span>{t("Back to Services")}</span>
        </Link>

        <header className="service-detail__hero">
          <span className="service-detail__eyebrow">{t("OUR SERVICES")}</span>
          <h1>{service.title}</h1>
          <p>{service.description}</p>
        </header>

        <section className="service-detail__catalog" aria-labelledby="service-detail-heading">

          <div className="service-detail__categories">
            {service.categories.map((category, index) => (
              <article className="service-category" key={category.title}>
                <div className="service-category__heading">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <h3>{category.title}</h3>
                </div>
                <ul>
                  {category.services.map((item) => (
                    <li key={item}>
                      <Check size={16} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="service-detail__cta" aria-label={t("Contact us about this service")}>
          <div>
            <span className="service-detail__eyebrow">{t("PERSONALIZED ASSISTANCE")}</span>
            <h2>{t("Need Help With This Service?")}</h2>
            <p>{t("Share what you need, and we’ll help you understand the next steps.")}</p>
          </div>
          <Link to="/" state={{ scrollTo: "contact" }} className="service-detail__contact-button">
            <span>{t("Contact Us")}</span>
            <ArrowUpRight size={18} />
          </Link>
        </section>
      </div>
    </main>
  );
}
