import { IBM_Plex_Mono, Lexend } from "next/font/google";

// Lexend was designed to reduce visual stress while reading; Plex Mono is
// only used for small "field note" labels such as chapter numbers.
const lexend = Lexend({
  subsets: ["latin"],
  variable: "--font-lexend",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-plex-mono",
});

/* Put this on a wrapper to get the paper background and journal fonts. */
export const journalRootClass = `${lexend.variable} ${plexMono.variable} journal-root`;
