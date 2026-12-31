import Image from "next/image";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, MapPin, Play, Plus } from "lucide-react";
import { setRequestLocale } from "next-intl/server";
import { FlightGuide } from "@/components/neon/FlightGuide";
import { ShipMark, Wordmark } from "@/components/neon/Mark";
import { LocaleSwitcher } from "@/components/preferences/LocaleSwitcher";
import { ModelViewer } from "@/components/scene/ModelViewer";
import { ProjectCaseStudy } from "@/components/portfolio/ProjectCaseStudy";
import { ProjectGallery } from "@/components/portfolio/ProjectGallery";
import { JsonLd } from "@/components/seo/JsonLd";
import { Link } from "@/i18n/navigation";
import { gamePage, type GamePageProps } from "@/lib/gamePage";
import "./neon.css";

export async function generateMetadata({ params }: GamePageProps) {
  return gamePage((await params).locale, "neon-drift").metadata;
}

export default async function NeonDrift({ params }: GamePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const { messages, game, next, shot, jsonLd, playUrl } = gamePage(locale, "neon-drift");
  const copy = messages.neon;
  const play = <a className="nd-play" href={playUrl} target="_blank" rel="noopener noreferrer">
    <Play fill="currentColor" size={18}/>{copy.play}<ArrowUpRight size={18}/>
  </a>;

  return (
    <div className="neon" id="start">
      <JsonLd data={jsonLd}/>
      <header className="nd-header">
        <a className="skip" href="#launch">{messages.nav.skip}</a>
        <a href="#start" className="nd-brand"><ShipMark/>Neon Drift</a>
        <nav aria-label={messages.nav.mainMenu}>
          <a href="#gameplay">{copy.gameplay}</a>
          <a href="#hangar">{copy.hangar}</a>
          <a href="#gallery">{copy.gallery}</a>
          <a href="#development">{copy.credits}</a>
        </nav>
        <div className="nd-tools">
          <LocaleSwitcher/>
          <Link href="/#portfolio"><ArrowLeft size={16}/>{copy.back}</Link>
        </div>
      </header>
      <main>
        <section id="launch" className="nd-launch">
          <div className="nd-sunset">
            <Image fill src={game.coverImage} alt="" unoptimized loading="eager" fetchPriority="high"/>
          </div>
          <div className="nd-inner">
            <div className="nd-kicker">Overdrive <b>v2.4</b></div>
            <h1 aria-label={game.title}><Wordmark/></h1>
            <p>{copy.tagline}</p>
            <div className="nd-actions">{play}<a href="#gameplay">{copy.gameplay}<ArrowDown size={16}/></a></div>
            <p className="nd-free">{copy.platform}<i/>{copy.browser}</p>
          </div>
          <div className="nd-coords"><MapPin size={16}/> Salt Basin <span>01 / 08</span></div>
        </section>
        <section id="gameplay" className="nd-inner nd-section">
          <p className="nd-kicker">{copy.guide}</p>
          <h2>{copy.guideTitle}</h2>
          <FlightGuide label={copy.gameplay} steps={copy.steps}
            shots={["02-wake","06-upgrade","03-coil-regent","04-endless"].map(shot)}/>
        </section>
        <section id="hangar" className="nd-section nd-hangar">
          <div className="nd-inner">
            <ModelViewer model="drifter" fallback={shot("05-fleet").src} alt={copy.shipAlt} labels={copy}/>
            <div>
              <p className="nd-kicker">{copy.hangar}</p>
              <h2>{copy.shipNote}</h2>
              <p>{copy.shipText}</p>
              {play}
            </div>
          </div>
        </section>
        <section id="gallery" className="nd-inner nd-section nd-gallery">
          <p className="nd-kicker">{copy.media}</p>
          <h2>{copy.gallery}</h2>
          <ProjectGallery images={game.images} title={game.title} belowFold/>
        </section>
        <section id="development" className="nd-section nd-dev">
          <div className="nd-inner">
            <p className="nd-kicker">{copy.credits}</p>
            <h2>{copy.about}</h2>
            <p>{game.description}</p>
            <p className="nd-tech">{game.meta[1].value}</p>
            {game.caseStudy && <details>
              <summary>{copy.notes} <Plus size={18}/></summary>
              <ProjectCaseStudy caseStudy={game.caseStudy}/>
            </details>}
          </div>
        </section>
      </main>
      <footer className="nd-inner nd-footer">
        <Link href="/#portfolio"><ArrowLeft size={17}/>{copy.back}</Link>
        <a href="#start" aria-label={copy.top}><ArrowUp size={18}/></a>
        <Link href={`/portfolio/${next.slug}`}>{copy.next}<ArrowRight size={17}/></Link>
      </footer>
    </div>
  );
}
