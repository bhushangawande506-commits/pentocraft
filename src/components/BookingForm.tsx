"use client";
import { useState } from "react";
import { SITE } from "@/lib/site";

const TYPES = ["Interior painting", "Exterior painting", "Designer walls", "Waterproofing", "False ceiling & POP"];
const field =
  "mt-1 w-full rounded-none border-0 border-b border-ink/40 bg-transparent px-0 py-3 text-base text-ink placeholder:text-label focus:border-ink focus:outline-none focus-visible:outline-none";
const lab = "label";

export default function BookingForm() {
  const [error, setError] = useState("");

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const get = (k: string) => String(d.get(k) ?? "").trim();
    const phone = get("phone").replace(/[\s-]/g, "");
    if (!/^(\+?91)?[6-9]\d{9}$/.test(phone)) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }
    setError("");
    const lines = [
      "Hello Paintocraft, I'd like to book a free site visit.",
      `Name: ${get("name")}`,
      `Phone: ${get("phone")}`,
      get("email") && `Email: ${get("email")}`,
      `Service: ${get("service")}`,
      `Location: ${get("location")}`,
      get("message") && `Notes: ${get("message")}`,
    ].filter(Boolean);
    window.open(`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={lab}>Your name</label>
          <input id="name" name="name" required autoComplete="name" placeholder="Priya Sharma" className={field} />
        </div>
        <div>
          <label htmlFor="phone" className={lab}>Phone number</label>
          <input id="phone" name="phone" type="tel" required autoComplete="tel" inputMode="tel" placeholder="98xxxxxxxx" className={field}
            aria-describedby={error ? "phone-error" : undefined} aria-invalid={error ? true : undefined} />
        </div>
      </div>
      <div>
        <label htmlFor="email" className={lab}>Email</label>
        <input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" className={field} />
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="service" className={lab}>Service you need</label>
          <select id="service" name="service" required defaultValue="" className={field}>
            <option value="" disabled>Choose a service</option>
            {TYPES.map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="location" className={lab}>Area in Pune</label>
          <input id="location" name="location" required placeholder="e.g. Kharadi" className={field} />
        </div>
      </div>
      <div>
        <label htmlFor="message" className={lab}>Anything else? (optional)</label>
        <textarea id="message" name="message" rows={3} className={field} />
      </div>
      {error && <p id="phone-error" role="alert" className="ty-small font-medium text-ink underline">{error}</p>}
      <button type="submit" className="btn btn-primary w-full sm:w-auto">
        Request my visit
      </button>
      <p className="ty-small">We&apos;ll open WhatsApp with your details filled in.</p>
    </form>
  );
}
