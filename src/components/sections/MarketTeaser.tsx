import { ArrowUpRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { serviceKeys } from "@/lib/search";

export async function MarketTeaser() {
  const t = await getTranslations("homeMarket");
  const services = await getTranslations("market.services");
  return (
    <section id="services" className="band">
      <div className="wrap split block-section">
        <div>
          <h2>{t("title")}</h2>
          <p className="lede">{t("subtitle")}</p>
          <Link className="button filled" href="/market">{t("ctaPrimary")} <ArrowUpRight /></Link>
        </div>
        <div className="service-links">
          {serviceKeys.map((key) => (
            <Link className="line-link" key={key} href={`/market#${key}`}>
              {services(`${key}.title`)} <ArrowUpRight />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
