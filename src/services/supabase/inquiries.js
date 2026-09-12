import { supabase } from "../../lib/supabase";

const unavailable = () => ({ data: null, error: new Error("Supabase is not configured.") });

export const createInquiry = (inquiry) => {
  if (!supabase) return Promise.resolve(unavailable());
  const id = crypto.randomUUID();
  return supabase.from("inquiries").insert({ ...inquiry, id }).then(async (result) => {
    if (!result.error) {
      await supabase.functions.invoke("notify-new-inquiry", { body: { inquiryId: id } });
    }
    return { data: result.error ? null : { id }, error: result.error };
  });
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