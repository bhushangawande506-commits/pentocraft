import { SERVICES } from "@/lib/site";

/** Decorative strip repeating the service names (hidden from screen readers). */
export default function Marquee() {
  return (
    <div className="mq" aria-hidden="true">
      {[0, 1].map((n) => (
        <div key={n} className="mq-track">
          {SERVICES.map((s) => <span key={s.title}>{s.title}</span>)}
        </div>
      ))}
    </div>
  );
}
