"use client";
import { useState } from "react";
import { SITE } from "@/lib/site";

const TYPES = ["Interior painting", "Exterior painting", "Designer walls", "Waterproofing", "False ceiling & POP"];
const field =
  "mt-1.5 w-full rounded-lg border border-line bg-white px-3.5 py-3 text-base text-ink placeholder:text-muted/60";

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
    <form onSubmit={onSubmit} className="space-y-4" noValidate={false}>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-sm font-medium">Name *</label>
          <input id="name" name="name" required autoComplete="name" className={field} />
        </div>
        <div>
          <label htmlFor="phone" className="text-sm font-medium">Phone *</label>
          <input id="phone" name="phone" type="tel" required autoComplete="tel" inputMode="tel" className={field}
            aria-describedby={error ? "phone-error" : undefined} aria-invalid={error ? true : undefined} />
        </div>
      </div>
      <div>
        <label htmlFor="email" className="text-sm font-medium">Email (optional)</label>
        <input id="email" name="email" type="email" autoComplete="email" className={field} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="service" className="text-sm font-medium">Type of service *</label>
          <select id="service" name="service" required defaultValue="" className={field}>
            <option value="" disabled>Select a service</option>
            {TYPES.map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="location" className="text-sm font-medium">Location in Pune *</label>
          <input id="location" name="location" required placeholder="e.g. your area" className={field} />
        </div>
      </div>
      <div>
        <label htmlFor="message" className="text-sm font-medium">Anything else? (optional)</label>
        <textarea id="message" name="message" rows={3} className={field} />
      </div>
      {error && <p id="phone-error" role="alert" className="text-sm font-medium text-accent">{error}</p>}
      <button type="submit" className="w-full rounded-lg bg-accent px-6 py-3.5 font-semibold text-white hover:bg-accent-dark sm:w-auto">
        Send on WhatsApp
      </button>
      <p className="text-sm text-muted">This opens WhatsApp with your details filled in. Nothing is stored on this website.</p>
    </form>
  );
}
