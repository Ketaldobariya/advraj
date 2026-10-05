import { useEffect, useState } from "react";
import {
  emptyWorkingHours,
  getAdminContactInformation,
  saveContactInformation,
} from "../../../services/supabase/contactInfo";

const emptyContact = {
  phone: "",
  phone_2: "",
  email: "",
  inquiry_email: "",
  address: "",
  map_url: "",
  working_hours_schedule: emptyWorkingHours,
};

const validateSchedule = (label, schedule) => {
  if (!schedule.start || !schedule.end) return `${label} start and end times are required.`;
  if (schedule.end <= schedule.start) return `${label} end time must be later than the start time.`;
  return "";
};

const AdminContactInfo = () => {
  const [form, setForm] = useState(emptyContact);
  const [state, setState] = useState({ loading: true, saving: false, error: "", success: "" });

  useEffect(() => {
    getAdminContactInformation().then(({ data, error }) => {
      if (data) setForm({ ...emptyContact, ...data });
      setState({ loading: false, saving: false, error: error?.message || "", success: "" });
    });
  }, []);

  const setSchedule = (day, field, value) => setForm({
    ...form,
    working_hours_schedule: {
      ...form.working_hours_schedule,
      [day]: { ...form.working_hours_schedule[day], [field]: value },
    },
  });

  const submit = async (event) => {
    event.preventDefault();
    const scheduleError = validateSchedule("Monday - Saturday", form.working_hours_schedule.monday_saturday)
      || validateSchedule("Sunday", form.working_hours_schedule.sunday);
    if (!form.phone.trim() || !form.email.trim() || !form.address.trim()) {
      setState({ ...state, error: "Phone 1, email, and address are required.", success: "" });
      return;
    }
    const inquiryEmail = form.inquiry_email.trim();
    if (inquiryEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inquiryEmail)) {
      setState({ ...state, error: "Please enter a valid inquiry email address.", success: "" });
      return;
    }
    if (scheduleError) {
      setState({ ...state, error: scheduleError, success: "" });
      return;
    }

    setState({ loading: false, saving: true, error: "", success: "" });
    const { data, error } = await saveContactInformation({ ...form, inquiry_email: inquiryEmail });
    setState({ loading: false, saving: false, error: error?.message || "", success: error ? "" : "Contact information saved." });
    if (data) setForm({ ...emptyContact, ...data });
  };

  if (state.loading) return <p className="admin-muted">Loading contact information...</p>;

  return (
    <>
      <div className="admin-page-heading"><div><h2>Contact information</h2><p>One source of truth for the public About, Contact, and Footer sections.</p></div></div>
      {state.error && <p className="admin-error">{state.error}</p>}
      {state.success && <p className="admin-success">{state.success}</p>}
      <div className="admin-card">
        <form className="admin-form" onSubmit={submit} noValidate>
          <div className="admin-form__row">
            <label>Company phone number<input required type="tel" value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} /></label>
            <label>Personal phone number <span className="admin-form__hint">(optional; displayed in the footer)</span><input type="tel" value={form.phone_2} onChange={(event) => setForm({ ...form, phone_2: event.target.value })} /></label>
          </div>
          <div className="admin-form__row">
            <label>Public email address<input required type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} /></label>
            <label>Inquiry email recipient <span className="admin-form__hint">(optional; notifications are paused when blank)</span><input type="email" value={form.inquiry_email} onChange={(event) => setForm({ ...form, inquiry_email: event.target.value })} /></label>
          </div>
          <label>Office address<textarea required value={form.address} onChange={(event) => setForm({ ...form, address: event.target.value })} /></label>
          <label>Google Maps URL<input type="url" value={form.map_url} onChange={(event) => setForm({ ...form, map_url: event.target.value })} /></label>
          <fieldset className="admin-form__fieldset">
            <legend>Working Hours</legend>
            <div className="admin-schedule">
              <div><strong>Monday - Saturday</strong><label>Start<input required type="time" value={form.working_hours_schedule.monday_saturday.start} onChange={(event) => setSchedule("monday_saturday", "start", event.target.value)} /></label><label>End<input required type="time" value={form.working_hours_schedule.monday_saturday.end} onChange={(event) => setSchedule("monday_saturday", "end", event.target.value)} /></label></div>
              <div><strong>Sunday</strong><label>Start<input required type="time" value={form.working_hours_schedule.sunday.start} onChange={(event) => setSchedule("sunday", "start", event.target.value)} /></label><label>End<input required type="time" value={form.working_hours_schedule.sunday.end} onChange={(event) => setSchedule("sunday", "end", event.target.value)} /></label></div>
            </div>
          </fieldset>
          <button className="admin-button" type="submit" disabled={state.saving}>{state.saving ? "Saving..." : "Save changes"}</button>
        </form>
      </div>
    </>
  );
};

export default AdminContactInfo;
