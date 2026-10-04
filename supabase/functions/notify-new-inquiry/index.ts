import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const escapeHtml = (value: unknown) => String(value ?? "")
  .replace(/&/g, "&amp;")
  .replace(/</g, "&lt;")
  .replace(/>/g, "&gt;")
  .replace(/"/g, "&quot;")
  .replace(/'/g, "&#039;");

const messageToHtml = (value: unknown) => escapeHtml(value).replace(/\r?\n/g, "<br>");

Deno.serve(async (request) => {
  if (request.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  let inquiryId = "unknown";
  let recipientEmail: string | undefined;
  let senderEmail: string | undefined;

  try {
    const payload = await request.json();
    inquiryId = payload?.inquiryId;
    if (typeof inquiryId !== "string" || !inquiryId) throw new Error("A valid inquiry ID is required.");

    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || Deno.env.get("SERVICE_ROLE_KEY");
    if (!supabaseUrl || !serviceRoleKey) throw new Error("Supabase Edge Function secrets are not configured.");

    const supabase = createClient(supabaseUrl, serviceRoleKey);
    const { data: inquiry, error } = await supabase.from("inquiries").select("*").eq("id", inquiryId).single();
    if (error) throw error;

    const { data: contactInformation, error: contactError } = await supabase
      .from("contact_information")
      .select("email, inquiry_email")
      .limit(1)
      .maybeSingle();
    if (contactError) throw contactError;

    recipientEmail = contactInformation?.inquiry_email?.trim();
    if (!recipientEmail) {
      console.error("Inquiry notification has no configured recipient.", { inquiryId });
      return new Response(JSON.stringify({
        sent: false,
        message: "Inquiry email recipient is not configured. The inquiry was saved, but no notification email was sent.",
      }), { headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(recipientEmail)) {
      console.error("Inquiry notification recipient is invalid.", { inquiryId, recipient: recipientEmail });
      return new Response(JSON.stringify({
        sent: false,
        message: "The configured inquiry email recipient is invalid. The inquiry was saved, but no notification email was sent.",
      }), { headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }

    const brevoApiKey = Deno.env.get("BREVO_API_KEY");
    if (!brevoApiKey) throw new Error("BREVO_API_KEY Edge Function secret is not configured.");
    senderEmail = Deno.env.get("EMAIL_FROM")?.trim();
    if (!senderEmail) throw new Error("EMAIL_FROM Edge Function secret is not configured.");

    console.info("Sending inquiry notification with Brevo.", {
      inquiryId,
      recipient: recipientEmail,
      sender: senderEmail,
    });

    const name = escapeHtml(inquiry.name);
    const phone = escapeHtml(inquiry.phone);
    const email = escapeHtml(inquiry.email);
    const service = escapeHtml(inquiry.service);
    const message = messageToHtml(inquiry.message);
    const submittedAt = escapeHtml(new Date(inquiry.created_at).toLocaleString("en-US", {
      dateStyle: "medium",
      timeStyle: "short",
      timeZone: "UTC",
    }));
    const replySubject = encodeURIComponent("Re: Your Website Inquiry");
    const replyEmail = encodeURIComponent(String(inquiry.email));
    const subject = `New Website Inquiry - ${inquiry.service}`;
    const htmlBody = `
<!doctype html>
<html lang="en">
  <head>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
    <title>New Website Inquiry</title>
  </head>
  <body style="margin:0;padding:0;background:#f8f7f3;color:#172b49;font-family:Arial,Helvetica,sans-serif;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:#f8f7f3;">
      <tr>
        <td align="center" style="padding:32px 16px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:640px;background:#ffffff;">
            <tr>
              <td style="padding:30px 36px;background:#172b49;border-bottom:3px solid #b18a52;">
                <div style="display:inline-block;width:42px;height:42px;border:1px solid #b18a52;color:#d9b875;font-family:Georgia,serif;font-size:16px;font-weight:bold;line-height:42px;text-align:center;">RD</div>
                <div style="margin-top:16px;color:#ffffff;font-family:Georgia,serif;font-size:24px;line-height:1.2;">Adv Raj Dobariya</div>
                <div style="margin-top:5px;color:#d9b875;font-size:11px;letter-spacing:2px;text-transform:uppercase;">Tax Advocate</div>
              </td>
            </tr>
            <tr>
              <td style="padding:38px 36px 12px;">
                <div style="display:inline-block;padding:7px 10px;background:#f5ead6;color:#946d2e;font-size:10px;font-weight:bold;letter-spacing:1.5px;text-transform:uppercase;">New Website Inquiry</div>
                <h1 style="margin:18px 0 10px;color:#172b49;font-family:Georgia,serif;font-size:30px;font-weight:normal;line-height:1.2;">New Consultation Request</h1>
                <p style="margin:0;color:#6f716f;font-size:15px;line-height:1.6;">A new inquiry has been submitted through your website.</p>
              </td>
            </tr>
            <tr>
              <td style="padding:20px 36px;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border:1px solid #e6e2da;background:#fcfbf8;">
                  <tr><td style="padding:16px 18px;border-bottom:1px solid #e6e2da;"><div style="color:#b18a52;font-size:10px;font-weight:bold;letter-spacing:1.2px;text-transform:uppercase;">Name</div><div style="margin-top:5px;color:#172b49;font-size:16px;">${name}</div></td></tr>
                  <tr><td style="padding:16px 18px;border-bottom:1px solid #e6e2da;"><div style="color:#b18a52;font-size:10px;font-weight:bold;letter-spacing:1.2px;text-transform:uppercase;">Phone</div><div style="margin-top:5px;color:#172b49;font-size:16px;">${phone}</div></td></tr>
                  <tr><td style="padding:16px 18px;border-bottom:1px solid #e6e2da;"><div style="color:#b18a52;font-size:10px;font-weight:bold;letter-spacing:1.2px;text-transform:uppercase;">Email</div><div style="margin-top:5px;color:#172b49;font-size:16px;word-break:break-word;">${email}</div></td></tr>
                  <tr><td style="padding:16px 18px;border-bottom:1px solid #e6e2da;"><div style="color:#b18a52;font-size:10px;font-weight:bold;letter-spacing:1.2px;text-transform:uppercase;">Service</div><div style="margin-top:5px;color:#172b49;font-size:16px;">${service}</div></td></tr>
                  <tr><td style="padding:16px 18px;"><div style="color:#b18a52;font-size:10px;font-weight:bold;letter-spacing:1.2px;text-transform:uppercase;">Submitted At</div><div style="margin-top:5px;color:#172b49;font-size:16px;">${submittedAt} UTC</div></td></tr>
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:12px 36px 28px;">
                <h2 style="margin:0 0 12px;color:#172b49;font-family:Georgia,serif;font-size:21px;font-weight:normal;">Message</h2>
                <div style="padding:20px;border:1px solid #e6e2da;background:#ffffff;color:#4f555b;font-size:15px;line-height:1.7;word-break:break-word;">${message}</div>
              </td>
            </tr>
            <tr>
              <td align="center" style="padding:4px 36px 40px;">
                <a href="mailto:${replyEmail}?subject=${replySubject}" style="display:inline-block;padding:14px 24px;background:#b18a52;color:#ffffff;font-size:13px;font-weight:bold;text-decoration:none;">Reply to Client</a>
              </td>
            </tr>
            <tr>
              <td style="padding:24px 36px;background:#172b49;text-align:center;">
                <div style="color:#ffffff;font-family:Georgia,serif;font-size:17px;">Adv Raj Dobariya</div>
                <div style="margin-top:5px;color:#d9b875;font-size:10px;letter-spacing:1.5px;text-transform:uppercase;">Tax Advocate</div>
                <div style="margin-top:14px;color:#aeb8c4;font-size:11px;line-height:1.5;">This notification was generated from your website inquiry form.</div>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
    const plainTextFallback = `New Website Inquiry - ${inquiry.service}\n\nNew consultation request received from the website.\n\nName: ${inquiry.name}\nPhone: ${inquiry.phone}\nEmail: ${inquiry.email}\nService: ${inquiry.service}\nSubmitted At: ${inquiry.created_at}\n\nMessage:\n${inquiry.message}\n\nReply to Client: mailto:${inquiry.email}?subject=${replySubject}`;

    const response = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: { "api-key": brevoApiKey, "Content-Type": "application/json" },
      body: JSON.stringify({
        sender: { email: senderEmail },
        to: [{ email: recipientEmail }],
        replyTo: { email: inquiry.email },
        subject,
        htmlContent: htmlBody,
        textContent: plainTextFallback,
      }),
    });
    if (!response.ok) {
      const responseBody = await response.text();
      let providerMessage = responseBody;
      try {
        const providerError = JSON.parse(responseBody);
        providerMessage = providerError.message || providerError.code || responseBody;
      } catch {
        providerMessage = responseBody;
      }
      console.error("Brevo rejected the inquiry notification.", {
        inquiryId,
        recipient: recipientEmail,
        sender: senderEmail,
        status: response.status,
        responseBody,
      });
      throw new Error(`Brevo rejected the notification (HTTP ${response.status}): ${providerMessage || "No error details returned."}`);
    }

    console.info("Brevo accepted the inquiry notification.", {
      inquiryId,
      recipient: recipientEmail,
      sender: senderEmail,
      status: response.status,
    });
    return new Response(JSON.stringify({ sent: true }), { headers: { ...corsHeaders, "Content-Type": "application/json" } });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown notification error.";
    console.error("Inquiry notification function failed.", {
      inquiryId,
      recipient: recipientEmail || null,
      sender: senderEmail || null,
      message,
    });
    return new Response(JSON.stringify({ error: message }), { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } });
  }
});