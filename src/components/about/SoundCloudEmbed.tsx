"use client";

import { useTranslations } from "next-intl";
import { useInView } from "@/hooks/useInView";

const SOUNDCLOUD_EMBED =
  "https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/soundcloud%253Atracks%253A2169952617&color=%230563bb&auto_play=false&hide_related=true&show_comments=false&show_user=true&show_reposts=false&show_teaser=true&visual=true";

export function SoundCloudEmbed() {
  const t = useTranslations("about");
  const { ref, isInView } = useInView({ rootMargin: "250px" });

  return (
    <div className="overflow-hidden rounded-xl border border-border">
      <div ref={ref} className="h-[166px] w-full bg-surface-muted">
        {isInView && (
          <iframe
            title={t("soundcloudTitle")}
            src={SOUNDCLOUD_EMBED}
            className="h-full w-full border-0"
            loading="lazy"
            allow="autoplay"
          />
        )}
      </div>
      <p className="border-t border-border bg-surface-muted px-3 py-2 text-xs text-secondary">
        <a
          href="https://soundcloud.com/tjxkpulse"
          target="_blank"
          rel="noopener noreferrer"
          className="prose-link"
        >
          TJXKPULSE
        </a>
        {" · "}
        <a
          href="https://soundcloud.com/tjxkpulse/fin-de-semana"
          target="_blank"
          rel="noopener noreferrer"
          className="prose-link"
        >
          FIN DE SEMANA
        </a>
      </p>
    </div>
  );
}
