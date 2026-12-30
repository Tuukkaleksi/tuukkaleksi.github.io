import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { HeroParticles } from "@/components/hero/HeroParticles";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { socialLinks } from "@/content/social-links";

export async function Hero() {
  const t = await getTranslations("hero");
  const site = await getTranslations("site");
  return (
    <section id="hero" className="vista">
      <div className="landscape">
        <Image preload unoptimized src="/images/twilight.webp" fill alt={t("landscape")} />
      </div>
      <HeroParticles />
      <div className="wrap intro">
        <div className="eyebrow"><span className="pixel-star" />{t("eyebrow")}</div>
        <h1>{site("name")}<span className="period">.</span></h1>
        <p>{t("description")}</p>
        <div className="actions">
          <a className="button filled" href="#portfolio">{t("cta")} <ArrowDown /></a>
          <Link className="button ghost" href="/market">{t("services")} <ArrowUpRight /></Link>
        </div>
      </div>
      <div className="wrap vista-foot">
        <SocialLinks
          links={["github", "linkedin", "instagram", "soundcloud"].map((id) => socialLinks.find((link) => link.icon === id)!)}
        />
      </div>
    </section>
  );
}
