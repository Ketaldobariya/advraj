import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { listInquiries, subscribeToNewInquiries } from "../../../services/supabase/inquiries";
import InquiryDrawer from "../../../components/admin/InquiryDrawer";

const statuses = ["new", "read", "contacted", "closed"];

const AdminDashboard = () => {
  const [inquiries, setInquiries] = useState([]);
  const [state, setState] = useState({ loading: true, error: "" });
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    let mounted = true;
    listInquiries().then(({ data, error }) => {
      if (!mounted) return;
      if (error) setState({ loading: false, error: error.message });
      else { setInquiries(data || []); setState({ loading: false, error: "" }); }
    });
    const unsubscribe = subscribeToNewInquiries(({ new: inquiry }) => mounted && setInquiries((current) => [inquiry, ...current]));
    return () => { mounted = false; unsubscribe?.(); };
  }, []);

  const updateSelected = (updated) => {
    setInquiries((current) => current.map((inquiry) => inquiry.id === updated.id ? updated : inquiry));
    setSelected(updated);
  };

  return <>
    <div className="admin-page-heading"><div><h2>Dashboard</h2><p>Overview of your real website inquiries.</p></div><Link className="admin-button" to="/admin/inquiries">View all inquiries <ArrowRight size={16} /></Link></div>
    {state.error && <p className="admin-error">{state.error}</p>}
    {state.loading ? <p className="admin-muted">Loading dashboard...</p> : <>
      <div className="admin-grid">
        <div className="admin-card admin-stat"><div className="admin-stat__label">Total inquiries</div><div className="admin-stat__value">{inquiries.length}</div></div>
        {statuses.map((status) => <div className={`admin-card admin-stat ${status === "new" ? "admin-stat--new" : ""}`} key={status}><div className="admin-stat__label">{status} inquiries</div><div className="admin-stat__value">{inquiries.filter((inquiry) => inquiry.status === status).length}</div></div>)}
      </div>
      <section className="admin-section"><h3>Recent inquiries</h3>{inquiries.length === 0 ? <div className="admin-card admin-muted">No inquiries yet.</div> : <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Name</th><th>Service</th><th>Status</th><th>Date</th></tr></thead><tbody>{inquiries.slice(0, 10).map((inquiry) => <tr key={inquiry.id} onClick={() => setSelected(inquiry)}><td>{inquiry.name}</td><td>{inquiry.service}</td><td><span className={`admin-status admin-status--${inquiry.status}`}>{inquiry.status}</span></td><td>{new Date(inquiry.created_at).toLocaleDateString()}</td></tr>)}</tbody></table></div>}</section>
    </>}
    {selected && <InquiryDrawer inquiry={selected} onClose={() => setSelected(null)} onUpdated={updateSelected} />}
  </>;
};

export default AdminDashboard;