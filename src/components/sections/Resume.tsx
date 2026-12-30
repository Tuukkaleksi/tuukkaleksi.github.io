import { getTranslations } from "next-intl/server";
import type { ResumeEntry } from "@/types";

export async function Resume() {
  const t = await getTranslations("resume");
  const about = await getTranslations("about");
  return (
    <section id="resume">
      <h2>{about("resume")}</h2>
      <div className="split">
        {(["experience", "education"] as const).map((key) => (
          <div key={key}>
            <h3>{t(key)}</h3>
            <ol>
              {(t.raw(`${key}Items`) as ResumeEntry[]).slice().reverse().map((entry) => (
                <li key={entry.title}>
                  <small>{entry.period}</small>
                  <h4>{entry.title}</h4>
                  <p>{entry.details?.join(" · ") || entry.organization}</p>
                  {entry.description && <p>{entry.description}</p>}
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </section>
  );
}
