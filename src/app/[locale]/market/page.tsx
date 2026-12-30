import { ArrowDown, ArrowDownRight, Blocks, Check, Monitor, PanelsTopLeft, Plus } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { InquiryLink } from "@/components/contact/InquiryLink";
import { Island } from "@/components/scene/Island";
import { Contact } from "@/components/sections/Contact";
import { JsonLd } from "@/components/seo/JsonLd";
import { getMessagesForLocale } from "@/i18n/messages";
import type { Locale } from "@/i18n/routing";
import { serviceKeys } from "@/lib/search";
import { buildMarketJsonLd } from "@/lib/seo/jsonld";

const icons = { brand: Monitor, saas: PanelsTopLeft, templates: Blocks };

export default async function MarketPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("market");
  const { market } = getMessagesForLocale(locale as Locale);
  return (
    <main>
      <JsonLd data={buildMarketJsonLd(locale as Locale)} />
      <section className="studio">
        <div className="wrap">
          <div className="pitch">
            <div className="eyebrow"><span className="pixel-star" />{t("hero.eyebrow")}</div>
            <h1>{t("hero.title")} <span>{t("hero.accent")}</span></h1>
            <p className="lede">{t("hero.description")}</p>
            <div className="actions">
              <a className="button filled" href="#contact">{t("hero.ctaPrimary")} <ArrowDownRight /></a>
              <a className="button ghost" href="#services">{t("hero.ctaSecondary")} <ArrowDown /></a>
            </div>
          </div>
          <Island labels={market.island} />
        </div>
      </section>
      <section className="wrap block-section offers" id="services">
        <h2>{t("services.title")}</h2>
        {serviceKeys.map((key) => {
          const Icon = icons[key];
          const service = market.services[key];
          return (
            <article id={key} key={key}>
              <Icon size={28} aria-hidden />
              <div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
              <ul>
                {service.features.map((feature) => (
                  <li key={feature}><Check size={17} />{feature}</li>
                ))}
              </ul>
              <InquiryLink subject={`${market.subject} – ${service.title}`} label={market.services.cta} />
            </article>
          );
        })}
      </section>
      <section className="wrap faq split block-section">
        <h2>{t("faq.title")}</h2>
        <div>
          {market.faq.items.map(({ q, a }) => (
            <details key={q}>
              <summary>{q}<Plus size={20} /></summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
      <Contact title={market.contact} />
    </main>
  );
}
