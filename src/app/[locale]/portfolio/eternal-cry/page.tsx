import { Cinzel } from "next/font/google";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ChevronUp, Plus } from "lucide-react";
import { setRequestLocale } from "next-intl/server";
import { GameHeader } from "@/components/eternal/GameHeader";
import { Opening } from "@/components/eternal/Opening";
import { World } from "@/components/eternal/World";
import { ChapterReveals } from "@/components/eternal/ChapterReveals";
import { ModelViewer } from "@/components/scene/ModelViewer";
import { Sigil } from "@/components/eternal/Insignia";
import { ProjectCaseStudy } from "@/components/portfolio/ProjectCaseStudy";
import { ProjectGallery } from "@/components/portfolio/ProjectGallery";
import { JsonLd } from "@/components/seo/JsonLd";
import { Link } from "@/i18n/navigation";
import { gamePage, type GamePageProps } from "@/lib/gamePage";
import "./eternal.css";

const cinzel = Cinzel({ variable: "--ec-face", subsets: ["latin"], display: "swap" });

export async function generateMetadata({ params }: GamePageProps) {
  return gamePage((await params).locale, "eternal-cry").metadata;
}

export default async function EternalCry({ params }: GamePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const { messages, game, next, shot, jsonLd } = gamePage(locale, "eternal-cry");
  const copy = messages.eternal;

  return (
    <div className={`eternal ${cinzel.variable}`}>
      <JsonLd data={jsonLd} />
      <GameHeader labels={copy.nav} portfolio={copy.portfolio} />
      <main>
        <Opening shots={["01-vigil","03-forgotten-chapel","04-ashwell","09-encounter"].map(shot)}
          portrait={shot("01-vigil-portrait")} copy={copy} />
        <World places={copy.places} heading={copy.journey}
          shots={["03-forgotten-chapel","05-market","06-hollow-woods","08-mourning-stag"].map(shot)} />
        <section id="blade" className="ec-blade ec-reveal">
          <div className="ec-inner">
            <ModelViewer model="mournblade" fallback="/eternal-cry/mournblade.webp" alt={copy.bladeAlt} labels={copy} />
            <div className="ec-chapter">
              <p className="ec-label">{copy.weapon}</p>
              <h2>Mournblade</h2>
              <p>{copy.bladeDescription}</p>
            </div>
          </div>
        </section>
        <section id="gallery" className="ec-media ec-reveal">
          <div className="ec-inner">
            <div className="ec-chapter">
              <p className="ec-label">{copy.media}</p>
              <h2>{copy.gallery}</h2>
            </div>
            <ProjectGallery images={game.images} title={game.title} belowFold />
          </div>
        </section>
        <section id="development" className="ec-development ec-reveal">
          <Image unoptimized src={shot("02-the-nameless").src} alt="" fill />
          <div className="ec-inner">
            <div className="ec-chapter">
              <p className="ec-label">{copy.studio}</p>
              <h2>{copy.devTitle}</h2>
              <p>{game.description}</p>
              <dl>{game.meta.map(item => (
                <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>
              ))}</dl>
            </div>
            {game.caseStudy && <details>
              <summary>{copy.notes} <Plus size={18}/></summary>
              <ProjectCaseStudy caseStudy={game.caseStudy} />
            </details>}
          </div>
        </section>
        <ChapterReveals />
      </main>
      <footer className="ec-footer">
        <div className="ec-inner">
          <Link href="/#portfolio"><ArrowLeft size={16}/>{copy.return}</Link>
          <a href="#overview" aria-label={copy.top}><ChevronUp size={16}/><Sigil /></a>
          <Link href={`/portfolio/${next.slug}`}>{copy.next}<ArrowRight size={16}/></Link>
        </div>
        <small>© {new Date().getFullYear()} Tuukka Pitkänen · TJAProjects</small>
      </footer>
    </div>
  );
}
