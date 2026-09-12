import { useEffect, useState } from "react";
import { Copy, Mail, Phone, X } from "lucide-react";
import { updateInquiryStatus } from "../../services/supabase/inquiries";

const InquiryDrawer = ({ inquiry, onClose, onUpdated }) => {
  const [status, setStatus] = useState(inquiry.status);
  const [error, setError] = useState("");

  useEffect(() => {
    if (inquiry.status !== "new") return;
    updateInquiryStatus(inquiry.id, "read").then(({ data, error: updateError }) => {
      if (updateError) setError(updateError.message);
      else { setStatus("read"); onUpdated(data); }
    });
  }, [inquiry.id, inquiry.status, onUpdated]);

  const saveStatus = async (nextStatus) => {
    setStatus(nextStatus);
    const { data, error: updateError } = await updateInquiryStatus(inquiry.id, nextStatus);
    if (updateError) setError(updateError.message);
    else onUpdated(data);
  };

  const copy = (value) => navigator.clipboard?.writeText(value);

  return (
    <>
      <button type="button" className="admin-drawer-backdrop" onClick={onClose} aria-label="Close inquiry details" />
      <aside className="admin-drawer" aria-label="Inquiry details">
        <div className="admin-drawer__header">
          <div><span className={`admin-status admin-status--${status}`}>{status}</span><h2>{inquiry.name}</h2></div>
          <button type="button" className="admin-drawer__close" onClick={onClose} aria-label="Close"><X size={22} /></button>
        </div>
        <div className="admin-drawer__content">
          <div className="admin-detail"><div className="admin-detail__label">Service</div><div className="admin-detail__value">{inquiry.service}</div></div>
          <div className="admin-detail"><div className="admin-detail__label">Phone</div><div className="admin-detail__value">{inquiry.phone}</div></div>
          <div className="admin-detail"><div className="admin-detail__label">Email</div><div className="admin-detail__value">{inquiry.email}</div></div>
          <div className="admin-detail"><div className="admin-detail__label">Submitted</div><div className="admin-detail__value">{new Date(inquiry.created_at).toLocaleString()}</div></div>
          <div className="admin-detail"><div className="admin-detail__label">Requirement</div><div className="admin-detail__value">{inquiry.message}</div></div>
          <label className="admin-form"><span>Status</span><select value={status} onChange={(event) => saveStatus(event.target.value)}><option value="new">New</option><option value="read">Read</option><option value="contacted">Contacted</option><option value="closed">Closed</option></select></label>
          {error && <p className="admin-error">{error}</p>}
        </div>
        <div className="admin-drawer__actions">
          <a className="admin-button" href={`tel:${inquiry.phone}`}><Phone size={16} />Call</a>
          <a className="admin-button admin-button--secondary" href={`mailto:${inquiry.email}`}><Mail size={16} />Email</a>
          <button className="admin-button admin-button--secondary" type="button" onClick={() => copy(inquiry.phone)}><Copy size={16} />Copy phone</button>
          <button className="admin-button admin-button--secondary" type="button" onClick={() => copy(inquiry.email)}><Copy size={16} />Copy email</button>
          <button className="admin-button admin-button--secondary" type="button" onClick={onClose}>Close</button>
        </div>
      </aside>
    </>
  );
};

export default InquiryDrawer;