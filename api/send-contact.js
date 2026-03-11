/**
 * Contact form → Resend → your email.
 * Set env: RESEND_API_KEY, CONTACT_RECIPIENT_EMAIL (e.g. your@gmail.com)
 */
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const recipient = process.env.CONTACT_RECIPIENT_EMAIL;
  const fromEmail = process.env.CONTACT_FROM_EMAIL || "Alpha Wave Solutions <onboarding@resend.dev>";

  if (!apiKey || !recipient) {
    return res.status(500).json({
      error: `Server misconfiguration: RESEND_API_KEY is ${apiKey ? "set" : "missing"}, CONTACT_RECIPIENT_EMAIL is ${
        recipient ? "set" : "missing"
      }`,
    });
  }

  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};
    const { fullName, email, phone, message, requirements, customService } = body;

    const requirementsList = Array.isArray(requirements) ? requirements : [];
    const servicesText = requirementsList.length
      ? requirementsList.join(", ") + (customService ? ` | Other: ${customService}` : "")
      : customService || "—";

    const html = `
      <h2>New contact form submission</h2>
      <p><strong>Name:</strong> ${escapeHtml(fullName || "—")}</p>
      <p><strong>Email:</strong> ${escapeHtml(email || "—")}</p>
      <p><strong>Phone:</strong> ${escapeHtml(phone || "—")}</p>
      <p><strong>Services:</strong> ${escapeHtml(servicesText)}</p>
      <p><strong>Message:</strong></p>
      <p>${escapeHtml(message || "—").replace(/\n/g, "<br>")}</p>
    `;

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [recipient],
        reply_to: email || undefined,
        subject: `Contact form: ${fullName || "Someone"}`,
        html,
      }),
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      const msg = data.message || data.error || "Failed to send email";
      return res.status(response.status).json({ error: msg });
    }

    return res.status(200).json({ success: true, id: data.id });
  } catch (err) {
    return res.status(500).json({ error: err.message || "Failed to send" });
  }
}

function escapeHtml(s) {
  if (typeof s !== "string") return "—";
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
