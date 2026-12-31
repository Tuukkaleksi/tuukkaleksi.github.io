import { Jersey_10 } from "next/font/google";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUp, ChevronRight, Images, Plus } from "lucide-react";
import { setRequestLocale } from "next-intl/server";
import { Inspection, NightLog } from "@/components/pending/Checkpoint";
import { ProjectCaseStudy } from "@/components/portfolio/ProjectCaseStudy";
import { ProjectGallery } from "@/components/portfolio/ProjectGallery";
import { LocaleSwitcher } from "@/components/preferences/LocaleSwitcher";
import { JsonLd } from "@/components/seo/JsonLd";
import { Link } from "@/i18n/navigation";
import { gamePage, type GamePageProps } from "@/lib/gamePage";
import "./pending.css";

const pixel = Jersey_10({ subsets: ["latin"], weight: "400", display: "swap", variable: "--pixel" });

export async function generateMetadata({ params }: GamePageProps) {
  return gamePage((await params).locale, "nothing-pending").metadata;
}

function Wings() {
  return (
    <svg viewBox="0 0 94 26" fill="currentColor" aria-hidden="true">
      <path d="M1 6h32v4H6V8H1zM9 12h24v4H14v-2H9zM18 18h15v4H23v-2h-5zM61 6h32v2h-5v2H61zm0 6h24v2h-5v2H61zm0 6h15v2h-5v2H61z"/>
      <path d="M45 1h4v5h3v3h7v4h-3v3h-2v8h-4v-2h-6v2h-4v-8h-2v-3h-3V9h7V6h3z"/>
    </svg>
  );
}

export default async function NothingPending({ params }: GamePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const { messages, game, next, shot, jsonLd } = gamePage(locale, "nothing-pending");
  const copy = messages.pending;
  return (
    <div className={`pending ${pixel.variable}`} id="pass">
      <JsonLd data={jsonLd}/>
      <header className="np-header">
        <a className="skip" href="#arrival">{messages.nav.skip}</a>
        <Link href="/#portfolio"><ArrowLeft size={17}/>{messages.nav.portfolio}</Link>
        <nav aria-label={messages.nav.mainMenu}>
          <a href="#desk">{copy.desk}</a>
          <a href="#story">{copy.log}</a>
          <a href="#gallery">{copy.gallery}</a>
          <a href="#development">{copy.about}</a>
        </nav>
        <LocaleSwitcher/>
      </header>
      <main>
        <section className="np-arrival" id="arrival">
          <div className="np-sky"><Image fill unoptimized loading="eager" fetchPriority="high" src={game.coverImage} alt=""/></div>
          <div className="np-flakes"/>
          <div className="np-welcome">
            <Wings/>
            <h1>Nothing<br/> Pending</h1>
            <p>{copy.pitch}</p>
            <div className="np-links">
              <a className="np-button" href="#desk">{copy.enter}<ChevronRight size={21}/></a>
              <a className="np-button" href="#gallery"><Images size={17}/>{copy.gallery}</a>
            </div>
          </div>
          <p className="np-station">{copy.pass} <span>/</span> {copy.checkpoint}</p>
        </section>
        <section className="np-chapter np-inner" id="desk">
          <p className="np-label">{copy.preview} <span>/</span> {copy.day}</p>
          <h2>{copy.desk}</h2>
          <Inspection copy={copy} photo={shot("03-compare-names").src}/>
        </section>
        <section className="np-history" id="story">
          <div className="np-train">
            <div className="np-scene"><Image src={shot("10-last-train").src} alt={shot("10-last-train").alt ?? ""} unoptimized fill /></div>
            <div className="np-inner">
              <p className="np-label">Low Karsk <span>/</span> {copy.prologue}</p>
              <h2>{copy.train}</h2>
              <p>{copy.trainText}</p>
            </div>
          </div>
          <div className="np-inner np-chapter">
            <p className="np-label">{copy.story}</p>
            <h2>{copy.log}</h2>
            <NightLog scenes={copy.scenes} label={copy.log}
              stills={["12-radio-room","14-siding-nine","16-dawn"].map(shot)}/>
          </div>
        </section>
        <section className="np-chapter np-inner np-archive" id="gallery">
          <p className="np-label">{copy.archive}</p>
          <h2>{copy.gallery}</h2>
          <ProjectGallery images={game.images} title={game.title} belowFold/>
        </section>
        <section className="np-chapter np-dev" id="development">
          <div className="np-inner">
            <p className="np-label">{game.meta[2].value}</p>
            <h2>{copy.about}</h2>
            <p>{game.description}</p>
            <p className="np-stack">{game.meta[1].value}</p>
            {game.caseStudy && <details>
              <summary>{copy.notes} <Plus size={18}/></summary>
              <ProjectCaseStudy caseStudy={game.caseStudy}/>
            </details>}
          </div>
        </section>
      </main>
      <footer className="np-inner np-footer">
        <Link href="/#portfolio"><ArrowLeft size={16}/>{messages.nav.portfolio}</Link>
        <a href="#pass" aria-label={messages.eternal.top}><ArrowUp size={18}/><Wings/></a>
        <Link href={`/portfolio/${next.slug}`}>{messages.eternal.next}<ArrowRight size={16}/></Link>
      </footer>
    </div>
  );
}
