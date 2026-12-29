"use client";

import { useI18n } from "@/lib/i18n";
import SectionHeading from "@/components/SectionHeading";
import { ExternalIcon } from "@/components/icons";

/**
 * Official citations and sources stay in English (they are legal identifiers).
 * Facts verified against the statute text, Nov 2026:
 *  - NY Education Law § 6829 (nysenate.gov)
 *  - CA Bus. & Prof. Code § 4076.6, added by AB 1073 (Stats. 2015, ch. 784);
 *    board translation languages from pharmacy.ca.gov/publications/translations.shtml
 *  - ORS 689.564 (SB 698, 2019), operative Jan 1, 2021; languages in OAR 855-041-1132 (checked Dec 2026)
 *  - NRS 639.28013 (AB 177, 2021), effective July 1, 2022 (checked Dec 2026)
 *  - WAC 246-945-026 to -029 (WSR 25-04-003), adopted Jan 22, 2025, effective Jan 22, 2027 (checked Dec 2026)
 */
const STATES = [
  {
    key: "ny",
    citation: "N.Y. Education Law § 6829",
    url: "https://www.nysenate.gov/legislation/laws/EDN/6829",
  },
  {
    key: "ca",
    citation: "Cal. Bus. & Prof. Code § 4076.6",
    url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=BPC&sectionNum=4076.6",
  },
  {
    key: "or",
    citation: "Or. Rev. Stat. § 689.564",
    url: "https://www.oregonlegislature.gov/bills_laws/ors/ors689.html",
  },
  {
    key: "nv",
    citation: "Nev. Rev. Stat. § 639.28013",
    url: "https://www.leg.state.nv.us/NRS/NRS-639.html#NRS639Sec28013",
  },
  {
    key: "wa",
    citation: "Wash. Admin. Code § 246-945-029",
    url: "https://app.leg.wa.gov/WAC/default.aspx?cite=246-945-029",
  },
] as const;

const COLUMNS = ["who", "what", "languages"] as const;
const GRID = "lg:grid lg:grid-cols-[17rem_1fr_1.35fr_1.35fr] lg:gap-x-6";

export default function StateLaws() {
  const { t, dict } = useI18n();

  return (
    <section id="laws" aria-labelledby="laws-title" className="section">
      <div className="container-page">
        <SectionHeading id="laws-title" title={t("laws.title")} subtitle={t("laws.subtitle")} />

        {/* One row per state. Phones repeat the column names inside each state instead. */}
        <div className="card mt-10 px-5 sm:px-8">
          <div aria-hidden="true" className={`hidden border-b border-brand-200 pb-3 pt-6 text-sm text-slate ${GRID}`}>
            <span />
            {COLUMNS.map((col) => (
              <span key={col}>{t(`laws.rows.${col}`)}</span>
            ))}
          </div>
          {STATES.map(({ key, citation, url }) => {
            const law = dict.laws[key];
            return (
              <article key={key} aria-labelledby={`law-${key}`} className={`border-b border-line py-6 leading-snug last:border-b-0 ${GRID}`}>
                <header>
                  <h3 id={`law-${key}`} className="h3 text-brand">{law.name}</h3>
                  <p className="mt-0.5">{law.law}</p>
                  <p className="text-[0.9375rem] text-slate">
                    <span className="sr-only">{t("laws.rows.passed")}: </span>
                    {law.passed}
                  </p>
                  <a href={url} target="_blank" rel="noopener noreferrer" lang="en" className="text-link inline-flex min-h-[40px] items-center gap-1.5 text-[0.9375rem]">
                    <span className="sr-only">{t("laws.source")}: </span>
                    {citation}
                    <ExternalIcon className="h-3.5 w-3.5 shrink-0" />
                  </a>
                </header>
                <dl className="mt-2 space-y-3 lg:contents lg:space-y-0">
                  {COLUMNS.map((col) => (
                    <div key={col}>
                      <dt className="text-sm text-slate lg:sr-only">{t(`laws.rows.${col}`)}</dt>
                      <dd>
                        {law[col]}
                        {col === "what" && <p className="mt-1.5 text-slate">{law.extra}</p>}
                      </dd>
                    </div>
                  ))}
                </dl>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
