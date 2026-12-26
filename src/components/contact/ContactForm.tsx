"use client";

import { useState } from "react";

const TYPES = ["Product / UX design", "Website design & development", "AI agents & automation", "Motion graphics & video", "Something else"];
const BUDGETS = ["Under $1,000", "$1,000 – $3,000", "$3,000 – $8,000", "$8,000+", "Not sure yet"];

type Errors = Partial<Record<"name" | "email" | "type" | "details", string>>;
type State = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "fallback"; mailto: string } | { kind: "error"; message: string };

export default function ContactForm({ email }: { email: string }) {
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<State>({ kind: "idle" });

  const validate = (f: FormData) => {
    const e: Errors = {};
    const name = String(f.get("name") || "").trim();
    const mail = String(f.get("email") || "").trim();
    const details = String(f.get("details") || "").trim();
    if (name.length < 2) e.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail)) e.email = "Please enter a valid email address.";
    if (!f.get("type")) e.type = "Please choose at least one project type.";
    if (details.length < 20) e.details = "Please tell me a little more (at least 20 characters).";
    return e;
  };

  const onSubmit = async (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const form = ev.currentTarget;
    const f = new FormData(form);
    const e = validate(f);
    setErrors(e);
    if (Object.keys(e).length) {
      form.querySelector<HTMLElement>(`[name="${Object.keys(e)[0]}"]`)?.focus();
      return;
    }
    const data = Object.fromEntries(f.entries()) as Record<string, string>;
    data.type = f.getAll("type").join(", "); // several can be ticked
    const body = `Name: ${data.name}\nEmail: ${data.email}\nProject type: ${data.type}\nBudget: ${data.budget || "—"}\n\n${data.details}`;
    const mailto = `mailto:${email}?subject=${encodeURIComponent(`Project enquiry: ${data.type}`)}&body=${encodeURIComponent(body)}`;
    setState({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (res.ok) {
        setState({ kind: "sent" });
        form.reset();
      } else if (res.status === 501 || res.status === 404 || res.status === 405) {
        // Email service not configured yet: hand off to the visitor's mail app.
        setState({ kind: "fallback", mailto });
        window.location.href = mailto;
      } else {
        const j = await res.json().catch(() => ({}));
        setState({ kind: "error", message: j.error || "Something went wrong sending your message." });
      }
    } catch {
      setState({ kind: "fallback", mailto });
    }
  };

  if (state.kind === "sent") {
    return (
      <div className="rounded-[14px] border border-line p-10" role="status">
        <p className="t-h2">Thanks, message received.</p>
        <p className="mt-4 text-fg-2">I&apos;ll get back to you by email. For anything urgent, WhatsApp is fastest.</p>
      </div>
    );
  }

  const field = "mt-2 w-full rounded-[10px] border bg-bg-2 px-4 py-3.5 text-base text-fg placeholder:text-fg-3 transition-colors focus:border-fg focus:outline-none";
  const err = (k: keyof Errors) =>
    errors[k] ? (
      <p id={`${k}-err`} className="mt-2 text-sm text-[#ff8a8a]">
        {errors[k]}
      </p>
    ) : null;

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm text-fg-2">Name</span>
          <input name="name" autoComplete="name" className={`${field} ${errors.name ? "border-[#ff8a8a]" : "border-line-strong"}`} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-err" : undefined} />
          {err("name")}
        </label>
        <label className="block">
          <span className="text-sm text-fg-2">Email</span>
          <input name="email" type="email" autoComplete="email" className={`${field} ${errors.email ? "border-[#ff8a8a]" : "border-line-strong"}`} aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-err" : undefined} />
          {err("email")}
        </label>
      </div>

      <fieldset>
        <legend className="text-sm text-fg-2">Project type <span className="text-fg-3">(choose one or more)</span></legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {TYPES.map((t) => (
            <label key={t} className="group cursor-pointer">
              <input type="checkbox" name="type" value={t} onChange={() => setErrors((x) => ({ ...x, type: undefined }))} className="peer sr-only" aria-describedby={errors.type ? "type-err" : undefined} />
              <span className="block rounded-full border border-line-strong px-4 py-2.5 text-sm text-fg-2 transition-colors peer-checked:border-fg peer-checked:bg-fg peer-checked:text-bg peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-blue-hi hover:border-fg">
                <span aria-hidden className="mr-1.5 hidden group-has-checked:inline">✓</span>
                {t}
              </span>
            </label>
          ))}
        </div>
        {err("type")}
      </fieldset>

      <label className="block">
        <span className="text-sm text-fg-2">Budget range (optional)</span>
        <span className="relative block">
        <select name="budget" defaultValue="" className={`${field} cursor-pointer appearance-none border-line-strong pr-14`}>
          <option value="">Select a range</option>
          {BUDGETS.map((b) => (
            <option key={b}>{b}</option>
          ))}
        </select>
          {/* own arrow, with room around it: the browser's sits right on the edge */}
          <svg viewBox="0 0 24 24" className="pointer-events-none absolute right-5 bottom-[1.1rem] h-5 w-5 fill-none stroke-fg-2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="m6 9 6 6 6-6" />
          </svg>
        </span>
      </label>

      <label className="block">
        <span className="text-sm text-fg-2">Project details</span>
        <textarea name="details" rows={6} placeholder="What are you building, who is it for, and when do you need it?" className={`${field} resize-y ${errors.details ? "border-[#ff8a8a]" : "border-line-strong"}`} aria-invalid={!!errors.details} aria-describedby={errors.details ? "details-err" : undefined} />
        {err("details")}
      </label>

      {/* Honeypot */}
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" className="btn btn-primary" disabled={state.kind === "sending"}>
          {state.kind === "sending" ? "Sending…" : "Send message"} <span aria-hidden>→</span>
        </button>
        <p className="text-sm text-fg-3">Or email me directly at {email}</p>
      </div>

      <div aria-live="polite">
        {state.kind === "fallback" && (
          <p className="rounded-[10px] border border-line-strong p-4 text-sm text-fg-2">
            Your email app should have opened with the message filled in. If it didn&apos;t,{" "}
            <a href={state.mailto} className="link-u text-fg">
              open it here
            </a>{" "}
            or write to {email}.
          </p>
        )}
        {state.kind === "error" && <p className="text-sm text-[#ff8a8a]">{state.message} Please email {email} instead.</p>}
      </div>
    </form>
  );
}
