"use client";

import { useI18n } from "@/lib/i18n";
import RotatingTitle from "@/components/RotatingTitle";
import LabelPreviewCard from "@/components/LabelPreviewCard";
import { ArrowRightIcon } from "@/components/icons";

export default function Hero() {
  const { t, dict } = useI18n();

  return (
    <section aria-labelledby="hero-title" className="bg-brand-50">
      <div className="container-page py-12 sm:py-16 lg:py-20">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <a
            href="#journey"
            className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-brand-200 bg-white px-4 py-1.5 text-sm font-medium text-brand-800 transition-colors hover:border-brand"
          >
            <span className="h-2 w-2 shrink-0 animate-pulse-dot rounded-full bg-brand" aria-hidden="true" />
            {t("hero.status")}
          </a>

          <RotatingTitle />

          <p className="mt-6 max-w-2xl text-balance text-lg leading-relaxed text-slate sm:text-xl sm:leading-relaxed">{t("hero.subtitle")}</p>

          <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:justify-center">
            <a href="#action" className="btn-primary">
              {t("nav.cta")}
              <ArrowRightIcon className="h-5 w-5" />
            </a>
            <a href="#action" className="btn-secondary">{t("hero.ctaLegislator")}</a>
          </div>

          <ul className="mt-9 flex flex-wrap justify-center gap-x-8 gap-y-2 text-slate lg:w-max lg:flex-nowrap">
            {dict.hero.badges.map((badge) => (
              <li key={badge.text}>
                <strong className="font-semibold text-brand-800">{badge.strong}</strong> {badge.text}
              </li>
            ))}
          </ul>
        </div>

        <LabelPreviewCard />
      </div>
    </section>
  );
}
