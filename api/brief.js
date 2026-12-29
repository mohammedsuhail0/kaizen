import nodemailer from "nodemailer";

const mailbox = "mdsuhailtab.1@gmail.com";
const attempts = new Map();

function limited(ip) {
  const now = Date.now();
  const recent = (attempts.get(ip) ?? []).filter(t => now - t < 60000);
  if (recent.length >= 4) return true;
  if (attempts.size >= 2048) attempts.delete(attempts.keys().next().value);
  attempts.set(ip, [...recent, now]);
  return false;
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  const fail = status => res.status(status).json({ ok: false });
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return fail(405);
  }
  if (req.headers.origin !== "https://kaizen-agency.vercel.app") return fail(403);
  if (!req.headers["content-type"]?.startsWith("application/json")) return fail(415);
  if (Number(req.headers["content-length"]) > 30000) return fail(413);
  const body = req.body;
  if (!body || typeof body !== "object" || body.companyUrl) return fail(400);
  const field = key => typeof body[key] === "string" ? body[key].trim() : "";
  const name = field("name"), email = field("email"), phone = field("phone");
  const plan = field("plan"), notes = field("notes");
  if (!name || name.length > 100 || !phone || phone.length > 30 ||
    !/^\+?[0-9 ().-]+$/.test(phone) || !/^[0-9]{7,15}$/.test(phone.replace(/\D/g, "")) ||
    plan.length > 120 || notes.length > 4000 || email.length > 254 ||
    (email && !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email)) ||
    /[\r\n\0]/.test(name + phone + plan + email)) return fail(400);

  if (limited(req.headers["x-vercel-forwarded-for"] || req.headers["x-real-ip"] || "unknown")) {
    res.setHeader("Retry-After", "60");
    return fail(429);
  }
  const pass = process.env.KAIZEN_GMAIL_APP_PASSWORD?.replace(/\s/g, "");
  if (!pass) return fail(503);
  const transport = nodemailer.createTransport({
    host: "smtp.gmail.com", port: 465, secure: true,
    auth: { user: mailbox, pass },
    connectionTimeout: 9000, greetingTimeout: 9000, socketTimeout: 15000,
    disableFileAccess: true, disableUrlAccess: true,
  });
  try {
    const info = await transport.sendMail({
      from: { name: "KAIZEN Labs Website", address: mailbox },
      to: mailbox,
      replyTo: email ? { name, address: email } : undefined,
      subject: "KAIZEN Labs | Start a build — " + (plan || "General enquiry"),
      text: [
        "New project enquiry", "",
        "Name: " + name, "Email: " + (email || "Not provided"), "Phone: " + phone,
        "Plan: " + (plan || "General enquiry"),
        "Submitted: " + new Date().toISOString(), "",
        "Project details", notes || "No notes provided",
      ].join("\n"),
    });
    if (!info.accepted.length) return fail(502);
    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error("Brief delivery failed", error.code, error.responseCode);
    return fail(502);
  }
}
