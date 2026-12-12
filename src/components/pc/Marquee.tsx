/** Stone band with a 60s looping list; the dots take turns through five project colours. */
export default function Marquee({ items, label }: { items: string[]; label: string }) {
  return (
    <div className="mq" role="group" aria-label={label}>
      {[0, 1].map((n) => (
        <div key={n} className="t" aria-hidden="true">
          {items.map((t) => <span key={t}>{t}</span>)}
        </div>
      ))}
    </div>
  );
}
