"use client";

import { useI18n } from "@/lib/i18n";
import SectionHeading from "@/components/SectionHeading";

/** The bill's four provisions, in sentences. */
export default function Pillars() {
  const { t, dict } = useI18n();

  return (
    <section id="pillars" aria-labelledby="pillars-title" className="section bg-mist">
      <div className="container-page split">
        <SectionHeading id="pillars-title" title={t("pillars.title")} subtitle={t("pillars.subtitle")} />
        <dl className="space-y-7">
          {dict.pillars.items.map((item) => (
            <div key={item.title} className="grid gap-x-8 gap-y-1 md:grid-cols-[13rem_1fr]">
              <dt className="text-lg font-semibold leading-relaxed text-brand">{item.title}</dt>
              <dd className="max-w-[60ch] text-lg leading-relaxed">{item.body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
