/**
 * Local dev: contact form uses Resend to send to CONTACT_RECIPIENT_EMAIL.
 * Run: node server/send-contact.cjs   (and npm run dev in another terminal)
 */
const http = require("http");
const fs = require("fs");
const path = require("path");

function loadEnv() {
  const env = {};
  const tryPath = (envPath) => {
    try {
      const content = fs.readFileSync(envPath, "utf8").replace(/^\uFEFF/, "").replace(/\r\n/g, "\n").replace(/\r/g, "\n");
      content.split("\n").forEach((line) => {
        const m = line.match(/^\s*([^#=]+)=(.*)$/);
        if (m) {
          const key = m[1].trim().replace(/\r/g, "");
          const val = m[2].trim().replace(/^["']|["']$/g, "");
          if (key && val !== undefined) env[key] = val;
        }
      });
    } catch (_) {}
  };
  tryPath(path.join(__dirname, "..", ".env"));
  tryPath(path.join(process.cwd(), ".env"));
  return env;
}

const env = loadEnv();
const RESEND_API_KEY = (env.RESEND_API_KEY || process.env.RESEND_API_KEY || "").trim();
const RECIPIENT = (env.CONTACT_RECIPIENT_EMAIL || process.env.CONTACT_RECIPIENT_EMAIL || "").trim();
const FROM_EMAIL = env.CONTACT_FROM_EMAIL || process.env.CONTACT_FROM_EMAIL || "Alpha Wave Solutions <onboarding@resend.dev>";

function escapeHtml(s) {
  if (typeof s !== "string") return "—";
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const server = http.createServer(async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.writeHead(204);
    res.end();
    return;
  }

  if (req.method !== "POST" || req.url !== "/api/send-contact") {
    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "Not found" }));
    return;
  }

  if (!RESEND_API_KEY || !RECIPIENT) {
    res.writeHead(500, { "Content-Type": "application/json" });
    res.end(
      JSON.stringify({
        error: "Set RESEND_API_KEY and CONTACT_RECIPIENT_EMAIL in .env",
      })
    );
    return;
  }

  let body = "";
  for await (const chunk of req) body += chunk;
  let payload;
  try {
    payload = JSON.parse(body);
  } catch {
    res.writeHead(400, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "Invalid JSON" }));
    return;
  }

  const { fullName, email, phone, message, requirements, customService } = payload;
  const requirementsList = Array.isArray(requirements) ? requirements : [];
  const servicesText =
    requirementsList.length > 0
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

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: FROM_EMAIL,
        to: [RECIPIENT],
        reply_to: email || undefined,
        subject: `Contact form: ${fullName || "Someone"}`,
        html,
      }),
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      const msg = data.message || data.error || "Failed to send email";
      res.writeHead(response.status, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: msg }));
      return;
    }

    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ success: true, id: data.id }));
  } catch (err) {
    res.writeHead(500, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: err.message || "Failed to send" }));
  }
});

const PORT = 3001;
server.listen(PORT, () => {
  console.log(`Contact API running at http://localhost:${PORT}/api/send-contact`);
});
