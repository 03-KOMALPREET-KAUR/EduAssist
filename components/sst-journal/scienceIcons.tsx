import type { ReactNode } from "react";

/* Line icons picked from a science chapter title, so new chapters get one automatically. */
const ICONS: [RegExp, ReactNode][] = [
  [/electric|circuit/i, <path key="i" d="M13 2 4 14h7l-1 8 9-12h-7z" />],
  [/natural phenomena/i, <path key="i" d="M7 15a4 4 0 1 1 1-7.9A5 5 0 0 1 17.5 9 3.5 3.5 0 0 1 17 16M12 13l-2 4h3l-2 4" />],
  [/light|shadow/i, <path key="i" d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z" />],
  [/star|solar|earth|moon|sun/i, <path key="i" d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.1 5.9-.9z" />],
  [/sound/i, <path key="i" d="M4 10v4h4l5 4V6l-5 4zM16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" />],
  [/combustion|flame|heat/i, <path key="i" d="M12 3c1 4 5 5.5 5 10a5 5 0 0 1-10 0c0-2.5 1.5-4 2.5-5 .3 2 1.5 3 2.5 3 0-3-1-5 0-8z" />],
  [/coal|petroleum/i, <path key="i" d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z" />],
  [/pollution/i, <path key="i" d="M7 18a4 4 0 1 1 1-7.9A5 5 0 0 1 17.5 12 3.5 3.5 0 0 1 17 19H7M8 22h2M14 22h2" />],
  [/force|pressure|friction/i, <path key="i" d="M3 12h13M12 7l5 5-5 5M20 5v14" />],
  [/time|motion/i, <><circle key="c" cx="12" cy="12" r="9" /><path key="p" d="M12 7v5l3 2" /></>],
  [/microorganism|cell/i, <><circle key="a" cx="9" cy="10" r="5" /><circle key="b" cx="16" cy="15" r="4" /><path key="p" d="M8 9h.01M15 15h.01" strokeWidth="3" /></>],
  [/crop|plant/i, <path key="i" d="M12 21V11M12 11C12 6 8 4 4 4c0 4 3 7 8 7zM12 14c0-4 3-6 8-6 0 4-3 6-8 6z" />],
  [/animal|reproduction|life process/i, <><circle key="a" cx="7" cy="9" r="2" /><circle key="b" cx="12" cy="6" r="2" /><circle key="c" cx="17" cy="9" r="2" /><path key="p" d="M8 17c0-3 2-5 4-5s4 2 4 5c0 2-2 3-4 3s-4-1-4-3z" /></>],
  [/adolescence|growth/i, <><circle key="c" cx="12" cy="6" r="3" /><path key="p" d="M6 21v-3a6 6 0 0 1 12 0v3" /></>],
  [/fibre|plastic/i, <path key="i" d="M4 7c4-3 12-3 16 0M4 12c4-3 12-3 16 0M4 17c4-3 12-3 16 0" />],
  [/metal/i, <path key="i" d="M4 15 8 7h8l4 8zM4 15h16v3H4z" />],
];

export const FlaskIcon = <path d="M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3M7.5 15h9" />;

export function ScienceIcon({ title, className }: { title: string; className: string }) {
  const match = ICONS.find(([pattern]) => pattern.test(title));
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {match ? match[1] : FlaskIcon}
    </svg>
  );
}
