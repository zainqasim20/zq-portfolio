// Contact form endpoint. Sends through Resend when RESEND_API_KEY is set.
// Without it, returns 501 so the form falls back to the visitor's email app.
// Never pretends a message was sent.
const TO = process.env.CONTACT_TO_EMAIL || "zain6400qasim@gmail.com";
const FROM = process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>";

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  let data: Record<string, string>;
  try {
    data = await req.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }
  if (data.company) return Response.json({ ok: true }); // honeypot: quietly drop bots

  const name = String(data.name || "").trim().slice(0, 120);
  const email = String(data.email || "").trim().slice(0, 200);
  const type = String(data.type || "").trim().slice(0, 120);
  const budget = String(data.budget || "").trim().slice(0, 60);
  const details = String(data.details || "").trim().slice(0, 5000);
  if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || !type || details.length < 20) {
    return Response.json({ error: "Please check the form fields." }, { status: 422 });
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) return Response.json({ error: "Email service not configured." }, { status: 501 });

  const html = `<h2>New project enquiry</h2>
<p><b>Name:</b> ${esc(name)}<br><b>Email:</b> ${esc(email)}<br><b>Type:</b> ${esc(type)}<br><b>Budget:</b> ${esc(budget || "—")}</p>
<p style="white-space:pre-wrap">${esc(details)}</p>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: FROM, to: [TO], reply_to: email, subject: `Portfolio enquiry: ${type} — ${name}`, html }),
  });
  if (!res.ok) return Response.json({ error: "The email service rejected the message." }, { status: 502 });
  return Response.json({ ok: true });
}
