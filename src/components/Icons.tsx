type P = { className?: string };
const base = { width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };

export const IconWhatsApp = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M3 21l1.6-4.700A8.500 8.500 0 1 1 8 19.500L3 21Z" />
    <path d="M9 9.500c0 3 2.500 5.500 5.500 5.500l1-1.500-2-1-.8.800a3.500 3.500 0 0 1-1.500-1.500l.8-.8-1-2L9 9.500Z" />
  </svg>
);
export const IconPhone = ({ className }: P) => (
  <svg {...base} className={className}><path d="M5 4h4l2 5-2.5 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" /></svg>
);
export const IconMenu = ({ className }: P) => (
  <svg {...base} className={className}><path d="M4 7h16M4 12h16M4 17h16" /></svg>
);
export const IconClose = ({ className }: P) => (
  <svg {...base} className={className}><path d="M6 6l12 12M18 6 6 18" /></svg>
);
export const IconBrush = ({ className }: P) => (
  <svg {...base} className={className}><path d="M18 3 9 12l3 3 9-9-3-3ZM9 12c-2.500 0-4 1.500-4 4 0 1.500-1 2.500-2 3 3 1 7 .5 8-2 .6-1.500.2-3.500-2-5Z" /></svg>
);
export const IconCalc = ({ className }: P) => (
  <svg {...base} className={className}><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M8 7h8M8 12h2M14 12h2M8 16h2M14 16h2" /></svg>
);
export const IconWind = ({ className }: P) => (
  <svg {...base} className={className}><path d="M3 8h10a3 3 0 1 0-3-3M3 12h15a3 3 0 1 1-3 3M3 16h7" /></svg>
);
export const IconPalette = ({ className }: P) => (
  <svg {...base} className={className}><path d="M12 3a9 9 0 1 0 0 18c1.500 0 2-1 1.500-2-.6-1.200.2-2.500 1.500-2.500H17a4 4 0 0 0 4-4C21 6.500 17 3 12 3Z" /><circle cx="7.500" cy="11" r="1" /><circle cx="10" cy="7" r="1" /><circle cx="15" cy="7.500" r="1" /></svg>
);
export const IconArrow = ({ className }: P) => (
  <svg {...base} className={className}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
export const IconPin = ({ className }: P) => (
  <svg {...base} className={className}><path d="M12 21s7-6.100 7-11a7 7 0 1 0-14 0c0 4.900 7 11 7 11Z" /><circle cx="12" cy="10" r="2.500" /></svg>
);
