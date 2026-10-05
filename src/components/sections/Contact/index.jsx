import { useEffect, useState } from "react";
import { Phone, Mail, MapPin, Clock3, ArrowUpRight } from "lucide-react";
import { createInquiry } from "../../../services/supabase/inquiries";
import { formatContactTime, getContactInformation } from "../../../services/supabase/contactInfo";
import { useLanguage } from "../../../lib/language";
import "./Contact.scss";

const emptyContact = { phone: "", phone_2: "", email: "", address: "", working_hours: "", working_hours_schedule: null, map_url: "" };

const serviceLabels = {
  "income-tax": "Income Tax",
  gst: "GST Services",
  "tax-planning": "Tax Planning & Advisory",
  "business-registration": "Business Registration",
  compliance: "Compliance & Returns",
  revenue: "Revenue Services",
  other: "Other Requirement",
};

const Contact = () => {
  const { t } = useLanguage();
  const [contact, setContact] = useState(emptyContact);
  const [form, setForm] = useState({ name: "", phone: "", email: "", service: "", message: "" });
  const [state, setState] = useState({ loading: true, sending: false, error: "", success: "" });

  useEffect(() => {
    let mounted = true;
    getContactInformation().then(({ data }) => mounted && setContact(data || emptyContact));
    return () => { mounted = false; };
  }, []);

  const updateField = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  const validate = () => {
    if (!form.name.trim() || !form.phone.trim() || !form.email.trim() || !form.service || !form.message.trim()) return t("Please complete all required fields.");
    if (!/^\+?[\d\s().-]{7,20}$/.test(form.phone)) return t("Please enter a valid phone number.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return t("Please enter a valid email address.");
    return "";
  };

  const submit = async (event) => {
    event.preventDefault();
    const validationError = validate();
    if (validationError) return setState({ loading: false, sending: false, error: validationError, success: "" });
    setState({ loading: false, sending: true, error: "", success: "" });
    const { error, notificationError } = await createInquiry({ ...form, service: serviceLabels[form.service] || form.service });
    if (error) setState({ loading: false, sending: false, error: t("Your inquiry could not be submitted. Please try again."), success: "" });
    else {
      setForm({ name: "", phone: "", email: "", service: "", message: "" });
      setState({
        loading: false,
        sending: false,
        error: notificationError ? t("Your inquiry was saved, but the notification email was not sent.") : "",
        success: t("Thank you. Your inquiry has been submitted successfully. We will get back to you shortly."),
      });
    }
  };

  const contactDetails = [
    { icon: Phone, label: "Company number", value: contact.phone ? `+91 ${contact.phone}` : t("Contact information unavailable"), href: contact.phone ? `tel:${contact.phone.replace(/[^\d+]/g, "")}` : "" },
    ...(contact.phone_2 ? [{ icon: Phone, label: "Personal number", value: `+91 ${contact.phone_2}`, href: `tel:${contact.phone_2.replace(/[^\d+]/g, "")}` }] : []),
    { icon: Mail, label: "Email Us", value: contact.email || t("Contact information unavailable"), href: contact.email ? `mailto:${contact.email}` : "" },
    { icon: MapPin, label: "Visit Us", value: contact.address || t("Contact information unavailable"), href: contact.address ? (contact.map_url || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.address)}`) : "" },
    { icon: Clock3, label: "Working Hours", value: contact.working_hours_schedule?.monday_saturday?.start ? `${t("Monday - Saturday")}\n${formatContactTime(contact.working_hours_schedule.monday_saturday.start)} - ${formatContactTime(contact.working_hours_schedule.monday_saturday.end)}\n\n${t("Sunday")}\n${formatContactTime(contact.working_hours_schedule.sunday.start)} - ${formatContactTime(contact.working_hours_schedule.sunday.end)}` : contact.working_hours || t("Contact information unavailable") },
  ];

  return (
    <section className="contact-section" >
      <div className="contact-container">

        {/* Header */}
        <div className="contact-header">
          <span className="contact-label">{t("GET IN TOUCH")}</span>

          <h2>
            {t("Let’s Discuss Your")}
            <span>{t("Tax & Compliance Needs.")}</span>
          </h2>

          <p>
            {t("Have a question about Income Tax, GST, business registration, documentation, or compliance? Get in touch for professional guidance.")}
          </p>
        </div>

        <div className="contact-content">

          {/* Left Side */}
          <div className="contact-info">

            <div className="contact-info__intro">
              <span>{t("CONTACT INFORMATION")}</span>

              <h3>
                {t("Professional guidance")}
                <br />
                {t("starts with a conversation.")}
              </h3>

              <p>
                {t("Share your requirements with us and we will help you understand the next steps clearly.")}
              </p>
            </div>

            <div className="contact-details">
              {contactDetails.map((item) => {
                const Icon = item.icon;

                return (
                  <div className="contact-detail" key={item.label}>
                    <div className="contact-detail__icon">
                      <Icon size={20} strokeWidth={1.5} />
                    </div>

                    <div className="contact-detail__content">
                      <span>{item.label}</span>

                      {item.href ? (
                        <a href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined} rel={item.href.startsWith("http") ? "noreferrer" : undefined}>{item.value}</a>
                      ) : (
                        <p>{item.value}</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

          </div>

          {/* Right Side - Form */}
          <div className="contact-form-wrapper" id="contact">

            <div className="contact-form-header">
              <span>{t("MAKE AN INQUIRY")}</span>
              <h3>{t("Tell us how we can help.")}</h3>
            </div>

            <form className="contact-form" onSubmit={submit} noValidate>

              <div className="contact-form__row">
                <div className="contact-form__group">
                  <label htmlFor="name">{t("Full Name")}</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder={t("Enter your name")}
                    value={form.name}
                    onChange={updateField}
                    required
                  />
                </div>

                <div className="contact-form__group">
                  <label htmlFor="phone">{t("Phone Number")}</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    placeholder={t("Enter your phone number")}
                    value={form.phone}
                    onChange={updateField}
                    required
                  />
                </div>
              </div>

              <div className="contact-form__group">
                <label htmlFor="email">{t("Email Address")}</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Enter your email"
                  value={form.email}
                  onChange={updateField}
                  required
                />
              </div>

              <div className="contact-form__group">
                <label htmlFor="service">{t("Service Required")}</label>

                <select id="service" name="service" value={form.service} onChange={updateField} required>
                  <option value="">{t("Select a service")}</option>
                  <option value="income-tax">{t("Income Tax")}</option>
                  <option value="gst">{t("GST Services")}</option>
                  <option value="tax-planning">{t("Tax Planning & Advisory")}</option>
                  <option value="business-registration">
                    {t("Business Registration")}
                  </option>
                  <option value="compliance">
                    {t("Compliance & Returns")}
                  </option>
                  <option value="revenue">
                    {t("Revenue Services")}
                  </option>
                  <option value="other">{t("Other Requirement")}</option>
                </select>
              </div>

              <div className="contact-form__group">
                <label htmlFor="message">{t("Your Requirement")}</label>

                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  placeholder={t("Briefly describe your requirement...")}
                  value={form.message}
                  onChange={updateField}
                  required
                ></textarea>
              </div>

              {state.error && <p className="contact-form__message contact-form__message--error">{state.error}</p>}
              {state.success && <p className="contact-form__message contact-form__message--success">{state.success}</p>}

              <button type="submit" className="contact-form__button" disabled={state.sending}>
                <span>{state.sending ? t("Sending...") : t("Send Inquiry")}</span>
                <ArrowUpRight size={18} />
              </button>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;