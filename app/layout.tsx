import type { Metadata, Viewport } from "next";
import { cookies, headers } from "next/headers";
import "./globals.css";
import { fontVariables } from "@/lib/fonts";
import { LocaleProvider } from "@/lib/i18n";
import { LanguageRotationProvider } from "@/lib/rotation";
import { DEFAULT_LOCALE, LOCALE_COOKIE, LOCALE_META, isLocale, matchLocale, type Locale } from "@/lib/locales";
import en from "@/locales/en.json";

export const metadata: Metadata = {
  title: en.meta.title,
  description: en.meta.description,
  openGraph: { title: en.meta.title, description: en.meta.description, type: "website" },
};

export const viewport: Viewport = {
  themeColor: "#2B62A8",
  width: "device-width",
  initialScale: 1,
};

async function resolveInitialLocale(): Promise<Locale> {
  const cookieStore = await cookies();
  const fromCookie = cookieStore.get(LOCALE_COOKIE)?.value;
  if (isLocale(fromCookie)) return fromCookie;
  const headerStore = await headers();
  return matchLocale(headerStore.get("accept-language")) ?? DEFAULT_LOCALE;
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = await resolveInitialLocale();
  return (
    <html lang={LOCALE_META[locale].htmlLang} className={`${fontVariables} scroll-smooth`}>
      <body className="bg-white font-sans text-ink antialiased">
        <LocaleProvider initialLocale={locale}>
          <LanguageRotationProvider>{children}</LanguageRotationProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}
