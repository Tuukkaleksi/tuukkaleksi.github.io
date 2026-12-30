"use client";

import { useLocale, useTranslations } from "next-intl";
import { getPathname, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

export function LocaleSwitcher() {
  const t = useTranslations("preferences");
  const locale = useLocale();
  const pathname = usePathname();

  return (
    <div role="group" aria-label={t("language")} className="languages">
      {routing.locales.map((loc) => (
        <a
          key={loc}
          href={getPathname({ href: pathname, locale: loc })}
          hrefLang={loc}
          lang={loc}
          aria-current={loc === locale ? "true" : undefined}
          aria-label={`${loc.toUpperCase()} – ${t(loc === "fi" ? "switchToFinnish" : "switchToEnglish")}`}
          onClick={(event) => {
            const { search, hash } = window.location;
            event.currentTarget.href = getPathname({ href: pathname, locale: loc }) + search + hash;
          }}
        >
          {loc.toUpperCase()}
        </a>
      ))}
    </div>
  );
}
