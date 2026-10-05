import { ChevronDown } from "lucide-react";
import { useLanguage } from "../../../lib/language";
import "./FAQ.scss";

const questions = [
  {
    question: "What tax and compliance services are available?",
    answer:
      "Support is available for income tax returns, GST registration and filings, tax planning, business registration, documentation, and ongoing compliance. The right service depends on your individual or business requirements.",
  },
  {
    question: "What documents should I keep ready?",
    answer:
      "The checklist depends on the work. Income tax matters may need PAN details, income records, bank information, and investment proofs. GST work may need your GSTIN and sales or purchase records. You will receive a relevant checklist after your requirement is understood.",
  },
  {
    question: "Can you help with GST registration and return filing?",
    answer:
      "Yes. Assistance is available with GST registration, return filing, amendments, reconciliation, and related compliance. The applicable process depends on your business and GST registration details.",
  },
  {
    question: "I received an income tax or GST notice. What should I do?",
    answer:
      "Do not ignore the notice. Keep the complete notice and any attachments, and get in touch promptly so its subject, response requirements, and due date can be reviewed. The next steps depend on the specific notice.",
  },
  {
    question: "Can you guide me before I start a new business?",
    answer:
      "Yes. You can discuss business structure, registration, tax registrations, and documentation needs. The suitable requirements depend on your proposed activity and circumstances.",
  },
  {
    question: "How do I get started or book a consultation?",
    answer:
      "Use the contact section to get in touch and describe the service you need. Once the requirement is reviewed, you can discuss the documents, scope of work, and next steps.",
  },
];

const FAQ = () => {
  const { t } = useLanguage();

  return <section className="faq-section" aria-labelledby="faq-title">
    <div className="faq-container">
      <div className="faq-heading">
        <div>
          <span className="faq-label">{t("COMMON QUESTIONS")}</span>
          <h2 id="faq-title">
            {t("Questions &")} <span>{t("Answers")}</span>
          </h2>
        </div>
        <p>
          {t("Helpful information about tax, GST, business registration, and compliance services.")}
        </p>
      </div>

      <div className="faq-list">
        {questions.map(({ question, answer }) => (
          <details className="faq-item" key={question}>
            <summary>
              <span>{t(question)}</span>
              <ChevronDown size={20} strokeWidth={1.7} aria-hidden="true" />
            </summary>
            <p>{t(answer)}</p>
          </details>
        ))}
      </div>
    </div>
  </section>;
};

export default FAQ;