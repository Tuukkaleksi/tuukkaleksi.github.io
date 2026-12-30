"use client";

import { ExternalLink, Headphones } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

const SOUNDCLOUD_EMBED =
  "https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/soundcloud%253Atracks%253A2169952617&color=%238969f4&auto_play=false&hide_related=true&show_comments=false&show_user=true&show_reposts=false&show_teaser=true&visual=true";

export function SoundCloudEmbed() {
  const t = useTranslations("about");
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="track">
      {loaded ? (
        <iframe title={t("soundcloudTitle")} src={SOUNDCLOUD_EMBED} className="h-[166px] w-full border-0" />
      ) : (
        <button type="button" onClick={() => setLoaded(true)}>
          <Headphones size={27} />
          <span>
            <strong>FIN DE SEMANA</strong>
            <small>{t("loadPlayer")}</small>
          </span>
          <span className="equalizer" aria-hidden>
            {[17, 36, 22, 46, 67, 55, 37, 14, 26, 42, 59, 38, 17, 32, 54, 25, 16].map((height, i) => (
              <i key={i} style={{ height }} />
            ))}
          </span>
        </button>
      )}
      <div>
        <a href="https://soundcloud.com/tjxkpulse" target="_blank" rel="noopener noreferrer">TJXKPULSE</a>
        <a href="https://soundcloud.com/tjxkpulse/fin-de-semana" target="_blank" rel="noopener noreferrer">
          SoundCloud <ExternalLink size={14} />
        </a>
      </div>
    </div>
  );
}
