import { supabase } from "../../lib/supabase";

export const getSession = async () => {
  if (!supabase) return { session: null, error: new Error("Supabase is not configured.") };
  return supabase.auth.getSession();
};

export const signInAdmin = (email, password) => {
  if (!supabase) return Promise.resolve({ data: null, error: new Error("Supabase is not configured.") });
  return supabase.auth.signInWithPassword({ email, password });
};

export const signOutAdmin = () => supabase?.auth.signOut();

export const changePassword = async (currentPassword, password) => {
  if (!supabase) return { data: null, error: new Error("Supabase is not configured.") };

  const { data: userData, error: userError } = await supabase.auth.getUser();
  if (userError || !userData.user?.email) return { data: null, error: userError || new Error("Unable to identify the current admin.") };

  const { error: reauthenticationError } = await supabase.auth.signInWithPassword({ email: userData.user.email, password: currentPassword });
  if (reauthenticationError) return { data: null, error: new Error("Current password is incorrect.") };

  return supabase.auth.updateUser({ password });
};

export const isCurrentUserAdmin = async () => {
  if (!supabase) return { isAdmin: false, error: new Error("Supabase is not configured.") };

  const { data, error } = await supabase.rpc("is_admin");
  return { isAdmin: Boolean(data), error };
};