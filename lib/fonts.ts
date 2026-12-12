import { Big_Shoulders, Instrument_Sans, Silkscreen } from "next/font/google";

/**
 * Condensed display face for headings and the wordmark. Google Fonts renamed
 * "Big Shoulders Display" to "Big Shoulders"; it is the same family.
 */
export const displayFont = Big_Shoulders({
  variable: "--font-big-shoulders",
  subsets: ["latin"],
  weight: ["700", "900"],
  // next/font has no metric overrides for this family yet, so it cannot
  // generate an adjusted fallback; declare a plain condensed fallback instead.
  adjustFontFallback: false,
  fallback: ["Arial Narrow", "sans-serif"],
});

/** Pixel face for the console screen, stack chips and small accents. */
export const pixelFont = Silkscreen({
  variable: "--font-silkscreen",
  subsets: ["latin"],
  weight: "400",
});

/** Body text. */
export const bodyFont = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
});

export const fontVariables = `${displayFont.variable} ${pixelFont.variable} ${bodyFont.variable}`;
