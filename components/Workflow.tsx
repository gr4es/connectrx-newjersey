"use client";

import { useI18n } from "@/lib/i18n";
import SectionHeading from "@/components/SectionHeading";
import { BookIcon, CapitolIcon, CheckIcon, UsersIcon } from "@/components/icons";

/** Which step of the legislative process the bill is in. Move this when it advances. */
const CURRENT_STEP = 0;
const ICONS = [BookIcon, CapitolIcon, UsersIcon, CheckIcon];

export default function Workflow() {
  const { t, dict } = useI18n();

  return (
    <section id="journey" aria-labelledby="journey-title" className="section bg-mist">
      <div className="container-page">
        <SectionHeading id="journey-title" title={t("journey.title")} subtitle={t("journey.subtitle")} />

        <ol className="mt-10 grid gap-y-8 lg:grid-cols-4 lg:gap-x-8">
          {dict.journey.steps.map((step, i) => {
            const Icon = ICONS[i];
            const current = i === CURRENT_STEP;
            return (
              <li key={step.title} aria-current={current ? "step" : undefined} className="group relative flex gap-5 lg:flex-col lg:gap-4">
                {/* Line to the next step: down the side on phones, across on large screens */}
                <span
                  aria-hidden="true"
                  className="absolute -bottom-8 left-[1.6875rem] top-14 w-0.5 bg-brand-200 group-last:hidden lg:-right-8 lg:bottom-auto lg:left-14 lg:top-[1.6875rem] lg:h-0.5 lg:w-auto"
                />
                <span
                  className={`relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 ${
                    current ? "border-brand bg-brand text-white" : "border-brand-200 bg-white text-brand"
                  }`}
                >
                  <Icon className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="h3 flex flex-wrap items-center gap-x-3 gap-y-1">
                    {step.title}
                    {current && <span className="rounded-full bg-brand px-3 py-0.5 text-sm font-medium text-white">{t("journey.now")}</span>}
                  </h3>
                  <p className="mt-1.5 max-w-[46ch] text-slate">{step.body}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
