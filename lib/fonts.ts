import { Inter } from "next/font/google";
import localFont from "next/font/local";

const inter = Inter({ subsets: ["latin", "latin-ext"], display: "swap", variable: "--font-inter" });

/** Anek Devanagari (SIL Open Font License, see app/fonts/OFL.txt) covers Hindi, which Inter doesn't. */
const devanagari = localFont({
  src: "../app/fonts/anek-devanagari.woff2",
  weight: "100 800",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  variable: "--font-anek-devanagari",
  declarations: [
    { prop: "ascent-override", value: "115%" },
    { prop: "descent-override", value: "55%" },
    { prop: "line-gap-override", value: "0%" },
    { prop: "unicode-range", value: "U+0900-097F, U+1CD0-1CF9, U+200C-200D, U+20B9, U+25CC, U+A830-A839, U+A8E0-A8FF" },
  ],
});

export const fontVariables = `${inter.variable} ${devanagari.variable}`;
