"use client";

import { useId, useState } from "react";
import { useI18n } from "@/lib/i18n";
import SectionHeading from "@/components/SectionHeading";
import { PlusIcon } from "@/components/icons";

export default function FAQ() {
  const { t, dict } = useI18n();
  const [open, setOpen] = useState<number | null>(0);
  const uid = useId();

  return (
    <section id="faq" aria-labelledby="faq-title" className="section">
      <div className="container-page split">
        <SectionHeading id="faq-title" title={t("faq.title")} />

        <div className="space-y-3">
          {dict.faq.items.map((item, i) => {
            const isOpen = open === i;
            const buttonId = `${uid}-q-${i}`;
            const panelId = `${uid}-a-${i}`;
            return (
              <div key={i} className={`rounded-card border transition-colors ${isOpen ? "border-brand-200 bg-mist" : "border-line bg-white"}`}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 rounded-card px-5 py-4 text-left sm:px-6 text-lg font-medium leading-snug hover:text-brand"
                  >
                    <span>{item.q}</span>
                    <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-transform duration-200 ${isOpen ? "rotate-45 bg-brand text-white" : "bg-brand-50 text-brand"}`}>
                      <PlusIcon className="h-5 w-5" />
                    </span>
                  </button>
                </h3>
                <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!isOpen} className="px-5 pb-6 text-slate sm:px-6">
                  <p className="max-w-[65ch]">{item.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
