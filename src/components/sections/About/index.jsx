import "./About.scss";
import AboutImage from "../../../assets/images/about.png";
import { useLanguage } from "../../../lib/language";
const About = () => {
    const { t } = useLanguage();
    return (
        <section className="about-section" id="about">
            <div className="about-container">

                {/* Image */}
                <div className="about-image-wrapper">
                    <div className="about-image">
                        <img
                            src={AboutImage}
                            alt={t("Professional Tax and Compliance Consultant")}
                        />
                    </div>

                    <div className="experience-badge">
                        <span className="-number">10+</span>
                        <span className="experience-text">
                            {t("Years of")}
                            <br />
                            {t("Experience")}
                        </span>
                    </div>
                </div>

                {/* Content */}
                <div className="about-content">

                    <span className="section-label">{t("ABOUT ME")}</span>

                    <h2>
                        {t("Professional Guidance for")}
                        <span> {t("Tax & Compliance Matters")}</span>
                    </h2>

                    <p className="about-intro">
                        {t("We provide professional assistance in Income Tax, GST, business documentation, and regulatory compliance, helping individuals and businesses manage their financial and compliance requirements with confidence.")}
                    </p>

                    <p>
                        {t("Our approach is focused on accuracy, transparency, and timely service. From tax filing and GST compliance to registrations, documentation, gst litigation & notice and related professional Compliance, every service is handled with professional staff careful attention to detail.")}
                    </p>

                    <div className="about-highlights">

                        <div className="highlight-item">
                            <span className="highlight-icon">✓</span>

                            <div>
                                <h3>{t("Income Tax Services")}</h3>
                                <p>
                                    {t("ITR filing, tax guidance, and related tax services.")}
                                </p>
                            </div>
                        </div>

                        <div className="highlight-item">
                            <span className="highlight-icon">✓</span>

                            <div>
                                <h3>{t("GST Services")}</h3>
                                <p>
                                    {t("GST registration, returns, amendments, and compliance.")}
                                </p>
                            </div>
                        </div>

                        <div className="highlight-item">
                            <span className="highlight-icon">✓</span>

                            <div>
                                <h3>{t("Business Documentation")}</h3>
                                <p>
                                    {t("Professional assistance with registrations and documents.")}
                                </p>
                            </div>
                        </div>

                        <div className="highlight-item">
                            <span className="highlight-icon">✓</span>

                            <div>
                                <h3>{t("Trusted Service")}</h3>
                                <p>
                                    {t("Clear, reliable, and client-focused professional support.")}
                                </p>
                            </div>
                        </div>

                    </div>

                    <a href="#contact" className="about-button">
                        {t("Discuss Your Requirements")}
                        <span>→</span>
                    </a>

                </div>
            </div>
        </section>
    );
};

export default About;