import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { listInquiries, subscribeToNewInquiries } from "../../../services/supabase/inquiries";
import InquiryDrawer from "../../../components/admin/InquiryDrawer";

const AdminInquiries = () => {
  const [inquiries, setInquiries] = useState([]);
  const [filters, setFilters] = useState({ search: "", status: "all", sort: "newest" });
  const [state, setState] = useState({ loading: true, error: "" });
  const [selected, setSelected] = useState(null);
  const [searchParams, setSearchParams] = useSearchParams();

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

  const filtered = useMemo(() => inquiries.filter((inquiry) => {
    const search = filters.search.toLowerCase();
    const matchesSearch = [inquiry.name, inquiry.email, inquiry.phone, inquiry.service].some((value) => value.toLowerCase().includes(search));
    return matchesSearch && (filters.status === "all" || inquiry.status === filters.status);
  }).sort((first, second) => filters.sort === "newest" ? new Date(second.created_at) - new Date(first.created_at) : new Date(first.created_at) - new Date(second.created_at)), [filters, inquiries]);

  const updateSelected = (updated) => { setInquiries((current) => current.map((inquiry) => inquiry.id === updated.id ? updated : inquiry)); setSelected(updated); };
  const requestedInquiry = inquiries.find((inquiry) => inquiry.id === searchParams.get("inquiry"));
  const selectedInquiry = selected || requestedInquiry;
  const closeSelected = () => {
    setSelected(null);
    if (searchParams.has("inquiry")) {
      const nextParams = new URLSearchParams(searchParams);
      nextParams.delete("inquiry");
      setSearchParams(nextParams, { replace: true });
    }
  };

  return <>
    <div className="admin-page-heading"><div><h2>Inquiries</h2><p>Review and manage every submitted inquiry.</p></div></div>
    <div className="admin-toolbar"><input value={filters.search} onChange={(event) => setFilters({ ...filters, search: event.target.value })} placeholder="Search name, email, phone or service" /><select value={filters.status} onChange={(event) => setFilters({ ...filters, status: event.target.value })}><option value="all">All statuses</option><option value="new">New</option><option value="read">Read</option><option value="contacted">Contacted</option><option value="closed">Closed</option></select><select value={filters.sort} onChange={(event) => setFilters({ ...filters, sort: event.target.value })}><option value="newest">Newest first</option><option value="oldest">Oldest first</option></select></div>
    {state.error && <p className="admin-error">{state.error}</p>}
    {state.loading ? <p className="admin-muted">Loading inquiries...</p> : filtered.length === 0 ? <div className="admin-card admin-muted">No inquiries match your filters.</div> : <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Name</th><th>Contact</th><th>Service</th><th>Message</th><th>Status</th><th>Date</th></tr></thead><tbody>{filtered.map((inquiry) => <tr key={inquiry.id} onClick={() => setSelected(inquiry)}><td><strong>{inquiry.name}</strong></td><td>{inquiry.email}<br />{inquiry.phone}</td><td>{inquiry.service}</td><td>{inquiry.message.length > 55 ? `${inquiry.message.slice(0, 55)}...` : inquiry.message}</td><td><span className={`admin-status admin-status--${inquiry.status}`}>{inquiry.status}</span></td><td>{new Date(inquiry.created_at).toLocaleString()}</td></tr>)}</tbody></table></div>}
    {selectedInquiry && <InquiryDrawer inquiry={selectedInquiry} onClose={closeSelected} onUpdated={updateSelected} />}
  </>;
};

export default AdminInquiries;