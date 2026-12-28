"use client";

import { useI18n } from "@/lib/i18n";
import { CAMPAIGN } from "@/lib/campaign";
import { PillMark } from "@/components/icons";

export default function Footer() {
  const { t } = useI18n();

  const links = [
    { href: "#preview", key: "preview" },
    { href: "#action", key: "action" },
    { href: "#pillars", key: "pillars" },
    { href: "#laws", key: "laws" },
    { href: "#journey", key: "journey" },
    { href: "#faq", key: "faq" },
  ];

  // Placeholder links ("#") stay hidden until real accounts are added in lib/campaign.ts.
  const social = Object.entries(CAMPAIGN.social).filter(([, href]) => (href as string) !== "#");

  return (
    <footer className="bg-brand-800 text-white">
      <div className="container-page split py-12">
        <div>
          <div className="flex items-center gap-2.5">
            <PillMark className="h-8 w-8" />
            <span className="text-xl font-semibold leading-none">ConnectRX</span>
          </div>
          <p className="mt-4 text-brand-50">{t("footer.tagline")}</p>
        </div>

        <div className="space-y-6">
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6">
              {links.map((l) => (
                <li key={l.key}>
                  <a href={l.href} className="inline-flex min-h-[40px] items-center focus-visible:!outline-white hover:underline">
                    {t(`nav.links.${l.key}`)}
                  </a>
                </li>
              ))}
              <li>
                <a href={`mailto:${CAMPAIGN.contactEmail}`} className="inline-flex min-h-[40px] items-center focus-visible:!outline-white hover:underline">
                  {t("footer.contact")}
                </a>
              </li>
              {social.map(([name, href]) => (
                <li key={name}>
                  <a href={href} className="inline-flex min-h-[40px] items-center focus-visible:!outline-white capitalize hover:underline">{name}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="max-w-[75ch] space-y-1.5 text-[0.9375rem] text-brand-50">
            <p>{t("footer.legal")}</p>
            <p>{t("footer.translationNote")}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
