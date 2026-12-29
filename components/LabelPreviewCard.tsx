"use client";

import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/lib/i18n";
import { LOCALES, LOCALE_META, type Locale } from "@/lib/locales";
import RxLabel from "@/components/RxLabel";

/** Hero card: a sample prescription label you can switch between every site language. */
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
    <div id="preview" className="card mx-auto mt-14 max-w-5xl scroll-mt-4 overflow-hidden">
      <h2 id="preview-title" className="h3 px-5 pt-6 text-center text-brand-800 sm:text-2xl">{t("hero.cardTitle")}</h2>
      <div
        role="tablist"
        aria-label={t("preview.tablistLabel")}
        aria-orientation="horizontal"
        className="mx-auto mb-1 mt-4 flex w-fit max-w-full flex-wrap justify-center gap-1 px-4"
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
              className={`min-h-[44px] whitespace-nowrap rounded-full px-4 text-[0.9375rem] font-medium transition-colors ${
                isSelected ? "bg-brand text-white" : "text-slate hover:bg-brand-50 hover:text-brand-800"
              }`}
            >
              {meta.nativeName}
            </button>
          );
        })}
      </div>

      <div id="preview-panel" role="tabpanel" aria-labelledby={`preview-tab-${selected}`} tabIndex={0} className="focus-visible:!-outline-offset-4">
        <div key={selected} className="animate-fade-up">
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
