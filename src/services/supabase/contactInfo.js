import { supabase } from "../../lib/supabase";

const unavailable = () => ({ data: null, error: new Error("Supabase is not configured.") });

export const emptyWorkingHours = {
  monday_saturday: { start: "", end: "" },
  sunday: { start: "", end: "" },
};

export const normalizeContactInformation = (contact = {}) => ({
  ...contact,
  phone: contact.phone || "",
  phone_2: contact.phone_2 || "",
  email: contact.email || "",
  inquiry_email: contact.inquiry_email || contact.email || "",
  address: contact.address || "",
  working_hours: contact.working_hours || "",
  map_url: contact.map_url || "",
  working_hours_schedule: {
    monday_saturday: { ...emptyWorkingHours.monday_saturday, ...(contact.working_hours_schedule?.monday_saturday || {}) },
    sunday: { ...emptyWorkingHours.sunday, ...(contact.working_hours_schedule?.sunday || {}) },
  },
});

export const formatContactTime = (value) => {
  if (!value) return "";
  const [hours, minutes] = value.split(":").map(Number);
  const date = new Date(2000, 0, 1, hours, minutes);
  return date.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
};

export const getContactInformation = async () => {
  if (!supabase) return unavailable();
  const result = await supabase.from("contact_information").select("id, phone, phone_2, email, address, working_hours, working_hours_schedule, map_url, created_at, updated_at").limit(1).maybeSingle();
  return { ...result, data: result.data ? normalizeContactInformation(result.data) : result.data };
};

export const getAdminContactInformation = async () => {
  if (!supabase) return unavailable();
  const result = await supabase.from("contact_information").select("*").limit(1).maybeSingle();
  return { ...result, data: result.data ? normalizeContactInformation(result.data) : result.data };
};

export const saveContactInformation = async (contactInformation) => {
  if (!supabase) return unavailable();

  const normalized = normalizeContactInformation(contactInformation);
  const { data: existing, error: existingError } = await getAdminContactInformation();
  if (existingError) return { data: null, error: existingError };

  if (existing) {
    return supabase
      .from("contact_information")
      .update(normalized)
      .eq("id", existing.id)
      .select()
      .single();
  }

  return supabase.from("contact_information").insert(normalized).select().single();
};