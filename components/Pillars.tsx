"use client";

import { useI18n } from "@/lib/i18n";
import SectionHeading from "@/components/SectionHeading";
import { GlobeIcon, LabelIcon, ShieldIcon, UsersIcon } from "@/components/icons";

const ICONS = [LabelIcon, UsersIcon, GlobeIcon, ShieldIcon];

/** The bill's four provisions. */
export default function Pillars() {
  const { t, dict } = useI18n();

  return (
    <section id="pillars" aria-labelledby="pillars-title" className="section bg-mist">
      <div className="container-page">
        <SectionHeading id="pillars-title" title={t("pillars.title")} subtitle={t("pillars.subtitle")} />
        <ul className="mt-10 grid gap-5 md:grid-cols-2">
          {dict.pillars.items.map((item, i) => {
            const Icon = ICONS[i];
            return (
              <li key={item.title} className="card flex gap-5 p-6 sm:p-7">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand">
                  <Icon className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="h3">{item.title}</h3>
                  <p className="mt-2 text-slate">{item.body}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
