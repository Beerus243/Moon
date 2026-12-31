"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, MoonStar, Stars } from "lucide-react";

type Scene = "envelope" | "opening" | "letter" | "closing" | "final";

const content = {
  header: {
    homeLabel: "Retour à l'accueil",
  },
  hero: {
    title: "MOON",
  },
  envelope: {
    ariaLabel: "Une lettre pour Moon",
    title: "Une lettre t’attend",
    note: "Un petit mot, écrit rien que pour toi.",
    openLabel: "Ouvrir la lettre",
    salutation: "Ma très chère Moon,",
    preview: "Pour cette nouvelle année…",
    sealInitial: "F",
    opening: "Le sceau se brise…",
    openPrompt: "Toucher pour ouvrir",
  },
  letter: {
    paragraphs: [
      "Je te souhaite une très belle nouvelle année ! Que 2027 soit généreuse avec toi. Je sais que tu n'aimes pas les choses ennuyeuses, alors je vais faire court.",
      "Je te souhaite une année remplie de bonne humeur, une santé de fer et surtout beaucoup plus de money (parce que les bonnes intentions ne paient malheureusement pas les factures).",
      "On ne se connaît que depuis peu, mais je dois avouer que j'adore nos petites conversations, aussi brèves soient-elles. J'espère qu'on en aura beaucoup d'autres à se raconter cette année.",
      "Que 2027 t'apporte autant de bonheur que tu en mérites… et peut-être quelques jolies surprises dont je pourrais être responsable.",
      "Sur ce, profite bien de ton année, Moon. Et garde-moi quand même une petite place dans tes bonnes résolutions.",
    ],
    signatureIntro: "Avec toute mon affection,",
    signatureName: "Fababy",
    closeButton: "Replier la lettre",
    continueButton: "Voir le final",
  },
  final: {
    titleFirstLine: "À une année",
    titleEmphasis: "pleine de belles scènes.",
    message: "Que 2027 t’apporte des histoires à raconter, des raisons de rire et juste assez de rebondissements pour ne jamais t’ennuyer.",
    sign: "Bonne année, Moon",
  },
} as const;

export default function Home() {
  const [scene, setScene] = useState<Scene>("envelope");
  const [opened, setOpened] = useState(false);
  const [fireworkBurst, setFireworkBurst] = useState(0);
  const closeTimer = useRef<number | undefined>(undefined);
  const envelopeBusy = opened || scene === "opening" || scene === "closing";

  useEffect(() => {
    window.history.replaceState({ moonScene: "envelope" }, "", "#top");
    const handlePopState = (event: PopStateEvent) => {
      window.clearTimeout(closeTimer.current);
      const destination = event.state?.moonScene as Scene | undefined;
      if (destination === "final") {
        setOpened(true);
        setFireworkBurst((burst) => burst + 1);
        setScene("final");
        window.setTimeout(() => document.getElementById("final")?.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
        return;
      }
      if (destination === "letter") {
        setOpened(true);
        setScene("letter");
        window.setTimeout(() => document.getElementById("letter")?.scrollIntoView({ behavior: "smooth", block: "center" }), 80);
        return;
      }
      setScene("closing");
      const closeDuration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 20 : 1120;
      closeTimer.current = window.setTimeout(() => {
        setOpened(false);
        setScene("envelope");
        window.setTimeout(() => document.getElementById("envelope")?.scrollIntoView({ behavior: "smooth", block: "center" }), 80);
      }, closeDuration);
    };
    window.addEventListener("popstate", handlePopState);
    return () => {
      window.clearTimeout(closeTimer.current);
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  useEffect(() => {
    if (!opened) return;
    let scrollTimer: number | undefined;
    const exitTimer = window.setTimeout(() => setScene("opening"), 1550);
    const letterTimer = window.setTimeout(() => {
      setScene("letter");
      scrollTimer = window.setTimeout(() => document.getElementById("letter")?.scrollIntoView({ behavior: "smooth", block: "center" }), 120);
    }, 2100);
    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(letterTimer);
      if (scrollTimer) window.clearTimeout(scrollTimer);
    };
  }, [opened]);

  const closeLetter = () => {
    if (scene !== "letter") return;
    window.history.back();
  };

  const continueToFinal = () => {
    window.history.pushState({ moonScene: "final" }, "", "#final");
    setOpened(true);
    setFireworkBurst((burst) => burst + 1);
    setScene("final");
    window.setTimeout(() => document.getElementById("final")?.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
  };

  const openLetter = () => {
    if (envelopeBusy) return;
    window.history.pushState({ moonScene: "letter" }, "", "#letter");
    setOpened(true);
  };

  return (
    <main className={`movie ${scene === "final" ? "final-scene" : ""}`}>
      <div className="sky-glow" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <div className="stars" aria-hidden="true">
        {Array.from({ length: 74 }, (_, i) => <i key={i} style={{ left: `${(i * 47 + 7) % 100}%`, top: `${(i * 67 + 3) % 100}%`, animationDelay: `${(i % 13) * -.47}s`, opacity: .24 + (i % 5) * .13 }} />)}
      </div>
      <div className="astronaut" aria-hidden="true">
        <svg viewBox="0 0 90 110" fill="none">
          <path d="M22 48 12 61l5 15 11-3M68 48l10 13-5 15-11-3M31 76l-3 18 12 6 5-14 5 14 12-6-3-18" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M27 43c0-13 8-22 18-22s18 9 18 22v24c0 8-7 13-18 13s-18-5-18-13V43Z" fill="#152033" stroke="currentColor" strokeWidth="4" />
          <path d="M32 40c0-9 5-14 13-14s13 5 13 14v5H32v-5Z" fill="#d8c8aa" fillOpacity=".2" stroke="currentColor" strokeWidth="3" />
          <path d="M32 54h9v11h-9zM49 54h9v11h-9z" fill="#d6b779" fillOpacity=".55" />
          <path d="M21 38c-3-14 5-26 17-31M69 41c5-10 7-18 4-25" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeDasharray="3 5" />
          <circle cx="16" cy="18" r="2" fill="#f0dca8" /><circle cx="77" cy="83" r="2" fill="#f0dca8" />
        </svg>
      </div>
      <div className="orbiting-planet" aria-hidden="true">
        <i className="planet-ring" />
        <i className="planet-body" />
        <i className="planet-moon" />
      </div>
      <div className="shooting-stars" aria-hidden="true"><i /><i /><i /></div>
      <header className="topbar">
        <a href="#top" className="brand" aria-label={content.header.homeLabel} onClick={(event) => {
          if (scene !== "envelope") {
            event.preventDefault();
            window.history.back();
          }
        }}>
          <MoonStar size={19} strokeWidth={1.35} />
          <span>{content.hero.title}<span className="gold">.</span></span>
        </a>
      </header>

      <section id="top" className={`hero scene ${scene === "letter" || scene === "final" ? "scene-away" : ""}`}>
        <div className="moon-orbit" aria-hidden="true"><div className="moon"><span /></div></div>
        <div className="hero-copy">
          <h1>{content.hero.title}</h1>
        </div>
      </section>

      <section id="envelope" style={scene === "letter" || scene === "final" ? { display: "none" } : undefined} className={`envelope-scene scene ${scene === "opening" ? "scene-leaving" : scene === "envelope" || scene === "closing" ? "scene-active" : "scene-hidden"}`} aria-label={content.envelope.ariaLabel}>
        <h2 className="scene-title">{content.envelope.title}<span>.</span></h2>
        <p className="scene-note">{content.envelope.note}</p>
        <button className={`envelope-button ${opened ? "is-open" : ""}`} onClick={openLetter} aria-label={content.envelope.openLabel} aria-pressed={opened} disabled={envelopeBusy}>
          <span className="envelope-shadow" />
          <span className="envelope-back" />
          <span className="letter-peek"><span>{content.envelope.salutation}</span><i>{content.envelope.preview}</i></span>
          <span className="envelope-front"><i className="fold fold-left" /><i className="fold fold-right" /><i className="fold fold-bottom" /></span>
          <span className="envelope-flap" />
          <span className="wax-seal"><span>{content.envelope.sealInitial}</span></span>
        </button>
        <button className="open-prompt" onClick={openLetter} disabled={envelopeBusy}>
          {opened ? content.envelope.opening : content.envelope.openPrompt} {!opened && <span>↗</span>}
        </button>
      </section>

      <section id="letter" className={`letter-scene scene ${scene === "letter" ? "scene-active" : scene === "closing" ? "scene-closing" : "scene-hidden"}`}>
        <article className="paper">
          <span className="scroll-roll scroll-roll-top" aria-hidden="true" />
          <div className="quest-heading reveal-line"><span aria-hidden="true">✧</span><strong>VŒUX 2027</strong><span aria-hidden="true">✧</span></div>
          <p className="salutation reveal-line">{content.envelope.salutation}</p>
          <div className="letter-copy">
            {content.letter.paragraphs.map((line, i) => <p className="reveal-line" style={{ animationDelay: `${.28 + i * .32}s` }} key={line}>{line}</p>)}
          </div>
          <div className="signature-row"><span>{content.letter.signatureIntro}</span><strong>{content.letter.signatureName}</strong></div>
          <span className="scroll-roll scroll-roll-bottom" aria-hidden="true" />
        </article>
        <div className="letter-actions">
          <button className="button close-button" onClick={closeLetter}><span aria-hidden="true">↶</span> {content.letter.closeButton}</button>
          <button className="button continue-button" onClick={continueToFinal}>{content.letter.continueButton} <ArrowDown size={15} /></button>
        </div>
      </section>

      <section id="final" className={`final-section scene ${scene === "final" ? "scene-active" : "scene-hidden"}`} onClick={() => setFireworkBurst((burst) => burst + 1)}>
        <div key={fireworkBurst} className="fireworks" aria-hidden="true"><i /><i /><i /><i /><i /></div>
        <div className="final-content">
          <Stars className="final-star" size={23} strokeWidth={1.2} />
          <h2>{content.final.titleFirstLine}<br /><em>{content.final.titleEmphasis}</em></h2>
          <p>{content.final.message}</p>
          <div className="final-sign">{content.final.sign} <span>✦</span></div>
        </div>
      </section>
      <footer className="footer"><span aria-hidden="true">✦</span></footer>
    </main>
  );
}
