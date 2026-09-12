import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { signInAdmin, isCurrentUserAdmin } from "../../../services/supabase/auth";
import "../admin.scss";

const AdminLogin = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: "", password: "" });
  const [state, setState] = useState({ loading: false, error: "" });

  const submit = async (event) => {
    event.preventDefault();
    if (!form.email || !form.password) return setState({ loading: false, error: "Email and password are required." });
    setState({ loading: true, error: "" });
    const { error } = await signInAdmin(form.email, form.password);
    if (error) return setState({ loading: false, error: error.message });
    const { isAdmin, error: adminError } = await isCurrentUserAdmin();
    if (adminError || !isAdmin) {
      setState({ loading: false, error: "This account is not authorized for the admin panel." });
      return;
    }
    navigate(location.state?.from?.pathname || "/admin", { replace: true });
  };

  return (
    <main className="admin-login-page">
      <div className="admin-login-card">
        <div className="admin-login-card__mark">RD</div>
        <p className="admin-login-card__eyebrow">SECURE ADMINISTRATION</p>
        <h1>Welcome back.</h1>
        <p className="admin-login-card__intro">Sign in to manage inquiries and consultancy contact information.</p>
        <form className="admin-form" onSubmit={submit}>
          <label>Email Address<input type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} autoComplete="email" /></label>
          <label>Password<input type="password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} autoComplete="current-password" /></label>
          {state.error && <p className="admin-error">{state.error}</p>}
          <button className="admin-button" type="submit" disabled={state.loading}>{state.loading ? "Signing in..." : "Sign in"}<ArrowRight size={17} /></button>
        </form>
      </div>
    </main>
  );
};

export default AdminLogin;