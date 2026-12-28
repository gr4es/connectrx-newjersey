import type { Dictionary, Locale } from "@/lib/locales";
import { DICTIONARIES, LOCALE_META } from "@/lib/locales";

// Proper nouns and identifiers stay the same in every language, as on a real label.
const SAMPLE = {
  pharmacy: "Garden State Community Pharmacy",
  address: "100 Main St, Newark, NJ",
  patient: "M. Rivera",
  rx: "0423-118",
  qty: "30",
  refills: "0",
  date: "11/16/2026",
};

interface RxLabelProps {
  locale: Locale;
  /** Show the English original beside each translated line */
  bilingual?: boolean;
}

/** One line of the label: the patient's language, with the English beside it (below it on phones). */
function Line({ text, english, className = "", accent = false }: { text: string; english?: string; className?: string; accent?: boolean }) {
  return (
    <div className="grid gap-x-12 gap-y-1 md:grid-cols-2">
      <p className={`${className} ${accent ? "text-brand" : ""}`}>{text}</p>
      {english && <p lang="en" className={`text-slate ${className} max-md:!text-base max-md:!font-normal`}>{english}</p>}
    </div>
  );
}

/** A sample prescription label, opened flat. */
export default function RxLabel({ locale, bilingual = false }: RxLabelProps) {
  const L: Dictionary["label"] = DICTIONARIES[locale].label;
  const EN = DICTIONARIES.en.label;
  const showEnglish = bilingual && locale !== "en";

  const meta = [
    { label: L.patientLabel, value: SAMPLE.patient },
    { label: L.rxLabel, value: `#${SAMPLE.rx}` },
    { label: `${L.qtyLabel} / ${L.refillsLabel}`, value: `${SAMPLE.qty} / ${SAMPLE.refills}` },
    { label: L.dateLabel, value: SAMPLE.date },
  ];

  const en = (text: string) => (showEnglish ? text : undefined);

  return (
    <figure lang={LOCALE_META[locale].htmlLang} className="leading-snug">
      <div className="space-y-5 px-5 py-6 sm:px-8">
        <div className="flex flex-wrap items-start justify-between gap-x-12 gap-y-4 border-b border-ink pb-5">
          <div lang="en">
            <p className="font-semibold">{SAMPLE.pharmacy}</p>
            <p className="text-sm text-slate">{SAMPLE.address}</p>
          </div>
          <dl className="flex flex-wrap gap-x-8 gap-y-2">
            {meta.map((m) => (
              <div key={m.label}>
                <dt className="text-sm text-slate">{m.label}</dt>
                <dd lang="en" className="tabular-nums">{m.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <Line text={L.drug} english={en(EN.drug)} />
        <Line text={L.directions} english={en(EN.directions)} className="text-2xl font-semibold leading-snug sm:text-[1.75rem] sm:leading-snug" accent />
      </div>

      <ul aria-label={DICTIONARIES[locale].preview.stickersHeading} className="space-y-3 bg-sand px-5 py-5 sm:px-8 md:space-y-2">
        {L.warnings.map((warning, i) => (
          <li key={i}>
            <Line text={warning} english={en(EN.warnings[i])} />
          </li>
        ))}
      </ul>

      <figcaption className="px-5 py-4 sm:px-8">
        <Line text={L.counseling} english={en(EN.counseling)} />
      </figcaption>
    </figure>
  );
}
