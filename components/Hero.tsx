"use client";

import { useI18n } from "@/lib/i18n";
import LabelPreviewCard from "@/components/LabelPreviewCard";

export default function Hero() {
  const { t, locale } = useI18n();

  return (
    <section aria-labelledby="hero-title" className="bg-brand-50">
      <div className="container-page pb-14 pt-10 sm:pb-20 sm:pt-14">
      <div className="grid gap-x-16 gap-y-5 lg:grid-cols-2 lg:items-end">
        <h1 id="hero-title" className="h1 text-brand-800">
          {t("hero.titleLead")}
          {locale === "zh" ? "" : " "}
          <span className="inline-block text-brand">{t("hero.titleHighlight")}</span>
        </h1>
        <div>
          <p className="max-w-[60ch] text-lg">{t("hero.subtitle")}</p>
          <p className="mt-2 max-w-[60ch] text-lg text-slate">{t("hero.fact")}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href="#action" className="btn-primary">{t("nav.cta")}</a>
            <a href="#journey" className="text-link">{t("hero.status")}</a>
          </div>
        </div>
      </div>
      <LabelPreviewCard />
      </div>
    </section>
  );
}
