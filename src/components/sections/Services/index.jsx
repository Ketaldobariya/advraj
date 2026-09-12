import {
  ReceiptText,
  FileText,
  Calculator,
  Building2,
  ClipboardCheck,
  FolderCheck,
  ArrowUpRight,
} from "lucide-react";

import "./Services.scss";

const services = [
  {
    icon: ReceiptText,
    number: "01",
    title: "Income Tax Services",
    description:
      "Professional assistance with ITR filing, tax computation, and income tax related requirements.",
  },
  {
    icon: FileText,
    number: "02",
    title: "GST Services",
    description:
      "GST registration, return filing, amendments, cancellation, and ongoing compliance support.",
  },
  {
    icon: Calculator,
    number: "03",
    title: "Tax Planning & Advisory",
    description:
      "Practical tax guidance to help individuals and businesses manage their tax responsibilities effectively.",
  },
  {
    icon: Building2,
    number: "04",
    title: "Business Registration",
    description:
      "Assistance with business registrations and essential documentation for starting and managing a business.",
  },
  {
    icon: ClipboardCheck,
    number: "05",
    title: "Compliance & Returns",
    description:
      "Timely support for regular tax, GST, and other business compliance requirements.",
  },
  {
    icon: FolderCheck,
    number: "06",
    title: "Documentation Services",
    description:
      "Professional assistance with important tax, business, and government-related documentation.",
  },
];

const Services = () => {
  return (
    <section className="services-section" id="practice-areas">
      <div className="services-container">

        <div className="services-heading">
          <div>
            <span className="section-label">OUR SERVICES</span>

            <h2>
              Professional Support for
              <span> Your Tax & Business Needs</span>
            </h2>
          </div>

          <p>
            From Income Tax and GST to business registrations and
            compliance, we provide practical professional assistance
            tailored to your requirements.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div className="service-card" key={service.number}>

                <div className="service-card__top">
                  <span className="service-card__number">
                    {service.number}
                  </span>

                  <div className="service-card__icon">
                    <Icon size={24} strokeWidth={1.5} />
                  </div>
                </div>

                <div className="service-card__content">
                  <h3>{service.title}</h3>

                  <p>{service.description}</p>

                  <a href="#contact" className="service-card__link">
                    <span>Learn More</span>
                    <ArrowUpRight size={17} />
                  </a>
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