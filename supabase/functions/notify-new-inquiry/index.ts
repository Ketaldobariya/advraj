import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

Deno.serve(async (request) => {
  if (request.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  try {
    const { inquiryId } = await request.json();
    const supabase = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    const { data: inquiry, error } = await supabase.from("inquiries").select("*").eq("id", inquiryId).single();
    if (error) throw error;

    const { data: contactInformation, error: contactError } = await supabase
      .from("contact_information")
      .select("email, inquiry_email")
      .limit(1)
      .maybeSingle();
    if (contactError) throw contactError;

    const adminEmail = contactInformation?.inquiry_email || contactInformation?.email;
    const resendApiKey = Deno.env.get("RESEND_API_KEY");
    const fromEmail = Deno.env.get("EMAIL_FROM");
    if (!adminEmail || !resendApiKey || !fromEmail) throw new Error("Email function secrets are not configured.");

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${resendApiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: fromEmail,
        to: [adminEmail],
        reply_to: inquiry.email,
        subject: `New Website Inquiry - ${inquiry.service}`,
        text: `New inquiry received from the consultancy website.\n\nName: ${inquiry.name}\nPhone: ${inquiry.phone}\nEmail: ${inquiry.email}\nService: ${inquiry.service}\nMessage: ${inquiry.message}\nSubmitted At: ${inquiry.created_at}`,
      }),
    });
    if (!response.ok) throw new Error(await response.text());

    return new Response(JSON.stringify({ sent: true }), { headers: { ...corsHeaders, "Content-Type": "application/json" } });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } });
  }
});