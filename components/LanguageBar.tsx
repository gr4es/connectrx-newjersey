"use client";

import { useI18n } from "@/lib/i18n";
import { LOCALES, LOCALE_META } from "@/lib/locales";

/** Every site language by its own name, always visible, so nobody needs English to find theirs. */
export default function LanguageBar() {
  const { locale, setLocale, t } = useI18n();

  return (
    <div data-language-bar className="bg-brand-800">
      <ul aria-label={t("nav.chooseLanguage")} className="container-page flex justify-between sm:justify-end sm:gap-6">
        {LOCALES.map((code) => {
          const current = code === locale;
          return (
            <li key={code}>
              <button
                type="button"
                lang={LOCALE_META[code].htmlLang}
                aria-pressed={current}
                onClick={() => setLocale(code)}
                className={`min-h-[44px] focus-visible:!outline-white text-[0.9375rem] ${
                  current ? "font-semibold text-white underline decoration-2 underline-offset-4" : "text-brand-50 hover:text-white hover:underline"
                }`}
              >
                {LOCALE_META[code].nativeName}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
