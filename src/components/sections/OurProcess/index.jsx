import {
  MessageSquareText,
  Files,
  ClipboardCheck,
  Handshake,
} from "lucide-react";

import "./OurProcess.scss";

const processSteps = [
  {
    number: "01",
    icon: MessageSquareText,
    title: "Initial Consultation",
    description:
      "Understand your requirements, business needs, and the specific tax or compliance service you need.",
  },
  {
    number: "02",
    icon: Files,
    title: "Document Review",
    description:
      "Review the required documents and information carefully to ensure everything is complete and accurate.",
  },
  {
    number: "03",
    icon: ClipboardCheck,
    title: "Processing & Filing",
    description:
      "Handle the required preparation, filing, registration, or documentation process professionally.",
  },
  {
    number: "04",
    icon: Handshake,
    title: "Ongoing Support",
    description:
      "Continue providing professional assistance for future filings, compliance, and related requirements.",
  },
];

const Process = () => {
  return (
    <section className="process-section" id="process">
      <div className="process-container">

        <div className="process-header">
          <span className="process-label">OUR PROCESS</span>

          <h2>
            Simple Process.
            <span>Professional Results.</span>
          </h2>

          <p>
            We keep the process clear and straightforward, helping you
            manage your tax and compliance requirements with confidence.
          </p>
        </div>

        <div className="process-steps">
          {processSteps.map((step) => {
            const Icon = step.icon;

            return (
              <div className="process-step" key={step.number}>

                <div className="process-step__number">
                  {step.number}
                </div>

                <div className="process-step__icon">
                  <Icon size={25} strokeWidth={1.5} />
                </div>

                <div className="process-step__content">
                  <h3>{step.title}</h3>

                  <p>{step.description}</p>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Process;