"use client";

import { useEffect, useState } from "react";
import { ArrowDown, ArrowRight, Clapperboard, MoonStar, Sparkles, Stars } from "lucide-react";

type Scene = "intro" | "envelope" | "letter" | "closing" | "final";

const letter = [
  "Pour cette nouvelle année, je pourrais te souhaiter la santé, la réussite, le bonheur et toutes ces belles choses qu'on retrouve dans les discours de fin de film.",
  "Mais je vais surtout te souhaiter une année pleine de belles découvertes, de moments mémorables et de fous rires.",
  "Continue d'être cette personne avec qui les conversations ont parfois des allures de scénario imprévisible.",
  "Et surtout, ne change pas. Le personnage est déjà très bien écrit.",
];

export default function Home() {
  const [scene, setScene] = useState<Scene>("intro");
  const [opened, setOpened] = useState(false);
  const [postCredit, setPostCredit] = useState(false);

  useEffect(() => {
    if (!opened) return;
    const timer = window.setTimeout(() => {
      setScene("letter");
      window.setTimeout(() => document.getElementById("letter")?.scrollIntoView({ behavior: "smooth", block: "center" }), 120);
    }, 1900);
    return () => window.clearTimeout(timer);
  }, [opened]);

  const enterEnvelope = () => {
    setScene("envelope");
    window.setTimeout(() => document.getElementById("envelope")?.scrollIntoView({ behavior: "smooth", block: "center" }), 50);
  };

  const closeLetter = () => {
    if (scene !== "letter") return;
    setScene("closing");
    window.setTimeout(() => document.getElementById("envelope")?.scrollIntoView({ behavior: "smooth", block: "center" }), 60);
    window.setTimeout(() => {
      setOpened(false);
      setScene("envelope");
    }, 850);
  };

  const continueToFinal = () => {
    setScene("final");
    window.setTimeout(() => document.getElementById("final")?.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
  };

  return (
    <main className={`movie ${scene === "final" ? "final-scene" : ""}`}>
      <div className="sky-glow" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <div className="stars" aria-hidden="true">
        {Array.from({ length: 74 }, (_, i) => <i key={i} style={{ left: `${(i * 47 + 7) % 100}%`, top: `${(i * 67 + 3) % 100}%`, animationDelay: `${(i % 13) * -.47}s`, opacity: .24 + (i % 5) * .13 }} />)}
      </div>
      <div className="shooting-stars" aria-hidden="true"><i /><i /><i /></div>
      <header className="topbar">
        <a href="#top" className="brand" aria-label="Retour à l'accueil"><MoonStar size={19} strokeWidth={1.35} /> <span>MOON<span className="gold">.</span></span></a>
        <span className="edition">UNE PROJECTION TRÈS PRIVÉE <b>·</b> 2027</span>
      </header>

      <section id="top" className={`hero scene ${scene !== "intro" ? "scene-away" : ""}`}>
        <div className="moon-orbit" aria-hidden="true"><div className="moon"><span /></div></div>
        <div className="hero-copy">
          <div className="eyebrow"><span /> UN FILM ORIGINAL · 2027 <span /></div>
          <p className="dedication"><Clapperboard size={14} /> Une édition spéciale pour toi</p>
          <h1>MOON</h1>
          <p className="hero-subtitle">Certaines rencontres ne sont pas prévues dans le scénario.<br className="desktop-break" /> Pourtant, elles deviennent parfois mes scènes préférées.</p>
          <button className="button gold-button" onClick={enterEnvelope}>Découvrir la surprise <ArrowRight size={15} /></button>
        </div>
        <a className="scroll-cue" href="#envelope"><span>Une petite attention pour toi</span><ArrowDown size={14} /></a>
        <div className="hero-side">ROMANCE <i>✦</i> MYSTÈRE <i>✦</i> 2027</div>
      </section>

      <section id="envelope" className={`envelope-scene scene ${scene === "envelope" || scene === "closing" ? "scene-active" : "scene-hidden"}`} aria-label="Une lettre pour Moon">
        <div className="scene-kicker"><span>SCÈNE 01</span><i /> LE COURRIER DU DESTIN
        </div>
        <h2 className="scene-title">Une lettre t’attend<span>.</span></h2>
        <p className="scene-note">Un petit mot, écrit rien que pour toi.</p>
        <button className={`envelope-button ${opened ? "is-open" : ""}`} onClick={() => !opened && setOpened(true)} aria-label="Ouvrir la lettre" aria-pressed={opened} disabled={opened}>
          <span className="envelope-shadow" />
          <span className="envelope-back" />
          <span className="letter-peek"><span>Chère Moon,</span><i>Pour cette nouvelle année…</i></span>
          <span className="envelope-front"><i className="fold fold-left" /><i className="fold fold-right" /><i className="fold fold-bottom" /></span>
          <span className="envelope-flap" />
          <span className="wax-seal"><span>F</span></span>
        </button>
        <button className="open-prompt" onClick={() => !opened && setOpened(true)} disabled={opened}>
          {opened ? "Le sceau se brise…" : "Toucher pour ouvrir"} {!opened && <span>↗</span>}
        </button>
      </section>

      <section id="letter" className={`letter-scene scene ${scene === "letter" ? "scene-active" : scene === "closing" ? "scene-closing" : "scene-hidden"}`}>
        <div className="scene-kicker dark-kicker"><span>SCÈNE 02</span><i /> UNE LETTRE À CŒUR OUVERT</div>
        <article className="paper">
          <div className="paper-top"><span>Une note hors scénario</span><Sparkles size={17} /></div>
          <p className="salutation reveal-line">Chère Moon,</p>
          <div className="letter-copy">
            {letter.map((line, i) => <p className="reveal-line" style={{ animationDelay: `${.55 + i * .55}s` }} key={line}>{line}</p>)}
            <div className="wishes reveal-line" style={{ animationDelay: "2.85s" }}>
              <p>Que ton année ait moins de fillers et davantage d’épisodes légendaires.</p>
              <p>Que tes problèmes soient moins coriaces que les antagonistes de tes animés préférés.</p>
              <p>Et que chaque arc narratif se termine par un happy ending.</p>
            </div>
          </div>
          <div className="paper-rule" />
          <p className="closing reveal-line" style={{ animationDelay: "3.35s" }}>Très belle année 2027, Moon.</p>
          <div className="signature-row"><span>Avec toute mon amitié,</span><strong>Fabrice</strong><small>2027 · Fin de la scène</small></div>
        </article>
        <p className="paper-aside">À lire tranquillement. La séance t’appartient.</p>
        <div className="letter-actions">
          <button className="button close-button" onClick={closeLetter}><span aria-hidden="true">↶</span> Replier la lettre</button>
          <button className="button continue-button" onClick={continueToFinal}>Voir le final <ArrowDown size={15} /></button>
        </div>
      </section>

      <section id="final" className={`final-section scene ${scene === "final" ? "scene-active" : "scene-hidden"}`}>
        <div className="fireworks" aria-hidden="true"><i /><i /><i /><i /><i /></div>
        <div className="scene-kicker"><span>SCÈNE 03</span><i /> LE DERNIER PLAN</div>
        <div className="final-content">
          <Stars className="final-star" size={23} strokeWidth={1.2} />
          <h2>À une année<br /><em>pleine de belles scènes.</em></h2>
          <p>Que 2027 t’apporte des histoires à raconter, des raisons de rire et juste assez de rebondissements pour ne jamais t’ennuyer.</p>
          <div className="final-sign">Bonne année, Moon <span>✦</span></div>
          <div className="credits">Fabrice <i>·</i> 2027 <i>·</i> FIN ?</div>
          {!postCredit ? <button className="post-button" onClick={() => setPostCredit(true)}>Attends... il y a une scène après le générique <ArrowRight size={15} /></button> : <div className="post-card"><Sparkles size={17} /><p>Petite confession, Blesing...</p><p>Je ne sais pas encore ce que 2027 nous réserve, mais je dois reconnaître que j’aimerais bien avoir quelques scènes supplémentaires avec toi.</p><p>Promis, je ne demanderai pas de spoiler sur la suite.</p><span>Bonne année, Moon.</span><strong>— Fabrice</strong></div>}
        </div>
      </section>
      <footer className="footer">ÉCRIT ET RÉALISÉ AVEC LE SOURIRE <span>✦</span> POUR MOON</footer>
    </main>
  );
}
