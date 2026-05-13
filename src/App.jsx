import { useState, useEffect, useRef, useCallback } from "react";

const PAIRS = [
  {
    id: 1,
    nature: { label: "Aile de papillon", emoji: "🦋" },
    application: { label: "Panneaux solaires", emoji: "☀️" },
    explication: "Les écailles nanométriques de l'aile du papillon morpho régulent sa température en absorbant ou réfléchissant les rayons infrarouges. Ce mécanisme inspire des panneaux photovoltaïques capables d'éviter la surchauffe, améliorant leur rendement.",
    indice1: "Ce papillon gère sa chaleur sans transpirer…",
    indice2: "Ses écailles absorbent ou réfléchissent la lumière selon la température.",
    indice3: "L'énergie solaire est au cœur de ce lien.",
  },
  {
    id: 2,
    nature: { label: "Cicatrice", emoji: "🩹" },
    application: { label: "Béton autocicatrisant", emoji: "🧱" },
    explication: "Comme la peau se répare après une blessure, le béton autocicatrisant contient des bactéries encapsulées qui, au contact de l'eau s'infiltrant dans une fissure, produisent du carbonate de calcium pour colmater la brèche automatiquement.",
    indice1: "La peau humaine se répare seule…",
    indice2: "Des bactéries dormantes se réveillent au contact de l'eau.",
    indice3: "Ce matériau de construction se répare tout seul.",
  },
  {
    id: 3,
    nature: { label: "Coléoptère de Namibie", emoji: "🪲" },
    application: { label: "Filets capteurs de rosée", emoji: "💧" },
    explication: "Le scarabée Stenocara collecte l'eau du brouillard matinal grâce à son dos aux surfaces alternées hydrophiles et hydrophobes. Des filets géants imitant ce principe captent la rosée dans les zones arides.",
    indice1: "Cet insecte survit dans l'un des déserts les plus chauds du monde…",
    indice2: "Son dos alterne zones qui attirent et zones qui repoussent l'eau.",
    indice3: "La collecte d'eau dans des zones arides est la clé.",
  },
  {
    id: 4,
    nature: { label: "Corail", emoji: "🪸" },
    application: { label: "Ciment neutre en carbone", emoji: "🏗️" },
    explication: "Les polypes de corail absorbent le CO₂ et les minéraux de l'eau de mer pour sécréter du carbonate de calcium. Ce processus inspire une production de ciment qui capture le CO₂ plutôt que d'en émettre.",
    indice1: "Cet organisme marin construit sa propre structure dure…",
    indice2: "Il absorbe le CO₂ pour créer un matériau solide.",
    indice3: "Le secteur de la construction cherche à réduire ses émissions.",
  },
  {
    id: 5,
    nature: { label: "Corbeille de Vénus", emoji: "🧬" },
    application: { label: "30 St Mary Axe", emoji: "🏢" },
    explication: "Cette éponge de mer possède un squelette en treillis de fibres de verre disposées en diagonale — solidité remarquable. La tour londonienne «The Gherkin» reprend cette même morphologie spiralée.",
    indice1: "C'est une éponge marine au squelette en fibres de verre…",
    indice2: "Sa structure en treillis diagonal lui confère une solidité exceptionnelle.",
    indice3: "Un célèbre gratte-ciel londonien partage sa forme.",
  },
  {
    id: 6,
    nature: { label: "Effet Lotus", emoji: "🪷" },
    application: { label: "Surface hydrofuge", emoji: "🌊" },
    explication: "La feuille de lotus possède des micro-reliefs nanométriques qui empêchent l'eau d'adhérer. L'eau perle et emporte les impuretés. Ce principe d'auto-nettoyage est appliqué aux façades, vitrages et tuiles.",
    indice1: "Cette plante aquatique reste toujours propre…",
    indice2: "Des micro-bosses à sa surface empêchent l'eau d'accrocher.",
    indice3: "Des façades de bâtiments utilisent ce principe autonettoyant.",
  },
  {
    id: 7,
    nature: { label: "Manchot", emoji: "🐧" },
    application: { label: "District 11", emoji: "🏘️" },
    explication: "Les manchots se serrent en groupes denses sur la banquise, économisant 5°C de chaleur. Le District 11 à Skolkovo regroupe ses villas en cercle sur ce même principe de mutualisation thermique.",
    indice1: "Cet animal survit dans des conditions de froid extrême en groupe…",
    indice2: "Leur regroupement en cercle crée un bouclier thermique naturel.",
    indice3: "Un projet architectural russe s'est inspiré de cette stratégie.",
  },
  {
    id: 8,
    nature: { label: "Moule", emoji: "🦪" },
    application: { label: "Colle forte bio-inspirée", emoji: "🔬" },
    explication: "Les moules sécrètent des protéines qui leur permettent de se fixer aux rochers, même sous l'eau. Des chercheurs ont reproduit ces protéines pour créer une colle capable de lier des enzymes sur des surfaces métalliques.",
    indice1: "Cet animal de bord de mer s'accroche à tout…",
    indice2: "Ses protéines adhèrent même sous l'eau, sur n'importe quelle surface.",
    indice3: "Cette découverte vient des laboratoires du CNRS.",
  },
  {
    id: 9,
    nature: { label: "Zèbre", emoji: "🦓" },
    application: { label: "Camouflage naval", emoji: "⚓" },
    explication: "Les rayures du zèbre créent une illusion d'optique qui perturbe la perception du mouvement. En 1917, Norman Wilkinson a appliqué ce principe en couvrant des navires britanniques de motifs contrastés pour déjouer les sous-marins.",
    indice1: "Le motif de cet animal intrigue les scientifiques depuis des siècles…",
    indice2: "Ses rayures créent une illusion d'optique qui trompe les prédateurs.",
    indice3: "Cette technique fut utilisée sur des bateaux en 1917.",
  },
  {
    id: 10,
    nature: { label: "Os humain", emoji: "🦴" },
    application: { label: "Tour Eiffel", emoji: "🗼" },
    explication: "L'os humain ne place la matière que là où la résistance est nécessaire. Gustave Eiffel s'est inspiré du fémur humain pour concevoir sa tour : légère, plus légère que le cylindre d'air qui la contient.",
    indice1: "Ce tissu vivant optimise sa structure pour éviter la rupture…",
    indice2: "La matière n'est présente que là où la résistance est demandée.",
    indice3: "La structure la plus célèbre de Paris s'en est inspirée.",
  },
  {
    id: 11,
    nature: { label: "Orchidée", emoji: "🌸" },
    application: { label: "Gardens by the Bay", emoji: "🌳" },
    explication: "Le plan directeur de Gardens by the Bay à Singapour s'inspire de la forme de l'orchidée pour créer un réseau harmonieux de structures architecturales et de technologies environnementales intégrées.",
    indice1: "Cette fleur tropicale est emblématique de Singapour…",
    indice2: "Sa forme inspire un plan directeur mêlant nature et technologie.",
    indice3: "Ce parc futuriste de Singapour est connu dans le monde entier.",
  },
];

const ALL_APPLICATIONS = PAIRS.map(p => p.application);

const RANKS = [
  { min: 0,    label: "Graine", emoji: "🌱", desc: "Vous commencez à germer…",              color: "#8A7A5A", bg: "#F5F0E0", border: "#D4C89A" },
  { min: 200,  label: "Pousse", emoji: "🌿", desc: "La curiosité commence à pousser.",      color: "#4A6A3A", bg: "#EAF2E0", border: "#A8C890" },
  { min: 450,  label: "Arbre",  emoji: "🌳", desc: "Vous prenez racine dans le vivant.",    color: "#2A5A2A", bg: "#D8EED8", border: "#7AB87A" },
  { min: 750,  label: "Forêt",  emoji: "🌲", desc: "Vous êtes en harmonie avec la nature.", color: "#1A4A2A", bg: "#C8E8C0", border: "#5A9A5A" },
];

const XP_RULES = [
  { xp: 100, label: "Génial du 1er coup !",      color: "#2A6A3A", bg: "#DCF0DC" },
  { xp: 60,  label: "La 2ème était la bonne !",  color: "#3A5A8A", bg: "#DCE8F0" },
  { xp: 30,  label: "De peu !",                  color: "#5A3A8A", bg: "#EAE0F5" },
  { xp: 10,  label: "Enfin trouvé !",            color: "#6A5A3A", bg: "#F0EAD8" },
];

const FAIL_MSGS = [
  { label: "Mauvais choix ! −40 XP", penalty: 40, sub: "Vous perdez des points",  color: "#8A3A2A", bg: "#F5E0DC" },
  { label: "Mauvais choix ! −30 XP", penalty: 30, sub: "Vous perdez des points",  color: "#7A4A2A", bg: "#F5EAD8" },
  { label: "Mauvais choix ! −30 XP", penalty: 30, sub: "Ne te décourage pas !",   color: "#5A5A2A", bg: "#F5F5D8" },
];

const TIMER_TOTAL = 30;

function shuffle(arr) { return [...arr].sort(() => Math.random() - 0.5); }
function getWrong(correct, all) { return shuffle(all.filter(a => a.label !== correct.label)).slice(0, 3); }
function getRank(xp) { return [...RANKS].reverse().find(r => xp >= r.min) || RANKS[0]; }
function getNextRank(xp) { return RANKS.find(r => r.min > xp); }

function FloatingXP({ value, id }) {
  const positive = value > 0;
  return (
    <div key={id} style={{
      position: "fixed", top: "22%", left: "50%",
      fontSize: 44, fontWeight: 800, color: positive ? "#2A6A3A" : "#8A3A2A",
      fontFamily: "'DM Sans', sans-serif", pointerEvents: "none", zIndex: 9999,
      animation: "xpFloat 1.3s cubic-bezier(.4,0,.2,1) forwards",
      textShadow: "0 2px 8px rgba(0,0,0,0.08)",
    }}>
      {positive ? `+${value}` : value} XP
    </div>
  );
}

function Timer({ timeLeft }) {
  const r = 19;
  const circ = 2 * Math.PI * r;
  const frac = timeLeft / TIMER_TOTAL;
  const color = timeLeft <= 8 ? "#C04A2A" : timeLeft <= 18 ? "#C0902A" : "#3A7A4A";
  return (
    <div style={{ position: "relative", width: 52, height: 52, flexShrink: 0 }}>
      <svg width="52" height="52" style={{ position: "absolute", top: 0, left: 0, transform: "rotate(-90deg)" }}>
        <circle cx="26" cy="26" r={r} fill="none" stroke="#E0D8CC" strokeWidth="3" />
        <circle cx="26" cy="26" r={r} fill="none" stroke={color} strokeWidth="3"
          strokeDasharray={circ} strokeDashoffset={circ * (1 - frac)}
          style={{ transition: "stroke-dashoffset 1s linear, stroke 0.4s" }} />
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 700, color, fontFamily: "'DM Sans', sans-serif" }}>
        {timeLeft}
      </div>
    </div>
  );
}

export default function STKGame() {
  const [screen, setScreen]               = useState("intro");
  const [challengeMode, setChallengeMode] = useState(false);
  const [pairsOrder]                      = useState(() => shuffle(PAIRS));
  const [idx, setIdx]                     = useState(0);
  const [choices, setChoices]             = useState([]);
  const [attempts, setAttempts]           = useState(0);
  const [wrongCards, setWrongCards]       = useState([]);
  const [totalXP, setTotalXP]             = useState(0);
  const [banner, setBanner]               = useState(null);
  const [revealed, setRevealed]           = useState(false);
  const [successCard, setSuccessCard]     = useState(null);
  const [pressedCard, setPressedCard]     = useState(null);
  const [xpPop, setXpPop]                 = useState(null);
  const [xpPopKey, setXpPopKey]           = useState(0);
  const [timeLeft, setTimeLeft]           = useState(TIMER_TOTAL);
  const [timerOn, setTimerOn]             = useState(false);
  const timerRef = useRef(null);
  const pair = pairsOrder[idx];

  const resetCard = useCallback((mode) => {
    if (!pair) return;
    setChoices(shuffle([pair.application, ...getWrong(pair.application, ALL_APPLICATIONS)]));
    setAttempts(0); setWrongCards([]); setBanner(null);
    setRevealed(false); setSuccessCard(null); setPressedCard(null);
    setTimeLeft(TIMER_TOTAL);
    if (mode ?? challengeMode) { setTimerOn(true); }
  }, [idx, pair, challengeMode]);

  useEffect(() => { resetCard(); }, [idx]);

  // Timer
  useEffect(() => {
    if (!timerOn || !challengeMode) return;
    if (timeLeft <= 0) {
      setTimerOn(false);
      setTotalXP(p => Math.max(0, p - 40));
      popXP(-40);
      setBanner({ type: "fail", data: { label: "Temps écoulé ! −40 XP", sub: "Passe à la suite !", color: "#8A3A2A", bg: "#F5E0DC" } });
      setTimeout(() => { setRevealed(true); setBanner(null); }, 1300);
      return;
    }
    timerRef.current = setTimeout(() => setTimeLeft(t => t - 1), 1000);
    return () => clearTimeout(timerRef.current);
  }, [timeLeft, timerOn, challengeMode]);

  function popXP(val) {
    setXpPop(val); setXpPopKey(k => k + 1);
    setTimeout(() => setXpPop(null), 1300);
  }

  function pick(choice) {
    if (banner?.type === "success" || revealed || timeLeft <= 0) return;
    if (wrongCards.includes(choice.label)) return;

    setPressedCard(choice.label);
    setTimeout(() => setPressedCard(null), 320);

    if (choice.label === pair.application.label) {
      clearTimeout(timerRef.current); setTimerOn(false);
      const rule = XP_RULES[Math.min(attempts, 3)];
      let bonus = 0;
      if (challengeMode && attempts === 0) bonus = timeLeft >= 20 ? 30 : timeLeft >= 12 ? 15 : 0;
      const gained = rule.xp + bonus;
      setTotalXP(p => p + gained);
      popXP(gained);
      setSuccessCard(choice.label);
      setBanner({ type: "success", data: { ...rule, xp: gained, bonus } });
      setTimeout(() => { setRevealed(true); setBanner(null); }, 750);
    } else {
      const fail = FAIL_MSGS[Math.min(attempts, 2)];
      setTotalXP(p => Math.max(0, p - fail.penalty));
      popXP(-fail.penalty);
      setWrongCards(w => [...w, choice.label]);
      setBanner({ type: "fail", data: fail });
      setAttempts(a => a + 1);
      setTimeout(() => setBanner(null), 1600);
    }
  }

  function next() {
    if (idx < pairsOrder.length - 1) setIdx(i => i + 1);
    else setScreen("end");
  }

  function start(mode) {
    setChallengeMode(mode);
    setScreen("game");
    if (mode) { setTimerOn(true); }
    resetCard(mode);
  }

  const rank     = getRank(totalXP);
  const nextRank = getNextRank(totalXP);
  const barPct   = (idx / pairsOrder.length) * 100;
  const indice   = attempts === 1 ? pair?.indice1 : attempts === 2 ? pair?.indice2 : attempts === 3 ? pair?.indice3 : null;

  // ───────── INTRO ─────────
  if (screen === "intro") return (
    <div style={{ minHeight: "100vh", background: "#F5F0E8", display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem", fontFamily: "Georgia, serif", position: "relative", overflow: "hidden" }}>
      <div style={{ maxWidth: 520, width: "100%", textAlign: "center", position: "relative", zIndex: 1 }}>
        <p style={label}>STK Architecture</p>
        <h1 style={{ fontSize: "clamp(2.2rem,5vw,3.4rem)", fontWeight: 700, color: "#1A1A1A", lineHeight: 1.1, margin: "0 0 1.25rem" }}>
          Le vivant<br /><em style={{ fontStyle: "italic", fontWeight: 400 }}>comme modèle</em>
        </h1>
        <div style={{ width: 48, height: 2, background: "#1A1A1A", margin: "0 auto 1.75rem" }} />
        <p style={{ fontSize: 14, color: "#5A5A4A", lineHeight: 1.85, marginBottom: "1.75rem", fontFamily: "'DM Sans', sans-serif" }}>
          Associez chaque élément naturel à son application. Progressez du rang Graine jusqu'à Forêt.
        </p>

        {/* Rank ladder */}
        <div style={{ display: "flex", justifyContent: "center", alignItems: "flex-end", gap: "1.5rem", marginBottom: "2rem" }}>
          {RANKS.map((r, i) => (
            <div key={r.label} style={{ textAlign: "center", transform: `scale(${0.7 + i * 0.1})`, transition: "transform 0.3s" }}>
              <div style={{ fontSize: 28 + i * 4 }}>{r.emoji}</div>
              <div style={{ fontSize: 10, color: "#8A7A6A", fontFamily: "'DM Sans', sans-serif", marginTop: 3 }}>{r.label}</div>
            </div>
          ))}
        </div>

        {/* XP grid */}
        <div style={{ background: "#FFFFFF", borderRadius: 14, padding: "1.2rem 1.5rem", marginBottom: "2rem", border: "1px solid #E0D8CC" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "0.5rem", fontFamily: "'DM Sans', sans-serif" }}>
            {[["1er coup", "+100", "#2A6A3A"], ["2e coup", "+60", "#3A5A8A"], ["3e coup", "+30", "#5A3A8A"], ["4e coup", "+10", "#6A5A3A"]].map(([l, x, c]) => (
              <div key={l} style={{ textAlign: "center", padding: "0.5rem 0" }}>
                <div style={{ fontSize: 17, fontWeight: 800, color: c }}>{x} XP</div>
                <div style={{ fontSize: 10, color: "#8A7A6A", marginTop: 2 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: "flex", gap: "0.75rem", justifyContent: "center", flexWrap: "wrap" }}>
          <button onClick={() => start(false)} style={btn("#1A1A1A", "#F5F0E8")}>🌿 Mode exploration</button>
          <button onClick={() => start(true)}  style={btn("#2C5F2E", "#FFFFFF")}>⏱ Mode défi — 30s</button>
        </div>
      </div>
      <svg viewBox="0 0 400 200" style={{ position: "fixed", bottom: 0, left: 0, width: "38vw", opacity: 0.05, pointerEvents: "none" }}>
        <path d="M-50 200 Q100 50 250 100 Q350 130 450 0" stroke="#1A1A1A" strokeWidth="44" fill="none" strokeLinecap="round" />
      </svg>
    </div>
  );

  // ───────── END ─────────
  if (screen === "end") {
    const fr = getRank(totalXP);
    return (
      <div style={{ minHeight: "100vh", background: fr.bg, display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem", fontFamily: "Georgia, serif", transition: "background 1s" }}>
        <div style={{ maxWidth: 440, textAlign: "center" }}>
          <div style={{ fontSize: 88, animation: "sprout 0.9s ease", display: "block" }}>{fr.emoji}</div>
          <p style={{ ...label, color: fr.color, marginTop: "1.25rem" }}>Rang atteint</p>
          <h1 style={{ fontSize: "clamp(2.5rem,6vw,4rem)", fontWeight: 700, color: fr.color, margin: "0.25rem 0 0.5rem" }}>{fr.label}</h1>
          <p style={{ fontSize: 14, color: fr.color, opacity: 0.75, marginBottom: "1.25rem", fontFamily: "'DM Sans', sans-serif" }}>{fr.desc}</p>
          <div style={{ fontSize: "4rem", fontWeight: 800, color: fr.color, fontFamily: "'DM Sans', sans-serif", marginBottom: "1.5rem" }}>
            {totalXP} <span style={{ fontSize: "1.4rem", opacity: 0.5 }}>XP</span>
          </div>
          <div style={{ display: "flex", justifyContent: "center", gap: "1.25rem", marginBottom: "2rem" }}>
            {RANKS.map(r => (
              <div key={r.label} style={{ textAlign: "center", opacity: totalXP >= r.min ? 1 : 0.25, transition: "opacity 0.5s" }}>
                <div style={{ fontSize: 26 }}>{r.emoji}</div>
                <div style={{ fontSize: 10, color: fr.color, fontFamily: "'DM Sans', sans-serif", marginTop: 2 }}>{r.label}</div>
              </div>
            ))}
          </div>
          <p style={{ fontSize: 14, color: fr.color, lineHeight: 1.8, opacity: 0.8, marginBottom: "2rem", fontFamily: "'DM Sans', sans-serif" }}>
            Vous avez exploré {pairsOrder.length} liens entre le vivant et les innovations humaines.<br />
            <em>Concevoir juste, concevoir responsable.</em>
          </p>
          <button onClick={() => { setIdx(0); setTotalXP(0); setScreen("intro"); }} style={btn(fr.color, "#FFFFFF")}>Rejouer</button>
        </div>
      </div>
    );
  }

  // ───────── GAME ─────────
  return (
    <div style={{ minHeight: "100vh", background: "#F5F0E8", fontFamily: "'DM Sans', sans-serif", position: "relative" }}>

      {xpPop !== null && <FloatingXP value={xpPop} id={xpPopKey} />}

      {/* Header */}
      <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0.9rem 1.75rem", borderBottom: "1px solid #E0D8CC", background: "#F5F0E8", position: "sticky", top: 0, zIndex: 20 }}>
        <div style={{ fontFamily: "Georgia, serif", fontSize: 17, fontWeight: 700, letterSpacing: "0.04em", color: "#1A1A1A" }}>STK</div>
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", background: rank.bg, border: `1px solid ${rank.border}`, borderRadius: 24, padding: "0.28rem 0.8rem", transition: "background 0.5s, border 0.5s" }}>
            <span style={{ fontSize: 15 }}>{rank.emoji}</span>
            <span style={{ fontSize: 12, fontWeight: 700, color: rank.color }}>{rank.label}</span>
          </div>
          {challengeMode && !revealed && <Timer timeLeft={timeLeft} />}
          <div style={{ background: "#1A1A1A", color: "#F5F0E8", borderRadius: 24, padding: "0.3rem 0.9rem", fontSize: 13, fontWeight: 800, fontVariantNumeric: "tabular-nums" }}>
            {totalXP} XP
          </div>
          <span style={{ fontSize: 12, color: "#8A7A6A" }}>{idx + 1}/{pairsOrder.length}</span>
        </div>
      </header>

      {/* Progress */}
      <div style={{ height: 3, background: "#E0D8CC" }}>
        <div style={{ height: "100%", background: rank.color, width: `${barPct}%`, transition: "width 0.6s ease, background 0.5s" }} />
      </div>

      <main style={{ maxWidth: 620, margin: "0 auto", padding: "1.5rem 1.25rem 3rem" }}>

        {/* Banner */}
        {banner && (
          <div style={{ background: banner.data.bg, border: `1px solid ${banner.data.color}25`, borderRadius: 10, padding: "0.7rem 1.2rem", marginBottom: "1.1rem", display: "flex", justifyContent: "space-between", alignItems: "center", animation: "fadeUp 0.25s ease" }}>
            <span style={{ fontSize: 13, fontWeight: 700, color: banner.data.color }}>{banner.data.label}</span>
            <span style={{ fontSize: 12, color: banner.data.color, opacity: 0.75 }}>
              {banner.type === "success" && banner.data.bonus > 0 ? `⚡ +${banner.data.bonus} XP rapidité !` : banner.data.sub}
            </span>
          </div>
        )}

        {/* Nature card */}
        <div style={{ textAlign: "center", marginBottom: "1.5rem" }}>
          <p style={label}>Élément du vivant</p>
          <div style={{
            display: "inline-block", background: "#FFFFFF", borderRadius: 18, padding: "1.75rem 2.75rem",
            border: successCard ? `2px solid ${rank.color}` : "1px solid #E0D8CC",
            boxShadow: successCard ? `0 8px 28px ${rank.color}30` : "0 2px 10px rgba(26,26,26,0.05)",
            transform: successCard ? "scale(1.05) rotate(0.6deg)" : "scale(1)",
            transition: "all 0.45s cubic-bezier(.4,0,.2,1)",
          }}>
            <div style={{ fontSize: 50, marginBottom: "0.5rem" }}>{pair.nature.emoji}</div>
            <div style={{ fontSize: 18, fontWeight: 600, color: "#1A1A1A", fontFamily: "Georgia, serif" }}>{pair.nature.label}</div>
          </div>
        </div>

        {/* Indice */}
        {indice && (
          <div style={{ background: "#FFFBF0", border: "1px solid #E0C87A40", borderRadius: 10, padding: "0.8rem 1.1rem", marginBottom: "1.1rem", display: "flex", gap: "0.6rem", alignItems: "flex-start", animation: "fadeUp 0.35s ease" }}>
            <span style={{ fontSize: 14, lineHeight: 1.8 }}>💡</span>
            <div>
              <span style={{ fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase", color: "#8A6A2A", display: "block", marginBottom: 2 }}>Indice {attempts}</span>
              <span style={{ fontSize: 13, color: "#5A4A2A", lineHeight: 1.65 }}>{indice}</span>
            </div>
          </div>
        )}

        <p style={{ ...label, marginBottom: "0.8rem", textAlign: "center" }}>Quelle application est inspirée de cet élément ?</p>

        {/* Choices */}
        {!revealed ? (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.6rem", marginBottom: "1.25rem" }}>
            {choices.map(c => {
              const wrong   = wrongCards.includes(c.label);
              const correct = successCard === c.label;
              const pressed = pressedCard === c.label;
              return (
                <button key={c.label} onClick={() => pick(c)} disabled={wrong || !!successCard || timeLeft <= 0}
                  style={{
                    background: correct ? rank.bg : wrong ? "#F5E0DC" : "#FFFFFF",
                    border: `1.5px solid ${correct ? rank.color : wrong ? "#C04A2A60" : "#E0D8CC"}`,
                    borderRadius: 14, padding: "1.15rem 0.9rem", textAlign: "center",
                    cursor: wrong || successCard ? "default" : "pointer",
                    opacity: wrong ? 0.4 : 1,
                    transition: "all 0.18s cubic-bezier(.4,0,.2,1)",
                    transform: correct
                      ? "scale(1.06) rotate(0.8deg)"
                      : pressed
                      ? "scale(0.91) rotate(-0.7deg)"
                      : "scale(1)",
                    boxShadow: correct ? `0 6px 18px ${rank.color}40` : "none",
                  }}
                  onMouseEnter={e => { if (!wrong && !successCard) { e.currentTarget.style.transform = "scale(1.03) rotate(0.3deg)"; e.currentTarget.style.borderColor = "#1A1A1A"; } }}
                  onMouseLeave={e => { if (!wrong && !successCard && !correct) { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.borderColor = "#E0D8CC"; } }}
                >
                  <div style={{ fontSize: 28, marginBottom: "0.35rem" }}>{c.emoji}</div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: correct ? rank.color : wrong ? "#C04A2A" : "#1A1A1A", lineHeight: 1.35 }}>{c.label}</div>
                  {correct && <div style={{ fontSize: 14, marginTop: 4, color: rank.color }}>✓</div>}
                  {wrong   && <div style={{ fontSize: 14, marginTop: 4, color: "#C04A2A" }}>✗</div>}
                </button>
              );
            })}
          </div>
        ) : (
          /* Explanation */
          <div style={{ background: "#FFFFFF", borderRadius: 16, padding: "1.6rem", border: "1px solid #E0D8CC", marginBottom: "1.6rem", animation: "fadeUp 0.45s ease" }}>
            <div style={{ display: "flex", gap: "0.6rem", alignItems: "center", marginBottom: "1rem", flexWrap: "wrap" }}>
              <span style={{ fontSize: 28 }}>{pair.nature.emoji}</span>
              <span style={{ color: "#8A7A6A", fontSize: 16 }}>→</span>
              <span style={{ fontSize: 28 }}>{pair.application.emoji}</span>
              <div style={{ marginLeft: "0.25rem" }}>
                <div style={{ fontFamily: "Georgia, serif", fontSize: 14, fontWeight: 600, color: "#1A1A1A" }}>{pair.nature.label} & {pair.application.label}</div>
                <div style={{ fontSize: 10, letterSpacing: "0.13em", textTransform: "uppercase", color: "#8A7A6A", marginTop: 1 }}>Lien biomimétique</div>
              </div>
            </div>
            <div style={{ height: 1, background: "#E0D8CC", marginBottom: "1rem" }} />
            <p style={{ fontSize: 14, color: "#3A3A2A", lineHeight: 1.85, margin: 0 }}>{pair.explication}</p>
          </div>
        )}

        {/* Next / progress nudge */}
        {revealed && (
          <div style={{ textAlign: "center", animation: "fadeUp 0.3s ease" }}>
            {nextRank && nextRank.min - totalXP <= 60 && (
              <p style={{ fontSize: 13, color: rank.color, marginBottom: "0.75rem", fontWeight: 600 }}>
                {nextRank.emoji} Plus que {nextRank.min - totalXP} XP pour atteindre <strong>{nextRank.label}</strong> !
              </p>
            )}
            <button onClick={next} style={btn("#1A1A1A", "#F5F0E8")}>
              {idx < pairsOrder.length - 1 ? "Paire suivante →" : "Voir mes résultats"}
            </button>
          </div>
        )}

        {!revealed && attempts > 0 && attempts < 4 && (
          <p style={{ textAlign: "center", fontSize: 12, color: "#8A7A6A", marginTop: "0.6rem" }}>
            {4 - attempts} {4 - attempts === 1 ? "tentative restante" : "tentatives restantes"}
          </p>
        )}
      </main>

      <style>{`
        @keyframes fadeUp  { from{opacity:0;transform:translateY(7px)} to{opacity:1;transform:translateY(0)} }
        @keyframes xpFloat { 0%{opacity:0;transform:translateX(-50%) scale(.55)} 18%{opacity:1;transform:translateX(-50%) scale(1.2)} 65%{opacity:1;transform:translateX(-50%) scale(1)} 100%{opacity:0;transform:translateX(-50%) translateY(-50px) scale(.85)} }
        @keyframes sprout  { 0%{transform:scale(0) rotate(-25deg)} 65%{transform:scale(1.25) rotate(6deg)} 100%{transform:scale(1) rotate(0)} }
      `}</style>
    </div>
  );
}

const label = { fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase", color: "#8A7A6A", margin: "0 0 0.6rem", fontFamily: "'DM Sans', sans-serif" };
function btn(bg, color) {
  return { background: bg, color, border: "none", borderRadius: 40, padding: "0.85rem 2.25rem", fontSize: 13, letterSpacing: "0.08em", textTransform: "uppercase", cursor: "pointer", fontFamily: "'DM Sans', sans-serif", fontWeight: 700, transition: "transform 0.18s, box-shadow 0.18s" };
}