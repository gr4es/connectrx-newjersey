import localFont from "next/font/local";

/*
 * Anek Devanagari (SIL Open Font License, see app/fonts/OFL.txt), drawn as one
 * family for Latin and Devanagari so English and Hindi match. Self-hosted so its
 * vertical metrics can be corrected: as shipped, text sits high in buttons.
 * next/font needs literal values, hence the repetition. Only Latin is preloaded.
 */
const latin = localFont({
  src: "../app/fonts/anek-latin.woff2",
  weight: "100 800",
  display: "swap",
  variable: "--font-anek-latin",
  declarations: [
    { prop: "ascent-override", value: "115%" },
    { prop: "descent-override", value: "55%" },
    { prop: "line-gap-override", value: "0%" },
  ],
});

const latinExt = localFont({
  src: "../app/fonts/anek-latin-ext.woff2",
  weight: "100 800",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  variable: "--font-anek-latin-ext",
  declarations: [
    { prop: "ascent-override", value: "115%" },
    { prop: "descent-override", value: "55%" },
    { prop: "line-gap-override", value: "0%" },
    { prop: "unicode-range", value: "U+0100-02BA, U+1E00-1E9F, U+1EF2-1EFF, U+20A0-20AB" },
  ],
});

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

export const fontVariables = `${latin.variable} ${latinExt.variable} ${devanagari.variable}`;
