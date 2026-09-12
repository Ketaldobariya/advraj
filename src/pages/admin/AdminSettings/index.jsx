import { useState } from "react";
import { changePassword } from "../../../services/supabase/auth";

const AdminSettings = () => {
  const [form, setForm] = useState({ current: "", next: "", confirm: "" });
  const [state, setState] = useState({ saving: false, error: "", success: "" });

  const submit = async (event) => {
    event.preventDefault();
    if (!form.current || !form.next || !form.confirm) return setState({ ...state, error: "All password fields are required.", success: "" });
    if (form.next.length < 8) return setState({ ...state, error: "New password must be at least 8 characters.", success: "" });
    if (form.next !== form.confirm) return setState({ ...state, error: "New password confirmation does not match.", success: "" });
    setState({ saving: true, error: "", success: "" });
    const { error } = await changePassword(form.current, form.next);
    setState({ saving: false, error: error?.message || "", success: error ? "" : "Password changed successfully." });
    if (!error) setForm({ current: "", next: "", confirm: "" });
  };

  return <><div className="admin-page-heading"><div><h2>Settings</h2><p>Manage your admin account securely through Supabase Auth.</p></div></div><div className="admin-card"><form className="admin-form" onSubmit={submit}><label>Current password<input required type="password" value={form.current} onChange={(event) => setForm({ ...form, current: event.target.value })} /></label><div className="admin-form__row"><label>New password<input required type="password" value={form.next} onChange={(event) => setForm({ ...form, next: event.target.value })} /></label><label>Confirm new password<input required type="password" value={form.confirm} onChange={(event) => setForm({ ...form, confirm: event.target.value })} /></label></div>{state.error && <p className="admin-error">{state.error}</p>}{state.success && <p className="admin-success">{state.success}</p>}<button className="admin-button" type="submit" disabled={state.saving}>{state.saving ? "Updating..." : "Change password"}</button></form></div></>;
};

export default AdminSettings;