"use client";

import { FormEvent, useState } from "react";
import { AlertCircle, ArrowUpRight, Check, LoaderCircle, Mail, MapPin, Phone } from "lucide-react";
import { SocialGlyph } from "@/components/brand/SocialGlyph";
import { TimeZoneHelper } from "@/components/TimeZoneHelper";

type Social = { name: string; url: string; icon?: string | null };

export function ContactSection({
  email,
  phone,
  location,
  whatsapp,
  social,
  standalone = false,
}: {
  email?: string | null;
  phone?: string | null;
  location?: string | null;
  whatsapp?: string | null;
  social: Social[];
  standalone?: boolean;
}) {
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const Heading = standalone ? "h1" : "h2";
  const FormHeading = standalone ? "h2" : "h3";
  const waDigits = (whatsapp || phone || "").replace(/[^\d]/g, "");
  const waHref = waDigits
    ? `https://wa.me/${waDigits}?text=${encodeURIComponent("Hi Zain — I’d like to discuss a project with ZainCodes.")}`
    : null;

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    const formElement = e.currentTarget;
    const form = new FormData(formElement);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.get("name"),
          email: form.get("email"),
          platform: form.get("platform"),
          message: form.get("message"),
          website: form.get("website"),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setMsg({ type: "err", text: data.error?.message || "Could not send your message. Please try again." });
        return;
      }
      setMsg({
        type: "ok",
        text: "Thanks — your message is in. I’ll get back to you soon.",
      });
      formElement.reset();
    } catch {
      setMsg({ type: "err", text: "Network error. Please try again." });
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="home-section contact-section" id="contact" aria-labelledby="contact-title">
      <div className="container contact-shell">
        <div className="contact-intro">
          <p className="mono-label">Contact</p>
          <Heading id="contact-title">{standalone ? "Let's build something worth shipping" : "Tell me what you’re building"}</Heading>
          <p className="contact-lede">
            I work remotely with teams worldwide. Tell me what you need built, who it serves, and when you want to start. You can also reach me by email or WhatsApp.
          </p>

          <div className="contact-direct">
            {email ? (
              <a className="contact-direct-link" href={`mailto:${email}`}>
                <span><Mail size={16} strokeWidth={1.8} aria-hidden /> Email</span>
                <strong>{email}</strong>
              </a>
            ) : null}
            {waHref ? (
              <a className="contact-direct-link" href={waHref} target="_blank" rel="noopener noreferrer">
                <span><Phone size={16} strokeWidth={1.8} aria-hidden /> WhatsApp</span>
                <strong>{whatsapp || phone}</strong>
              </a>
            ) : null}
            {location ? (
              <div className="contact-direct-link static">
                <span><MapPin size={16} strokeWidth={1.8} aria-hidden /> Based in</span>
                <strong>{location}</strong>
              </div>
            ) : null}
          </div>

          {social.length ? (
            <div className="contact-social">
              {social.filter((s) => /^https?:\/\//i.test(s.url)).map((s) => (
                <a
                  key={s.url}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-social-btn"
                  aria-label={s.name}
                >
                  <SocialGlyph name={s.name} size={16} /><span>{s.name}</span>
                </a>
              ))}
            </div>
          ) : null}
          <TimeZoneHelper />
        </div>

        <form className="contact-form tw:grid tw:self-start tw:gap-4" aria-labelledby="inquiry-title" onSubmit={onSubmit}>
          <div className="contact-form-header">
            <FormHeading id="inquiry-title">Project inquiry</FormHeading>
          </div>
          <div className="contact-form-row tw:grid tw:gap-4">
            <label>
              Name
              <input name="name" required minLength={2} placeholder="Your name" autoComplete="name" />
            </label>
            <label>
              Email
              <input name="email" type="email" required placeholder="you@company.com" autoComplete="email" />
            </label>
          </div>
          <label>
            Focus
            <select name="platform" defaultValue="web">
              <option value="web">Web Development</option>
              <option value="full_stack">Full Stack</option>
              <option value="mobile">Mobile App</option>
              <option value="flutter">Flutter</option>
              <option value="android">Android</option>
              <option value="custom_software">Custom Software</option>
              <option value="desktop">Desktop Applications</option>
            </select>
          </label>
          <label>
            Project details
            <textarea
              name="message"
              required
              minLength={10}
              rows={5}
              placeholder="Goals, timeline, and what success looks like…"
            />
          </label>
          <input name="website" tabIndex={-1} autoComplete="off" className="hp" aria-hidden />
          <button className="btn contact-submit" type="submit" disabled={busy}>
            {busy ? <><LoaderCircle size={18} strokeWidth={1.8} aria-hidden /> Sending…</> : <>Send message <ArrowUpRight size={18} strokeWidth={1.8} aria-hidden /></>}
          </button>
          {msg ? <div role={msg.type === "err" ? "alert" : "status"} className={`notice ${msg.type === "err" ? "error" : ""}`}>
            {msg.type === "err" ? <AlertCircle size={18} strokeWidth={1.8} aria-hidden /> : <Check size={18} strokeWidth={1.8} aria-hidden />}
            {msg.text}
          </div> : null}
        </form>
      </div>
    </section>
  );
}
