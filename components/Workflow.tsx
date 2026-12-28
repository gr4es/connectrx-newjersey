"use client";

import { useI18n } from "@/lib/i18n";
import SectionHeading from "@/components/SectionHeading";

/** Which step of the legislative process the bill is in. Move this when it advances. */
const CURRENT_STEP = 0;

export default function Workflow() {
  const { t, dict } = useI18n();

  return (
    <section id="journey" aria-labelledby="journey-title" className="section bg-mist">
      <div className="container-page split">
        <SectionHeading id="journey-title" title={t("journey.title")} subtitle={t("journey.subtitle")} />
        <ol>
          {dict.journey.steps.map((step, i) => {
            const current = i === CURRENT_STEP;
            return (
              <li
                key={step.title}
                aria-current={current ? "step" : undefined}
                className={`grid gap-x-8 gap-y-1 px-5 py-5 md:grid-cols-[13rem_1fr] ${current ? "rounded-sign bg-brand text-white" : "border-b border-line last:border-b-0"}`}
              >
                <h3 className="text-lg font-semibold leading-snug">
                  {i + 1}. {step.title}
                  {current && <span className="block text-base font-normal">{t("journey.now")}</span>}
                </h3>
                <p className={`max-w-[58ch] ${current ? "" : "text-slate"}`}>{step.body}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
