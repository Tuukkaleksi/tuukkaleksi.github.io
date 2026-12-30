import { getTranslations } from "next-intl/server";
import { SoundCloudEmbed } from "@/components/about/SoundCloudEmbed";
import { skills } from "@/content/skills";
import { Resume } from "./Resume";

export async function About() {
  const t = await getTranslations("about");
  const tools = await getTranslations("skills");
  const paragraphs = t.raw("paragraphs") as string[];

  return (
    <section id="about" className="wrap block-section">
      <div className="split">
        <div>
          <h2>{t("title")}</h2>
          {paragraphs.map((text) => <p className="copy" key={text}>{text}</p>)}
        </div>
        <div id="skills">
          <h3>{tools("title")}</h3>
          <ul className="tags">
            {skills.map((name) => <li key={name}>{name}</li>)}
          </ul>
          <SoundCloudEmbed />
        </div>
      </div>
      <Resume />
    </section>
  );
}
