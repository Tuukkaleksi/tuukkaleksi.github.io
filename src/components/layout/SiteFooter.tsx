import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Brand } from "./Brand";

export async function SiteFooter() {
  const nav = await getTranslations("nav");
  return (
    <footer className="site-foot">
      <div className="wrap">
        <Brand />
        <nav aria-label={nav("footerMenu")}>
          <Link href="/#portfolio">{nav("portfolio")}</Link>
          <Link href="/market">{nav("market")}</Link>
          <Link href="/#resume">{nav("resume")}</Link>
          <Link href="/notes">{nav("notes")}</Link>
          <Link href="/#contact">{nav("contact")}</Link>
        </nav>
        <small>© {new Date().getFullYear()} Tuukka Pitkänen</small>
      </div>
    </footer>
  );
}
