"use client";

import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/lib/i18n";
import { LOCALES, LOCALE_META, type Locale } from "@/lib/locales";
import RxLabel from "@/components/RxLabel";

/** The hero: a sample prescription label you can switch between every site language. */
export default function LabelPreviewCard() {
  const { t, locale: siteLocale } = useI18n();
  // Start on a translation even for English visitors, so the point is obvious at a glance.
  const [selected, setSelected] = useState<Locale>(siteLocale === "en" ? "es" : siteLocale);
  const [bilingual, setBilingual] = useState(true);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  // Follow the site language when it changes (the visitor can still pick another tab).
  useEffect(() => {
    if (siteLocale !== "en") setSelected(siteLocale);
  }, [siteLocale]);

  const onKeyDown = (e: React.KeyboardEvent, index: number) => {
    let next: number | null = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (index + 1) % LOCALES.length;
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (index - 1 + LOCALES.length) % LOCALES.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = LOCALES.length - 1;
    if (next === null) return;
    e.preventDefault();
    setSelected(LOCALES[next]);
    tabRefs.current[next]?.focus();
  };

  return (
    <div id="preview" className="mt-10 scroll-mt-8 overflow-hidden rounded-sign border border-brand/40 bg-white sm:mt-14">
      <h2 id="preview-title" className="sr-only">{t("hero.cardTitle")}</h2>
      <div
        role="tablist"
        aria-label={t("preview.tablistLabel")}
        aria-orientation="horizontal"
        className="flex flex-wrap bg-brand sm:px-3"
      >
        {LOCALES.map((code, i) => {
          const meta = LOCALE_META[code];
          const isSelected = code === selected;
          return (
            <button
              key={code}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`preview-tab-${code}`}
              aria-selected={isSelected}
              aria-controls="preview-panel"
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setSelected(code)}
              onKeyDown={(e) => onKeyDown(e, i)}
              lang={meta.htmlLang}
              title={meta.englishName}
              className={`min-h-[48px] flex-1 whitespace-nowrap px-2 sm:flex-none sm:px-5 text-[0.9375rem] font-medium transition-colors focus-visible:!-outline-offset-4 ${
                isSelected ? "bg-white font-semibold text-brand-800" : "text-white hover:bg-brand-700 focus-visible:!outline-white"
              }`}
            >
              {meta.nativeName}
            </button>
          );
        })}
      </div>

      <div id="preview-panel" role="tabpanel" aria-labelledby={`preview-tab-${selected}`} tabIndex={0} className="focus-visible:!-outline-offset-4">
        <div key={selected}>
          <RxLabel locale={selected} bilingual={bilingual} />
        </div>
      </div>

      <div className="flex flex-col gap-x-8 gap-y-1.5 border-t border-line px-5 py-3 sm:px-8 md:flex-row md:items-center md:justify-between">
        <label className="flex min-h-[28px] cursor-pointer items-center gap-2 text-[0.9375rem] font-medium text-ink">
          <input
            type="checkbox"
            checked={bilingual}
            onChange={(e) => setBilingual(e.target.checked)}
            className="h-4 w-4 rounded accent-brand"
          />
          {t("preview.bilingual")}
        </label>
        <p className="text-sm leading-snug text-slate">{t("preview.disclaimer")}</p>
      </div>
    </div>
  );
}
