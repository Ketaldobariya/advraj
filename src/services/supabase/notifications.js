import { supabase } from "../../lib/supabase";

const unavailable = () => ({ data: null, error: new Error("Supabase is not configured.") });

const notificationFields = "id, admin_user_id, inquiry_id, type, title, message, is_read, created_at, inquiry:inquiries(name, email, service)";

export const listAdminNotifications = async (adminUserId) => {
  if (!supabase) return unavailable();
  return supabase
    .from("notifications")
    .select(notificationFields)
    .eq("admin_user_id", adminUserId)
    .order("created_at", { ascending: false });
};

export const getAdminNotification = async (adminUserId, notificationId) => {
  if (!supabase) return unavailable();
  return supabase
    .from("notifications")
    .select(notificationFields)
    .eq("admin_user_id", adminUserId)
    .eq("id", notificationId)
    .single();
};

export const markNotificationAsRead = async (notificationId) => {
  if (!supabase) return unavailable();
  return supabase
    .from("notifications")
    .update({ is_read: true })
    .eq("id", notificationId)
    .select("id, is_read")
    .single();
};

export const markAllNotificationsAsRead = async (adminUserId) => {
  if (!supabase) return unavailable();
  return supabase
    .from("notifications")
    .update({ is_read: true })
    .eq("admin_user_id", adminUserId)
    .eq("is_read", false)
    .select("id, is_read");
};

export const subscribeToAdminNotifications = (adminUserId, onChange, onSubscribed, onError) => {
  if (!supabase) return null;

  const channel = supabase
    .channel(`admin-notifications-${adminUserId}-${crypto.randomUUID()}`)
    .on(
      "postgres_changes",
      {
        event: "*",
        schema: "public",
        table: "notifications",
        filter: `admin_user_id=eq.${adminUserId}`,
      },
      onChange,
    )
    .subscribe((status) => {
      if (status === "SUBSCRIBED") onSubscribed?.();
      else if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") {
        onError?.(new Error(`Notification realtime connection ${status === "TIMED_OUT" ? "timed out" : "failed"}.`));
      }
    });

  return () => supabase.removeChannel(channel);
};
