import { useEffect, useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { Bell, LayoutDashboard, LogOut, Menu, Settings, Users, X, MapPin } from "lucide-react";
import { signOutAdmin } from "../../../services/supabase/auth";
import { listInquiries, subscribeToNewInquiries } from "../../../services/supabase/inquiries";
import "./AdminLayout.scss";
import "../../../pages/admin/admin.scss";

const adminLinks = [
  { label: "Dashboard", to: "/admin", icon: LayoutDashboard, end: true },
  { label: "Inquiries", to: "/admin/inquiries", icon: Users },
  { label: "Contact Information", to: "/admin/contact-info", icon: MapPin },
  { label: "Settings", to: "/admin/settings", icon: Settings },
];

const AdminLayout = () => {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  useEffect(() => {
    let mounted = true;

    listInquiries().then(({ data }) => {
      if (mounted) setNotifications((data || []).filter((inquiry) => inquiry.status === "new").slice(0, 10));
    });

    const unsubscribe = subscribeToNewInquiries(({ new: inquiry }) => {
      if (mounted) setNotifications((current) => [inquiry, ...current].slice(0, 10));
    });

    return () => {
      mounted = false;
      unsubscribe?.();
    };
  }, []);

  const logout = async () => {
    await signOutAdmin();
    navigate("/admin/login", { replace: true });
  };

  return (
    <div className="admin-shell">
      <aside className={`admin-sidebar ${sidebarOpen ? "admin-sidebar--open" : ""}`}>
        <div className="admin-sidebar__brand">
          <span>RD</span>
          <div>
            <strong>Admin Panel</strong>
            <small>Raj Dobariya</small>
          </div>
          <button type="button" className="admin-sidebar__close" onClick={() => setSidebarOpen(false)} aria-label="Close navigation">
            <X size={20} />
          </button>
        </div>
        <nav className="admin-sidebar__nav">
          {adminLinks.map(({ label, to, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} onClick={() => setSidebarOpen(false)}>
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>
        <button type="button" className="admin-sidebar__logout" onClick={logout}>
          <LogOut size={18} />
          Logout
        </button>
      </aside>

      {sidebarOpen && <button type="button" className="admin-sidebar__overlay" onClick={() => setSidebarOpen(false)} aria-label="Close navigation" />}

      <div className="admin-main">
        <header className="admin-header">
          <button type="button" className="admin-header__menu" onClick={() => setSidebarOpen(true)} aria-label="Open navigation">
            <Menu size={22} />
          </button>
          <div>
            <p>Consultancy administration</p>
            <h1>Professional workspace</h1>
          </div>
          <div className="admin-header__actions">
            <button type="button" className="admin-header__notifications" onClick={() => setNotificationsOpen((open) => !open)} aria-label={`${notifications.length} new inquiries`}>
              <Bell size={20} />
              {notifications.length > 0 && <span>{notifications.length}</span>}
            </button>
            {notificationsOpen && <div className="admin-notification-panel"><strong>New inquiries</strong>{notifications.length === 0 ? <p className="admin-muted">No new inquiries.</p> : notifications.slice(0, 5).map((inquiry) => <NavLink key={inquiry.id} to="/admin/inquiries" onClick={() => setNotificationsOpen(false)}><b>{inquiry.name}</b> submitted a {inquiry.service} inquiry.<small>{new Date(inquiry.created_at).toLocaleString()}</small></NavLink>)}</div>}
            <button type="button" className="admin-header__logout" onClick={logout} aria-label="Log out">
              <LogOut size={18} />
            </button>
          </div>
        </header>
        <main className="admin-content"><Outlet /></main>
      </div>
    </div>
  );
};

export default AdminLayout;