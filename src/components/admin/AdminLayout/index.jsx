import { useEffect, useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { Bell, LayoutDashboard, LogOut, Menu, Settings, Users, X, MapPin, CheckCheck } from "lucide-react";
import { getSession, signOutAdmin } from "../../../services/supabase/auth";
import {
  getAdminNotification,
  listAdminNotifications,
  markAllNotificationsAsRead,
  markNotificationAsRead,
  subscribeToAdminNotifications,
} from "../../../services/supabase/notifications";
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
  const [notificationState, setNotificationState] = useState({ loading: true, error: "" });
  const [adminUserId, setAdminUserId] = useState(null);

  useEffect(() => {
    let mounted = true;
    let unsubscribe;

    const mergeNotifications = (rows) => {
      setNotifications((current) => {
        const byId = new Map(current.map((notification) => [notification.id, notification]));
        rows.forEach((notification) => byId.set(notification.id, { ...byId.get(notification.id), ...notification }));
        return [...byId.values()].sort((first, second) => new Date(second.created_at) - new Date(first.created_at));
      });
    };

    const loadNotifications = async (userId) => {
      const { data, error } = await listAdminNotifications(userId);
      if (!mounted) return;
      if (error) setNotificationState({ loading: false, error: error.message });
      else {
        mergeNotifications(data || []);
        setNotificationState({ loading: false, error: "" });
      }
    };

    const initialize = async () => {
      const { data, error } = await getSession();
      if (!mounted) return;
      const userId = data?.session?.user?.id;
      if (error || !userId) {
        setNotificationState({ loading: false, error: error?.message || "Unable to identify the signed-in admin." });
        return;
      }
      setAdminUserId(userId);
      unsubscribe = subscribeToAdminNotifications(userId, async ({ eventType, new: notification, old }) => {
        if (!mounted) return;
        if (eventType === "DELETE") {
          setNotifications((current) => current.filter((item) => item.id !== old.id));
          return;
        }
        if (eventType === "INSERT" && notification?.id) {
          const { data: hydrated, error: notificationError } = await getAdminNotification(userId, notification.id);
          if (!mounted) return;
          if (notificationError) setNotificationState((current) => ({ ...current, error: notificationError.message }));
          else mergeNotifications([hydrated]);
        } else if (notification?.id) mergeNotifications([notification]);
      }, () => loadNotifications(userId), (realtimeError) => {
        if (mounted) setNotificationState((current) => ({ ...current, error: realtimeError.message }));
      });
      await loadNotifications(userId);
    };

    initialize();

    return () => {
      mounted = false;
      unsubscribe?.();
    };
  }, []);

  const unreadCount = notifications.filter((notification) => !notification.is_read).length;

  const openNotification = async (event, notification) => {
    event.preventDefault();
    const { error } = await markNotificationAsRead(notification.id);
    if (error) {
      setNotificationState((current) => ({ ...current, error: error.message }));
      return;
    }
    setNotifications((current) => current.map((item) => item.id === notification.id ? { ...item, is_read: true } : item));
    setNotificationState((current) => ({ ...current, error: "" }));
    setNotificationsOpen(false);
    navigate(`/admin/inquiries?inquiry=${encodeURIComponent(notification.inquiry_id)}`);
  };

  const markAllRead = async () => {
    if (!adminUserId || unreadCount === 0) return;
    const { error } = await markAllNotificationsAsRead(adminUserId);
    if (error) {
      setNotificationState((current) => ({ ...current, error: error.message }));
      return;
    }
    setNotifications((current) => current.map((notification) => ({ ...notification, is_read: true })));
    setNotificationState((current) => ({ ...current, error: "" }));
  };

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
            <button type="button" className="admin-header__notifications" onClick={() => setNotificationsOpen((open) => !open)} aria-label={`${unreadCount} unread notifications`} aria-expanded={notificationsOpen}>
              <Bell size={20} />
              {unreadCount > 0 && <span>{unreadCount > 99 ? "99+" : unreadCount}</span>}
            </button>
            {notificationsOpen && <section className="admin-notification-panel" aria-label="Notifications">
              <div className="admin-notification-panel__header">
                <strong>Notifications</strong>
                <button type="button" onClick={markAllRead} disabled={unreadCount === 0}><CheckCheck size={14} />Mark all as read</button>
              </div>
              {notificationState.error && <p className="admin-error">{notificationState.error}</p>}
              {notificationState.loading ? <p className="admin-muted">Loading notifications...</p> : notifications.length === 0 ? <p className="admin-muted">No notifications yet.</p> : <div className="admin-notification-panel__list">
                {notifications.map((notification) => <NavLink className={notification.is_read ? "is-read" : "is-unread"} key={notification.id} to={`/admin/inquiries?inquiry=${encodeURIComponent(notification.inquiry_id)}`} onClick={(event) => openNotification(event, notification)}>
                  <span className="admin-notification-panel__title">{notification.title}<small>{notification.is_read ? "Read" : "Unread"}</small></span>
                  <b>{notification.inquiry?.name || "New contact"}</b>
                  {notification.inquiry?.email && <span>{notification.inquiry.email}</span>}
                  {notification.inquiry?.service && <span>Inquiry about {notification.inquiry.service}</span>}
                  <q>{notification.message}</q>
                  <time dateTime={notification.created_at}>{new Date(notification.created_at).toLocaleString()}</time>
                </NavLink>)}
              </div>}
            </section>}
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