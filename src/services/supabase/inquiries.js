import { supabase } from "../../lib/supabase";

const unavailable = () => ({ data: null, error: new Error("Supabase is not configured.") });

const getNotificationInvokeError = async (error) => {
  const response = error?.context;
  if (response && typeof response.clone === "function") {
    let message;
    try {
      const payload = await response.clone().json();
      message = payload?.error || payload?.message || "";
    } catch {
      try {
        message = await response.clone().text();
      } catch {
        return new Error(`Notification function failed (HTTP ${response.status}).`);
      }
    }
    return new Error(message || `Notification function failed (HTTP ${response.status}).`);
  }
  return error instanceof Error ? error : new Error(String(error));
};

export const createInquiry = async (inquiry) => {
  if (!supabase) return { ...unavailable(), notificationError: null };
  const id = crypto.randomUUID();
  const { error } = await supabase.from("inquiries").insert({ ...inquiry, id });
  if (error) return { data: null, error, notificationError: null };

  let notificationError = null;
  try {
    const { data, error: invokeError } = await supabase.functions.invoke("notify-new-inquiry", { body: { inquiryId: id } });
    if (invokeError) {
      notificationError = await getNotificationInvokeError(invokeError);
      console.error("Inquiry notification function invocation failed.", { inquiryId: id, message: notificationError.message });
    }
    else if (!data?.sent) notificationError = new Error(data?.message || "The notification email was not sent.");
  } catch (invokeError) {
    notificationError = invokeError instanceof Error ? invokeError : new Error(String(invokeError));
  }

  return { data: { id }, error: null, notificationError };
};

export const listInquiries = async () => {
  if (!supabase) return unavailable();
  return supabase.from("inquiries").select("*").order("created_at", { ascending: false });
};

export const updateInquiryStatus = (id, status) => {
  if (!supabase) return Promise.resolve(unavailable());
  return supabase.from("inquiries").update({ status }).eq("id", id).select().single();
};

export const subscribeToNewInquiries = (onInsert) => {
  if (!supabase) return null;

  const channel = supabase
    .channel(`inquiries-inserts-${crypto.randomUUID()}`)
    .on("postgres_changes", { event: "INSERT", schema: "public", table: "inquiries" }, onInsert)
    .subscribe();

  return () => supabase.removeChannel(channel);
};