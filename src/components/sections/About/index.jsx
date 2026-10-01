import "./About.scss";
import AboutImage from "../../../assets/images/about.png";
const About = () => {
    return (
        <section className="about-section" id="about">
            <div className="about-container">

                {/* Image */}
                <div className="about-image-wrapper">
                    <div className="about-image">
                        <img
                            src={AboutImage}
                            alt="Professional Tax and Compliance Consultant"
                        />
                    </div>

                    <div className="experience-badge">
                        <span className="-number">10+</span>
                        <span className="experience-text">
                            Years of
                            <br />
                            Experience
                        </span>
                    </div>
                </div>

                {/* Content */}
                <div className="about-content">

                    <span className="section-label">ABOUT ME</span>

                    <h2>
                        Professional Guidance for
                        <span> Tax & Compliance Matters</span>
                    </h2>

                    <p className="about-intro">
                        We provide professional assistance in Income Tax, GST,
                        business documentation, and regulatory compliance, helping
                        individuals and businesses manage their financial and
                        compliance requirements with confidence.
                    </p>

                    <p>
                        Our approach is focused on accuracy, transparency, and timely
                        service. From tax filing and GST compliance to registrations,
                        documentation, gst litigation & notice and related professional Compliance, every
                        service is handled with professional staff careful attention to detail.
                    </p>

                    <div className="about-highlights">

                        <div className="highlight-item">
                            <span className="highlight-icon">✓</span>

                            <div>
                                <h3>Income Tax Services</h3>
                                <p>
                                    ITR filing, tax guidance, and related tax services.
                                </p>
                            </div>
                        </div>

                        <div className="highlight-item">
                            <span className="highlight-icon">✓</span>

                            <div>
                                <h3>GST Services</h3>
                                <p>
                                    GST registration, returns, amendments, and compliance.
                                </p>
                            </div>
                        </div>

                        <div className="highlight-item">
                            <span className="highlight-icon">✓</span>

                            <div>
                                <h3>Business Documentation</h3>
                                <p>
                                    Professional assistance with registrations and documents.
                                </p>
                            </div>
                        </div>

                        <div className="highlight-item">
                            <span className="highlight-icon">✓</span>

                            <div>
                                <h3>Trusted Service</h3>
                                <p>
                                    Clear, reliable, and client-focused professional support.
                                </p>
                            </div>
                        </div>

                    </div>

                    <a href="#contact" className="about-button">
                        Discuss Your Requirements
                        <span>→</span>
                    </a>

                </div>
            </div>
        </section>
    );
};

export default About;