"use client";

import { useEffect, useState } from "react";
import { ArrowDown, ArrowRight, MoonStar, Sparkles, Stars } from "lucide-react";

type Scene = "envelope" | "letter" | "closing" | "final";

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
    salutation: "Chère Moon,",
    preview: "Pour cette nouvelle année…",
    sealInitial: "F",
    opening: "Le sceau se brise…",
    openPrompt: "Toucher pour ouvrir",
  },
  letter: {
    paragraphs: [
      "Pour cette nouvelle année, je pourrais te souhaiter la santé, la réussite, le bonheur et toutes ces belles choses qu'on retrouve dans les discours de fin de film.",
      "Mais je vais surtout te souhaiter une année pleine de belles découvertes, de moments mémorables et de fous rires.",
      "Continue d'être cette personne avec qui les conversations ont parfois des allures de scénario imprévisible.",
      "Il y a des personnes qui rendent une journée plus légère simplement par leur présence. Tu fais partie de celles-là.",
      "Je suis vraiment content que nos chemins se soient croisés, et j'espère qu'on aura encore beaucoup de conversations, de rires et de beaux souvenirs à ajouter à notre histoire.",
      "J'aime nos échanges parce qu'ils peuvent passer du sérieux au complètement absurde en quelques phrases, et qu'ils arrivent souvent à me faire sourire après coup.",
      "J'espère que tu trouveras du temps pour ce qui te fait vibrer : les nouveaux épisodes, les projets qui t'enthousiasment, les personnes qui te font du bien et les pauses qui font du bien aussi.",
      "Et si l'année traverse un chapitre plus compliqué, rappelle-toi que tu n'as pas besoin d'être au meilleur de ta forme tous les jours. Tu peux ralentir, souffler, puis reprendre quand tu le sentiras.",
      "Et surtout, ne change pas. Le personnage est déjà très bien écrit.",
    ],
    wishes: [
      "Que ton année ait moins de fillers, plus d'épisodes légendaires et plein de petites scènes qui deviennent de bons souvenirs.",
      "Que tes problèmes soient moins coriaces que les antagonistes de tes animés préférés, et que tu trouves toujours une bonne alliée dans ton équipe.",
      "Et que chaque arc narratif t'apporte quelque chose de beau, avec un happy ending quand tu en as le plus besoin.",
    ],
    closing: "Très belle année 2027, Moon.",
    signatureIntro: "Avec toute mon amitié,",
    signatureName: "Fabrice",
    credits: "2027 · Fin de la scène",
    aside: "À lire tranquillement. La séance t’appartient.",
    closeButton: "Replier la lettre",
    continueButton: "Voir le final",
  },
  final: {
    titleFirstLine: "À une année",
    titleEmphasis: "pleine de belles scènes.",
    message: "Que 2027 t’apporte des histoires à raconter, des raisons de rire et juste assez de rebondissements pour ne jamais t’ennuyer.",
    sign: "Bonne année, Moon",
    creditName: "Fabrice",
    creditYear: "2027",
    creditEnding: "FIN ?",
    postButton: "Attends... il y a une scène après le générique",
    postCard: [
      "Petite confession, Blesing...",
      "Je ne sais pas encore ce que 2027 nous réserve, mais je dois reconnaître que j’aimerais bien avoir quelques scènes supplémentaires avec toi.",
      "Promis, je ne demanderai pas de spoiler sur la suite.",
    ],
    postSign: "Bonne année, Moon.",
    signatureName: "— Fabrice",
  },
} as const;

export default function Home() {
  const [scene, setScene] = useState<Scene>("envelope");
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
        <a href="#top" className="brand" aria-label={content.header.homeLabel}>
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

      <section id="envelope" className={`envelope-scene scene ${scene === "envelope" || scene === "closing" ? "scene-active" : "scene-hidden"}`} aria-label={content.envelope.ariaLabel}>
        <h2 className="scene-title">{content.envelope.title}<span>.</span></h2>
        <p className="scene-note">{content.envelope.note}</p>
        <button className={`envelope-button ${opened ? "is-open" : ""}`} onClick={() => !opened && setOpened(true)} aria-label={content.envelope.openLabel} aria-pressed={opened} disabled={opened}>
          <span className="envelope-shadow" />
          <span className="envelope-back" />
          <span className="letter-peek"><span>{content.envelope.salutation}</span><i>{content.envelope.preview}</i></span>
          <span className="envelope-front"><i className="fold fold-left" /><i className="fold fold-right" /><i className="fold fold-bottom" /></span>
          <span className="envelope-flap" />
          <span className="wax-seal"><span>{content.envelope.sealInitial}</span></span>
        </button>
        <button className="open-prompt" onClick={() => !opened && setOpened(true)} disabled={opened}>
          {opened ? content.envelope.opening : content.envelope.openPrompt} {!opened && <span>↗</span>}
        </button>
      </section>

      <section id="letter" className={`letter-scene scene ${scene === "letter" ? "scene-active" : scene === "closing" ? "scene-closing" : "scene-hidden"}`}>
        <article className="paper">
          <p className="salutation reveal-line">{content.envelope.salutation}</p>
          <div className="letter-copy">
            {content.letter.paragraphs.map((line, i) => <p className="reveal-line" style={{ animationDelay: `${.28 + i * .32}s` }} key={line}>{line}</p>)}
            <div className="wishes reveal-line" style={{ animationDelay: "3.2s" }}>
              {content.letter.wishes.map((wish) => <p key={wish}>{wish}</p>)}
            </div>
          </div>
          <div className="paper-rule" />
          <p className="closing reveal-line" style={{ animationDelay: "3.65s" }}>{content.letter.closing}</p>
          <div className="signature-row"><span>{content.letter.signatureIntro}</span><strong>{content.letter.signatureName}</strong><small>{content.letter.credits}</small></div>
        </article>
        <p className="paper-aside">{content.letter.aside}</p>
        <div className="letter-actions">
          <button className="button close-button" onClick={closeLetter}><span aria-hidden="true">↶</span> {content.letter.closeButton}</button>
          <button className="button continue-button" onClick={continueToFinal}>{content.letter.continueButton} <ArrowDown size={15} /></button>
        </div>
      </section>

      <section id="final" className={`final-section scene ${scene === "final" ? "scene-active" : "scene-hidden"}`}>
        <div className="fireworks" aria-hidden="true"><i /><i /><i /><i /><i /></div>
        <div className="final-content">
          <Stars className="final-star" size={23} strokeWidth={1.2} />
          <h2>{content.final.titleFirstLine}<br /><em>{content.final.titleEmphasis}</em></h2>
          <p>{content.final.message}</p>
          <div className="final-sign">{content.final.sign} <span>✦</span></div>
          {!postCredit ? <button className="post-button" onClick={() => setPostCredit(true)}>{content.final.postButton} <ArrowRight size={15} /></button> : <div className="post-card"><Sparkles size={17} />{content.final.postCard.map((line) => <p key={line}>{line}</p>)}<span>{content.final.postSign}</span><strong>{content.final.signatureName}</strong></div>}
        </div>
      </section>
      <footer className="footer"><span aria-hidden="true">✦</span></footer>
    </main>
  );
}
