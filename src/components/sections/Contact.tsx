import { MapPin } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { ContactForm } from "@/components/contact/ContactForm";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { socialLinks } from "@/content/social-links";

export async function Contact({ title }: { title?: string }) {
  const t = await getTranslations("contact");
  const site = await getTranslations("site");
  return (
    <section id="contact" className="band">
      <div className="wrap split block-section">
        <div>
          <h2>{title ?? t("title")}</h2>
          <p className="lede">{t("sectionDescription")}</p>
          <p className="mb-5 flex items-center gap-2 text-sm"><MapPin size={17} />{site("location")}</p>
          <noscript><p className="copy">{t("socialHint")}</p></noscript>
          <SocialLinks links={socialLinks} />
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
