import { useState, useEffect, useRef, useCallback } from "react";
import { CLASSES, SCENES, RANDOM_EVENTS, COMBAT_ENNEMIS } from "./story";

const STAT_LABELS = {
  courage: { label: "Courage", color: "#C0392B", emoji: "⚔️" },
  intelligence: { label: "Intelligence", color: "#1a6b8a", emoji: "🧠" },
  lachete: { label: "Lâcheté", color: "#7B5EA7", emoji: "🏃" },
  incomprehension: { label: "Incompréhension", color: "#D4A843", emoji: "❓" },
  charisme: { label: "Charisme", color: "#2D6A4F", emoji: "✨" },
};

function StatBar({ stat, value, flash }) {
  const info = STAT_LABELS[stat];
  if (!info) return null;
  return (
    <div style={{ marginBottom: 8 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 3 }}>
        <span style={{ fontSize: 11, color: "#a89070", fontFamily: "serif" }}>{info.emoji} {info.label}</span>
        <span style={{ fontSize: 11, color: flash ? "#FFD700" : info.color, fontWeight: 700, transition: "color 0.3s" }}>{value}</span>
      </div>
      <div style={{ background: "rgba(255,255,255,0.05)", borderRadius: 100, height: 4, overflow: "hidden" }}>
        <div style={{ width: `${Math.min(value * 7, 100)}%`, height: "100%", background: info.color, borderRadius: 100, transition: "width 0.5s" }} />
      </div>
    </div>
  );
}

function HPBar({ pv, pvMax }) {
  const pct = Math.max(0, (pv / pvMax) * 100);
  const color = pct > 60 ? "#2D6A4F" : pct > 30 ? "#D4A843" : "#C0392B";
  return (
    <div style={{ marginBottom: 12 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
        <span style={{ fontSize: 11, color: "#a89070", fontFamily: "serif" }}>❤️ Points de vie</span>
        <span style={{ fontSize: 11, color, fontWeight: 700 }}>{pv}/{pvMax}</span>
      </div>
      <div style={{ background: "rgba(255,255,255,0.05)", borderRadius: 100, height: 6, overflow: "hidden" }}>
        <div style={{ width: `${pct}%`, height: "100%", background: color, borderRadius: 100, transition: "width 0.5s" }} />
      </div>
    </div>
  );
}

function TypewriterText({ text, speed = 18, onDone }) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);
  const idx = useRef(0);

  useEffect(() => {
    setDisplayed("");
    setDone(false);
    idx.current = 0;
    const interval = setInterval(() => {
      if (idx.current < text.length) {
        setDisplayed(text.slice(0, idx.current + 1));
        idx.current++;
      } else {
        clearInterval(interval);
        setDone(true);
        if (onDone) onDone();
      }
    }, speed);
    return () => clearInterval(interval);
  }, [text]);

  return <span>{displayed}{!done && <span style={{ opacity: 0.5 }}>▋</span>}</span>;
}

// NOUVEAU COMPOSANT COMBAT - remplace l'ancien
function CombatScreen({ enemyId, stats, onVictoire, onDefaite, onFuite }) {
  const baseEnemy = COMBAT_ENNEMIS[enemyId];
  const [enemyPv, setEnemyPv] = useState(baseEnemy.pvMax);
  const [playerPv, setPlayerPv] = useState(stats.pv || 20);
  const [log, setLog] = useState([`⚔️ ${baseEnemy.nom} vous affronte !`, baseEnemy.description]);
  const [phase, setPhase] = useState("player");
  const [endType, setEndType] = useState(null);
  const [elan, setElan] = useState(0); // compteur d'attaques consécutives pour coup critique
  const [parades, setParades] = useState(0); // tours où l'ennemi a paré
  const [volAttempted, setVolAttempted] = useState(false); // gobelin vol tentative
  const [renforts, setRenforts] = useState(0); // renforts gobelin
  const logRef = useRef(null);
  const pvMaxPlayer = stats.pv || 20;

  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
  }, [log]);

  const rollDice = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

  const addLog = (...msgs) => setLog(prev => [...prev, ...msgs]);

  const attaque = () => {
    if (phase !== "player") return;
    const newElan = elan + 1;
    setElan(newElan);

    const bonusCourage = Math.floor((stats.courage || 3) / 2);
    let dmg = rollDice(2, 8) + bonusCourage;
    let msgs = [];

    // Coup critique après 3 attaques consécutives
    if (newElan >= 3) {
      dmg = dmg * 2;
      msgs.push(`🔥 COUP CRITIQUE ! (${newElan} attaques d'affilée)`);
      setElan(0);
    }

    // Chevalier Noir peut parer (1 fois sur 2)
    if (enemyId === "chevalier_noir" && parades % 2 === 0 && parades > 0) {
      const dmgReduit = Math.floor(dmg / 2);
      msgs.push(`🛡️ ${baseEnemy.nom} pare partiellement ! ${dmgReduit} dégâts seulement.`);
      dmg = dmgReduit;
    }
    setParades(p => p + 1);

    const newEnemyPv = Math.max(0, enemyPv - dmg);
    setEnemyPv(newEnemyPv);
    msgs.push(`🎲 Vous frappez ! ${dmg} dégâts.`);

    if (newEnemyPv <= 0) {
      msgs.push(baseEnemy.victoireTexte);
      msgs.push("🏆 Victoire !");
      addLog(...msgs);
      setPhase("end");
      setEndType("victoire");
      setTimeout(() => onVictoire(baseEnemy.loot), 2500);
    } else {
      msgs.push(`${baseEnemy.emoji} ${baseEnemy.nom} : ${newEnemyPv}/${baseEnemy.pvMax} PV`);
      addLog(...msgs);
      setPhase("enemy");
      setTimeout(() => tourEnnemi(newEnemyPv, playerPv), 1200);
    }
  };

  const tourEnnemi = (curEnemyPv, curPlayerPv) => {
    let msgs = [];
    let newPv = curPlayerPv;

    // Capacité spéciale Gobelin Syndiqué : vol d'item + renforts
    if (enemyId === "gobelin") {
      if (!volAttempted && Math.random() < 0.4) {
        setVolAttempted(true);
        msgs.push("📋 Le gobelin agite son tract syndical ! Vous êtes distrait !");
        const dmgBonus = rollDice(2, 5);
        newPv = Math.max(0, curPlayerPv - dmgBonus);
        msgs.push(`Profitant de votre confusion, il vous frappe ! ${dmgBonus} dégâts supplémentaires.`);
        setPlayerPv(newPv);
      }
      if (renforts < 1 && curEnemyPv < baseEnemy.pvMax * 0.4 && Math.random() < 0.5) {
        setRenforts(r => r + 1);
        const renfortDmg = rollDice(2, 4);
        newPv = Math.max(0, newPv - renfortDmg);
        msgs.push("📣 Le gobelin siffle ! Un collègue syndiqué débarque et vous donne un coup de pamphlet !");
        msgs.push(`${renfortDmg} dégâts de paperasse administrative.`);
        setPlayerPv(newPv);
      }
    }

    // Attaque normale
    const dmgBase = rollDice(...baseEnemy.attaque);
    const defense = baseEnemy.defense || 0;
    const bonusCharisme = stats.charisme > 8 ? 1 : 0;
    const dmg = Math.max(0, dmgBase - defense - bonusCharisme);
    newPv = Math.max(0, newPv - dmg);
    setPlayerPv(newPv);

    msgs.push(`${baseEnemy.emoji} ${baseEnemy.nom} attaque ! ${dmg} dégâts.`);

    if (newPv <= 0) {
      msgs.push(baseEnemy.defaiteTexte);
      msgs.push("💀 Vous êtes à terre...");
      addLog(...msgs);
      setPhase("end");
      setEndType("defaite");
      setTimeout(() => onDefaite(), 2500);
    } else {
      const alerte = newPv < pvMaxPlayer * 0.3 ? " ⚠️ PV CRITIQUE !" : "";
      msgs.push(`❤️ Vos PV : ${newPv}/${pvMaxPlayer}${alerte}`);
      addLog(...msgs);
      setPhase("player");
    }
  };

  const esquive = () => {
    if (phase !== "player") return;
    setElan(0); // reset élan si on esquive

    // Esquive moins fiable : base 30% + bonus lâcheté
    const bonusLachete = (stats.lachete || 5) * 3;
    const chance = Math.min(65, 30 + bonusLachete); // max 65%
    const reussite = Math.random() * 100 < chance;

    if (reussite) {
      addLog("💨 Vous esquivez avec grâce !", "⚡ L'ennemi est déséquilibré — votre prochain coup fait +2 dégâts.");
      setElan(-1); // bonus dégâts prochain coup
    } else {
      // En cas d'échec, l'ennemi frappe plus fort (il anticipait)
      const dmg = rollDice(...baseEnemy.attaque) + 2;
      const newPv = Math.max(0, playerPv - dmg);
      setPlayerPv(newPv);
      addLog(`💨 Esquive ratée ! ${baseEnemy.nom} anticipait.`, `${dmg} dégâts (coup anticipé) !`, `❤️ Vos PV : ${newPv}/${pvMaxPlayer}`);
      if (newPv <= 0) {
        addLog(baseEnemy.defaiteTexte, "💀 Vous êtes à terre...");
        setPhase("end");
        setEndType("defaite");
        setTimeout(() => onDefaite(), 2000);
        return;
      }
      setPhase("enemy");
      setTimeout(() => tourEnnemi(enemyPv, newPv), 1200);
    }
  };

  const fuir = () => {
    // La fuite n'est pas garantie — dépend de la lâcheté
    const chance = Math.min(80, (stats.lachete || 5) * 8);
    const reussite = Math.random() * 100 < chance;
    if (reussite) {
      addLog(baseEnemy.fuiteTexte, "🏃 Vous fuyez avec succès !");
      setTimeout(() => onFuite(), 1500);
    } else {
      const dmg = rollDice(...baseEnemy.attaque);
      const newPv = Math.max(0, playerPv - dmg);
      setPlayerPv(newPv);
      addLog(`🏃 Fuite ratée ! ${baseEnemy.nom} vous rattrape !`, `${dmg} dégâts dans le dos.`, `❤️ Vos PV : ${newPv}/${pvMaxPlayer}`);
      if (newPv <= 0) {
        addLog(baseEnemy.defaiteTexte, "💀 Vous êtes à terre...");
        setPhase("end");
        setEndType("defaite");
        setTimeout(() => onDefaite(), 2000);
      }
    }
  };

  const pvPct = Math.max(0, (playerPv / pvMaxPlayer) * 100);
  const enemyPct = Math.max(0, (enemyPv / baseEnemy.pvMax) * 100);

  return (
    <div style={{ background: "rgba(0,0,0,0.6)", border: "1px solid rgba(192,57,43,0.4)", borderRadius: 12, padding: "24px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <div style={{ fontSize: 11, color: "#C0392B", letterSpacing: 2, textTransform: "uppercase", fontFamily: "'Cinzel', serif" }}>⚔️ Combat</div>
        {elan >= 2 && <div style={{ fontSize: 11, color: "#D4A843", fontWeight: 700 }}>🔥 Élan x{elan} — encore {3 - elan} pour critique !</div>}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
        <div style={{ background: "rgba(255,255,255,0.03)", borderRadius: 8, padding: "12px" }}>
          <div style={{ fontSize: 12, color: "#a89070", marginBottom: 6 }}>Vous</div>
          <div style={{ background: "rgba(255,255,255,0.05)", borderRadius: 100, height: 8, overflow: "hidden", marginBottom: 4 }}>
            <div style={{ width: `${pvPct}%`, height: "100%", background: pvPct > 50 ? "#2D6A4F" : pvPct > 25 ? "#D4A843" : "#C0392B", transition: "width 0.4s" }} />
          </div>
          <div style={{ fontSize: 11, color: pvPct < 30 ? "#C0392B" : "#c8a87a", fontWeight: pvPct < 30 ? 700 : 400 }}>❤️ {playerPv}/{pvMaxPlayer} PV{pvPct < 30 ? " ⚠️" : ""}</div>
        </div>
        <div style={{ background: "rgba(255,255,255,0.03)", borderRadius: 8, padding: "12px" }}>
          <div style={{ fontSize: 12, color: "#C0392B", marginBottom: 6 }}>{baseEnemy.emoji} {baseEnemy.nom}</div>
          <div style={{ background: "rgba(255,255,255,0.05)", borderRadius: 100, height: 8, overflow: "hidden", marginBottom: 4 }}>
            <div style={{ width: `${enemyPct}%`, height: "100%", background: "#C0392B", transition: "width 0.4s" }} />
          </div>
          <div style={{ fontSize: 11, color: "#c8a87a" }}>❤️ {enemyPv}/{baseEnemy.pvMax} PV</div>
        </div>
      </div>

      <div ref={logRef} style={{ background: "rgba(0,0,0,0.3)", borderRadius: 8, padding: "12px", height: 160, overflowY: "auto", marginBottom: 16 }}>
        {log.map((l, i) => (
          <div key={i} style={{ fontSize: 12, color: l.includes("CRITIQUE") || l.includes("Victoire") ? "#D4A843" : l.includes("💀") || l.includes("⚠️") ? "#C0392B" : "#a89070", marginBottom: 6, lineHeight: 1.5, fontWeight: l.includes("CRITIQUE") ? 700 : 400 }}>{l}</div>
        ))}
      </div>

      {phase === "player" && (
        <div>
          <div style={{ display: "flex", gap: 8, marginBottom: 8 }}>
            <button onClick={attaque} style={{ flex: 2, background: "rgba(192,57,43,0.2)", border: "1px solid rgba(192,57,43,0.4)", color: "#C0392B", padding: "11px", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 700, fontFamily: "serif" }}>
              ⚔️ Attaquer {elan >= 2 ? `(🔥×${elan})` : ""}
            </button>
            <button onClick={esquive} style={{ flex: 1, background: "rgba(212,168,67,0.1)", border: "1px solid rgba(212,168,67,0.3)", color: "#D4A843", padding: "11px", borderRadius: 8, cursor: "pointer", fontSize: 12, fontFamily: "serif" }}>
              💨 Esquiver
            </button>
            <button onClick={fuir} style={{ flex: 1, background: "rgba(123,94,167,0.1)", border: "1px solid rgba(123,94,167,0.3)", color: "#7B5EA7", padding: "11px", borderRadius: 8, cursor: "pointer", fontSize: 12, fontFamily: "serif" }}>
              🏃 Fuir
            </button>
          </div>
          <div style={{ fontSize: 10, color: "#3a2810", textAlign: "center" }}>
            Esquive : ~{Math.min(65, 30 + (stats.lachete || 5) * 3)}% · Fuite : ~{Math.min(80, (stats.lachete || 5) * 8)}% · Critique : 3 attaques d'affilée
          </div>
        </div>
      )}
      {phase === "enemy" && (
        <div style={{ textAlign: "center", color: "#C0392B", fontSize: 13, padding: "10px", fontStyle: "italic" }}>{baseEnemy.nom} prépare son attaque...</div>
      )}
      {phase === "end" && (
        <div style={{ textAlign: "center", fontSize: 15, fontWeight: 700, color: endType === "victoire" ? "#2D6A4F" : "#C0392B", padding: "10px", fontFamily: "'Cinzel', serif" }}>
          {endType === "victoire" ? "🏆 Victoire !" : "💀 Défaite..."}
        </div>
      )}
    </div>
  );
}


function EndCard({ stats, inventaire, selectedClass, history, onRestart }) {
  const canvasRef = useRef(null);
  const [downloaded, setDownloaded] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const W = 600, H = 400;
    canvas.width = W; canvas.height = H;

    ctx.fillStyle = "#0d0a06";
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = "rgba(212,168,67,0.3)";
    ctx.strokeRect(10, 10, W-20, H-20);
    ctx.strokeRect(14, 14, W-28, H-28);

    ctx.fillStyle = "#D4A843";
    ctx.font = "bold 28px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText("CAMELOT, C'EST NUL. RPG", W/2, 55);

    ctx.fillStyle = "#a89070";
    ctx.font = "italic 14px Georgia, serif";
    ctx.fillText("Le RPG", W/2, 78);

    ctx.fillStyle = "rgba(212,168,67,0.1)";
    ctx.fillRect(20, 95, W-40, 1);

    ctx.fillStyle = "#c8a87a";
    ctx.font = "16px Georgia, serif";
    ctx.textAlign = "left";
    ctx.fillText(`${selectedClass?.emoji} ${selectedClass?.nom}`, 40, 130);

    ctx.font = "12px Georgia, serif";
    ctx.fillStyle = "#7a5c2a";
    ctx.fillText(`${history.length} scènes · ${inventaire.length} objets`, 40, 152);

    let sx = 40, sy = 185;
    Object.entries(stats).filter(([k]) => STAT_LABELS[k]).forEach(([k, v], i) => {
      if (i === 3) { sx = 320; sy = 185; }
      const info = STAT_LABELS[k];
      ctx.fillStyle = "#5a3a1a";
      ctx.font = "11px Georgia, serif";
      ctx.textAlign = "left";
      ctx.fillText(`${info.emoji} ${info.label}`, sx, sy);
      ctx.fillStyle = info.color;
      ctx.font = "bold 11px Georgia, serif";
      ctx.fillText(`${v}`, sx + 140, sy);
      sy += 22;
    });

    if (inventaire.length > 0) {
      ctx.fillStyle = "rgba(212,168,67,0.1)";
      ctx.fillRect(20, 300, W-40, 1);
      ctx.fillStyle = "#7a5c2a";
      ctx.font = "11px Georgia, serif";
      ctx.textAlign = "left";
      const itemStr = inventaire.slice(0, 3).join("  ·  ") + (inventaire.length > 3 ? `  +${inventaire.length - 3}` : "");
      ctx.fillText(itemStr, 40, 322);
    }

    ctx.fillStyle = "#3a2810";
    ctx.font = "11px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText("camelot-rpgv2.vercel.app", W/2, H - 20);
  }, []);

  const download = () => {
    const canvas = canvasRef.current;
    const link = document.createElement("a");
    link.download = "camelot-quete.png";
    link.href = canvas.toDataURL();
    link.click();
    setDownloaded(true);
  };

  const lacheteMax = stats.lachete > 12;
  const incomprehensionMax = stats.incomprehension > 12;
  const charismMax = stats.charisme > 12;
  const courageMax = stats.courage > 12;

  const ending = lacheteMax
    ? "Vous avez fui tellement de fois que vous êtes devenu champion régional de fuite. Arthur a encadré votre lettre de démission."
    : incomprehensionMax
    ? "Vous n'avez rien compris à cette quête du début à la fin. Et pourtant vous avez le Graal. La vie est décidément très bizarre."
    : charismMax
    ? "Votre charme légendaire a résolu chaque problème sans combattre. Lancelot est jaloux. C'est la plus belle victoire."
    : courageMax
    ? "Votre bravoure était soit admirable soit complètement irresponsable. Probablement les deux. Camelot a besoin des deux."
    : "Une quête honnête. Ni héroïque ni catastrophique. Exactement ce que Camelot méritait.";

  return (
    <div style={{ minHeight: "100vh", background: "#0d0a06", display: "flex", alignItems: "center", justifyContent: "center", padding: 20, fontFamily: "serif" }}>
      <div style={{ maxWidth: 640, width: "100%", textAlign: "center" }}>
        <div style={{ fontSize: 64, marginBottom: 24 }}>🏆</div>
        <h1 style={{ fontFamily: "'Cinzel', serif", color: "#D4A843", fontSize: 32, marginBottom: 8, letterSpacing: -1 }}>Vous avez trouvé le Graal</h1>
        <p style={{ color: "#7a5c2a", fontStyle: "italic", marginBottom: 32, fontSize: 14 }}>{ending}</p>

        <div style={{ background: "rgba(212,168,67,0.03)", border: "1px solid rgba(212,168,67,0.15)", borderRadius: 16, padding: "24px", marginBottom: 24 }}>
          <p style={{ color: "#a89070", lineHeight: 2.2, fontStyle: "italic", fontSize: 15 }}>
            Arthur regarde le Graal. Léodagan regarde Arthur.<br />
            Perceval regarde le plafond. Bohort chuchote des références.<br />
            Lancelot vérifie son reflet dans son armure.<br /><br />
            — Bon, dit Arthur. C'est bien.<br />
            — Merci Sire.<br />
            — Vous pouvez vous rasseoir.<br /><br />
            Vous vous rasseyez. La Table Ronde continue.<br />
            Mais le Graal est là. C'est déjà ça.
          </p>
        </div>

        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center", marginBottom: 24 }}>
          {Object.entries(stats).filter(([k]) => STAT_LABELS[k]).map(([k, v]) => (
            <div key={k} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(212,168,67,0.1)", borderRadius: 10, padding: "10px 14px", textAlign: "center" }}>
              <div style={{ fontSize: 16 }}>{STAT_LABELS[k]?.emoji}</div>
              <div style={{ fontSize: 18, fontWeight: 900, color: STAT_LABELS[k]?.color }}>{v}</div>
              <div style={{ fontSize: 9, color: "#5a3a1a", textTransform: "uppercase", letterSpacing: 1 }}>{STAT_LABELS[k]?.label}</div>
            </div>
          ))}
        </div>

        {inventaire.length > 0 && (
          <div style={{ marginBottom: 24 }}>
            <div style={{ fontSize: 10, color: "#5a3a1a", letterSpacing: 2, textTransform: "uppercase", marginBottom: 10, fontFamily: "'Cinzel', serif" }}>Inventaire final</div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "center" }}>
              {inventaire.map((item, i) => (
                <span key={i} style={{ background: "rgba(212,168,67,0.08)", border: "1px solid rgba(212,168,67,0.2)", borderRadius: 100, padding: "4px 12px", fontSize: 11, color: "#D4A843" }}>{item}</span>
              ))}
            </div>
          </div>
        )}

        <div style={{ marginBottom: 16 }}>
          <canvas ref={canvasRef} style={{ display: "none" }} />
          <button onClick={download} style={{ background: downloaded ? "rgba(45,106,79,0.2)" : "rgba(212,168,67,0.15)", border: `1px solid rgba(212,168,67,${downloaded ? "0.2" : "0.4"})`, color: downloaded ? "#2D6A4F" : "#D4A843", padding: "12px 28px", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 700, fontFamily: "'Cinzel', serif", marginBottom: 12 }}>
            {downloaded ? "✓ Image téléchargée !" : "📸 Télécharger ma carte de quête"}
          </button>
          <div style={{ fontSize: 11, color: "#3a2810", marginBottom: 16 }}>Partage ton résultat sur Threads !</div>
        </div>

        <button onClick={onRestart} style={{ background: "linear-gradient(135deg, #D4A843, #8B6914)", border: "none", color: "#0d0a06", padding: "14px 36px", borderRadius: 4, fontSize: 14, fontWeight: 900, cursor: "pointer", fontFamily: "'Cinzel', serif", letterSpacing: 2, textTransform: "uppercase" }}>
          Recommencer la Quête
        </button>
      </div>
    </div>
  );
}

export default function CamelotRPG() {
  const [phase, setPhase] = useState("title");
  const [selectedClass, setSelectedClass] = useState(null);
  const [stats, setStats] = useState({});
  const [pvMax, setPvMax] = useState(20);
  const [inventaire, setInventaire] = useState([]);
  const [sceneId, setSceneId] = useState("intro");
  const [textIdx, setTextIdx] = useState(0);
  const [showChoices, setShowChoices] = useState(false);
  const [lastRep, setLastRep] = useState("");
  const [showRep, setShowRep] = useState(false);
  const [statFlash, setStatFlash] = useState(null);
  const [flashStats, setFlashStats] = useState({});
  const [history, setHistory] = useState([]);
  const [journal, setJournal] = useState([]);
  const [showJournal, setShowJournal] = useState(false);
  const [randomEvent, setRandomEvent] = useState(null);
  const [showRandomEvent, setShowRandomEvent] = useState(false);
  const [combatId, setCombatId] = useState(null);
  const [showCombat, setShowCombat] = useState(false);
  const [pendingNext, setPendingNext] = useState(null);
  const [konami, setKonami] = useState([]);
  const [showKonami, setShowKonami] = useState(false);
  const KONAMI_CODE = ["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"];

  const scene = SCENES[sceneId];

  useEffect(() => {
    const saved = localStorage.getItem("camelot_save");
    if (saved) {
      try {
        const s = JSON.parse(saved);
        if (s.phase === "game") {
          setPhase(s.phase); setSelectedClass(s.selectedClass); setStats(s.stats);
          setPvMax(s.pvMax || 20); setInventaire(s.inventaire || []);
          setSceneId(s.sceneId); setHistory(s.history || []);
          setJournal(s.journal || []);
          setTextIdx(0); setShowChoices(false);
        }
      } catch(e) {}
    }
  }, []);

  useEffect(() => {
    if (phase === "game") {
      localStorage.setItem("camelot_save", JSON.stringify({
        phase, selectedClass, stats, pvMax, inventaire, sceneId, history, journal
      }));
    }
  }, [phase, sceneId, stats, inventaire]);

  useEffect(() => {
    const handler = (e) => {
      setKonami(prev => {
        const next = [...prev, e.key].slice(-10);
        if (next.join(",") === KONAMI_CODE.join(",")) setShowKonami(true);
        return next;
      });
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  const startGame = (cls) => {
    setSelectedClass(cls);
    const initStats = { ...cls.stats };
    setStats(initStats);
    setPvMax(initStats.pv || 20);
    setInventaire([]);
    setSceneId("intro");
    setTextIdx(0);
    setShowChoices(false);
    setHistory([]);
    setJournal(["📖 La quête commence à Camelot."]);
    localStorage.removeItem("camelot_save");
    setPhase("game");
  };

  const restart = () => {
    localStorage.removeItem("camelot_save");
    setPhase("title");
    setSelectedClass(null);
    setShowCombat(false);
    setCombatId(null);
  };

  const applyEffets = (effet, currentStats) => {
    const newStats = { ...currentStats };
    const changes = [];
    Object.entries(effet || {}).forEach(([k, v]) => {
      if (k === "pv") {
        newStats.pv = Math.min(pvMax, Math.max(1, (newStats.pv || 10) + v));
        changes.push({ k: "pv", v });
      } else if (newStats[k] !== undefined) {
        newStats[k] = Math.max(0, newStats[k] + v);
        if (v !== 0) changes.push({ k, v });
      }
    });
    return { newStats, changes };
  };

  const applyChoix = (choix) => {
    if (choix.suivant === "RESTART") { restart(); return; }
    if (choix.suivant === "FIN") { setPhase("fin"); return; }

    if (choix.rep) {
      setLastRep(choix.rep);
      setShowRep(true);
      setTimeout(() => setShowRep(false), 2000);
    }

    const { newStats, changes } = applyEffets(choix.effet, stats);
    setStats(newStats);

    if (changes.length > 0) {
      const flashMap = {};
      changes.forEach(c => { flashMap[c.k] = true; });
      setFlashStats(flashMap);
      setTimeout(() => setFlashStats({}), 1500);
      const msgs = changes.filter(c => STAT_LABELS[c.k]).map(c => `${c.v > 0 ? "+" : ""}${c.v} ${STAT_LABELS[c.k]?.label}`);
      if (msgs.length > 0) {
        setStatFlash(msgs.join(" · "));
        setTimeout(() => setStatFlash(null), 2000);
      }
    }

    if (choix.item) setInventaire(prev => [...prev, choix.item]);

    setHistory(prev => [...prev, sceneId]);
    setJournal(prev => [...prev, `📍 ${SCENES[sceneId]?.lieu || sceneId} — ${choix.texte}`]);

    if (choix.combat && choix.combatId) {
      setCombatId(choix.combatId);
      setPendingNext(choix.suivant.replace("COMBAT_", ""));
      setShowCombat(true);
      return;
    }

    const nextScene = SCENES[choix.suivant.replace("COMBAT_", "")];
    if (nextScene?.randomEvent && Math.random() < 0.4) {
      const ev = RANDOM_EVENTS[Math.floor(Math.random() * RANDOM_EVENTS.length)];
      setRandomEvent(ev);
      setShowRandomEvent(true);
      setPendingNext(choix.suivant);
    } else {
      goToScene(choix.suivant);
    }
  };

  const goToScene = (nextId) => {
    const cleanId = nextId.replace("COMBAT_", "");
    setSceneId(cleanId);
    setTextIdx(0);
    setShowChoices(false);
    setShowRandomEvent(false);
    setShowCombat(false);
  };

  const handleRandomEventDone = () => {
    if (randomEvent?.effet) {
      const { newStats } = applyEffets(randomEvent.effet, stats);
      setStats(newStats);
    }
    if (randomEvent?.item) setInventaire(prev => [...prev, randomEvent.item]);
    goToScene(pendingNext);
  };

  const handleCombatVictoire = (loot) => {
    if (loot) setInventaire(prev => [...prev, loot]);
    setStats(prev => ({ ...prev, courage: (prev.courage || 3) + 2 }));
    goToScene(pendingNext || "foret");
    setShowCombat(false);
  };

  const handleCombatDefaite = () => {
    setStats(prev => ({ ...prev, pv: Math.max(1, (prev.pv || 10) - 5), lachete: (prev.lachete || 5) + 1 }));
    goToScene(pendingNext || "foret");
    setShowCombat(false);
  };

  const handleCombatFuite = () => {
    setStats(prev => ({ ...prev, lachete: (prev.lachete || 5) + 2 }));
    goToScene(pendingNext || "foret");
    setShowCombat(false);
  };

  const css = `
    @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;700;900&family=IM+Fell+English:ital@0;1&display=swap');
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { background: #0d0a06; }
    ::-webkit-scrollbar { width: 4px; height: 4px; }
    ::-webkit-scrollbar-track { background: #1a1208; }
    ::-webkit-scrollbar-thumb { background: #5a3a1a; border-radius: 2px; }
    @keyframes fadeIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
    @keyframes glow { 0%,100% { text-shadow: 0 0 20px rgba(212,168,67,0.3); } 50% { text-shadow: 0 0 40px rgba(212,168,67,0.7); } }
    @keyframes statFlash { 0% { opacity:0; transform:translateY(4px); } 20% { opacity:1; } 80% { opacity:1; } 100% { opacity:0; transform:translateY(-16px); } }
    @keyframes flicker { 0%,100%{opacity:1} 45%{opacity:0.9} 50%{opacity:0.85} 55%{opacity:0.9} }
    @keyframes slideIn { from { opacity:0; transform:translateX(-10px); } to { opacity:1; transform:translateX(0); } }
  `;

  if (phase === "title") return (
    <div style={{ minHeight: "100vh", background: "#0d0a06", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "serif", padding: 20 }}>
      <style>{css}</style>
      {showKonami && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.9)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ background: "#1a0a06", border: "2px solid #C0392B", borderRadius: 20, padding: "48px 40px", maxWidth: 440, textAlign: "center", color: "#fff" }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>🕵️</div>
            <h2 style={{ fontFamily: "'Cinzel', serif", color: "#D4A843", marginBottom: 12 }}>Code Konami détecté !</h2>
            <p style={{ color: "#a89070", marginBottom: 20, lineHeight: 1.7 }}>T'as vraiment tapé ↑↑↓↓←→←→BA dans un RPG Camelot. Chapeau l'artiste.</p>
            <div style={{ background: "rgba(192,57,43,0.2)", border: "1px solid rgba(192,57,43,0.4)", borderRadius: 12, padding: "16px", marginBottom: 20 }}>
              <div style={{ fontSize: 11, color: "#888", marginBottom: 6 }}>Code secret :</div>
              <div style={{ fontFamily: "monospace", fontSize: 22, fontWeight: 900, color: "#C0392B", letterSpacing: 3 }}>KONAMI69</div>
              <div style={{ fontSize: 11, color: "#555", marginTop: 6 }}>-30% (non je déconne c'est juste pour rire)</div>
            </div>
            <button onClick={() => setShowKonami(false)} style={{ background: "#C0392B", color: "#fff", border: "none", padding: "12px 28px", borderRadius: 100, cursor: "pointer", fontWeight: 700 }}>Fermer</button>
          </div>
        </div>
      )}
      <div style={{ textAlign: "center", maxWidth: 600 }}>
        <div style={{ fontSize: 64, marginBottom: 16, animation: "flicker 4s infinite" }}>🏰</div>
        <div style={{ fontSize: 11, color: "#7a5c2a", letterSpacing: 4, textTransform: "uppercase", marginBottom: 12, fontFamily: "'Cinzel', serif" }}>Une production Camelot Studios</div>
        <h1 style={{ fontFamily: "'Cinzel', serif", fontSize: 48, fontWeight: 900, color: "#D4A843", letterSpacing: -1, lineHeight: 1.05, marginBottom: 8, animation: "glow 3s infinite" }}>CAMELOT, C'EST NUL.</h1>
        <h2 style={{ fontFamily: "'Cinzel', serif", fontSize: 18, color: "#a89070", fontWeight: 400, letterSpacing: 2, marginBottom: 32 }}>Le RPG</h2>
        <p style={{ color: "#7a5c2a", fontSize: 14, lineHeight: 1.8, marginBottom: 8, fontStyle: "italic" }}>
          "Vous allez partir à la quête du Graal.<br />
          Non pas parce que vous êtes les meilleurs.<br />
          Mais parce que les meilleurs ont tous décliné."
        </p>
        <p style={{ color: "#4a2a10", fontSize: 12, marginBottom: 40 }}>— Arthur, Roi de Bretagne, à bout de nerfs</p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <button onClick={() => setPhase("select")} style={{ background: "linear-gradient(135deg, #D4A843, #8B6914)", border: "none", color: "#0d0a06", padding: "16px 48px", borderRadius: 4, fontSize: 16, fontWeight: 900, cursor: "pointer", fontFamily: "'Cinzel', serif", letterSpacing: 2, textTransform: "uppercase" }}>
            Nouvelle Quête
          </button>
          {localStorage.getItem("camelot_save") && (
            <button onClick={() => {
              const s = JSON.parse(localStorage.getItem("camelot_save"));
              setPhase(s.phase); setSelectedClass(s.selectedClass); setStats(s.stats);
              setPvMax(s.pvMax || 20); setInventaire(s.inventaire || []);
              setSceneId(s.sceneId); setHistory(s.history || []); setJournal(s.journal || []);
              setTextIdx(0); setShowChoices(false);
            }} style={{ background: "rgba(212,168,67,0.1)", border: "1px solid rgba(212,168,67,0.3)", color: "#D4A843", padding: "16px 32px", borderRadius: 4, fontSize: 14, fontWeight: 700, cursor: "pointer", fontFamily: "'Cinzel', serif" }}>
              Continuer
            </button>
          )}
        </div>
        <div style={{ marginTop: 24, fontSize: 11, color: "#2a1808" }}>↑ ↑ ↓ ↓ ← → ← → B A</div>
      </div>
    </div>
  );

  if (phase === "select") return (
    <div style={{ minHeight: "100vh", background: "#0d0a06", padding: "40px 20px", fontFamily: "serif" }}>
      <style>{css}</style>
      <div style={{ maxWidth: 960, margin: "0 auto" }}>
        <h2 style={{ fontFamily: "'Cinzel', serif", color: "#D4A843", fontSize: 28, textAlign: "center", marginBottom: 6 }}>Choisissez votre personnage</h2>
        <p style={{ color: "#7a5c2a", textAlign: "center", fontSize: 13, marginBottom: 40, fontStyle: "italic" }}>Aucun de ces choix n'est vraiment bon. C'est le principe.</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(210px, 1fr))", gap: 20 }}>
          {CLASSES.map(cls => (
            <div key={cls.id} onClick={() => startGame(cls)}
              style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(212,168,67,0.2)", borderRadius: 10, padding: "24px 20px", cursor: "pointer", transition: "all 0.2s", textAlign: "center" }}
              onMouseEnter={e => { e.currentTarget.style.border = "1px solid rgba(212,168,67,0.6)"; e.currentTarget.style.background = "rgba(212,168,67,0.05)"; e.currentTarget.style.transform = "translateY(-3px)"; }}
              onMouseLeave={e => { e.currentTarget.style.border = "1px solid rgba(212,168,67,0.2)"; e.currentTarget.style.background = "rgba(255,255,255,0.02)"; e.currentTarget.style.transform = "translateY(0)"; }}
            >
              <div style={{ fontSize: 40, marginBottom: 10 }}>{cls.emoji}</div>
              <div style={{ fontFamily: "'Cinzel', serif", color: "#D4A843", fontSize: 13, fontWeight: 700, marginBottom: 8 }}>{cls.nom}</div>
              <div style={{ color: "#7a5c2a", fontSize: 12, lineHeight: 1.6, marginBottom: 14, fontStyle: "italic" }}>{cls.description}</div>
              <div style={{ borderTop: "1px solid rgba(212,168,67,0.1)", paddingTop: 12 }}>
                {Object.entries(cls.stats).filter(([k]) => STAT_LABELS[k]).map(([k, v]) => (
                  <div key={k} style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#5a3a1a", marginBottom: 3 }}>
                    <span>{STAT_LABELS[k]?.emoji} {STAT_LABELS[k]?.label}</span>
                    <span style={{ color: STAT_LABELS[k]?.color }}>{v}</span>
                  </div>
                ))}
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#5a3a1a", marginTop: 3 }}>
                  <span>❤️ PV</span>
                  <span style={{ color: "#C0392B" }}>{cls.stats.pv}</span>
                </div>
              </div>
              <div style={{ marginTop: 14, fontSize: 11, color: "#4a2a10", fontStyle: "italic", lineHeight: 1.5 }}>{cls.citation}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  if (phase === "fin") return <EndCard stats={stats} inventaire={inventaire} selectedClass={selectedClass} history={history} onRestart={restart} />;

  const currentTexts = scene?.texte || [];

  return (
    <div style={{ minHeight: "100vh", background: "#0d0a06", fontFamily: "serif" }}>
      <style>{css}</style>

      {/* RANDOM EVENT MODAL */}
      {showRandomEvent && randomEvent && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.75)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ background: "#12090a", border: "1px solid rgba(212,168,67,0.3)", borderRadius: 16, padding: "32px", maxWidth: 440, textAlign: "center", animation: "fadeIn 0.3s ease" }}>
            <div style={{ fontSize: 32, marginBottom: 12 }}>🎲</div>
            <div style={{ fontSize: 11, color: "#7a5c2a", letterSpacing: 2, textTransform: "uppercase", marginBottom: 16, fontFamily: "'Cinzel', serif" }}>Événement inattendu</div>
            <p style={{ color: "#c8a87a", lineHeight: 1.8, fontSize: 15, fontStyle: "italic", marginBottom: 24 }}>{randomEvent.texte}</p>
            {randomEvent.effet && (
              <div style={{ fontSize: 12, color: "#D4A843", marginBottom: 20 }}>
                {Object.entries(randomEvent.effet).map(([k, v]) => `${v > 0 ? "+" : ""}${v} ${STAT_LABELS[k]?.label || k}`).join(" · ")}
              </div>
            )}
            <button onClick={handleRandomEventDone} style={{ background: "rgba(212,168,67,0.15)", border: "1px solid rgba(212,168,67,0.3)", color: "#D4A843", padding: "10px 28px", borderRadius: 8, cursor: "pointer", fontSize: 14, fontFamily: "'Cinzel', serif" }}>
              Continuer →
            </button>
          </div>
        </div>
      )}

      {/* JOURNAL */}
      {showJournal && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.8)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ background: "#12090a", border: "1px solid rgba(212,168,67,0.2)", borderRadius: 16, padding: "28px", maxWidth: 500, width: "90%", maxHeight: "70vh", overflow: "hidden", display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <div style={{ fontFamily: "'Cinzel', serif", color: "#D4A843", fontSize: 16 }}>📖 Journal de Quête</div>
              <button onClick={() => setShowJournal(false)} style={{ background: "none", border: "none", color: "#7a5c2a", fontSize: 20, cursor: "pointer" }}>×</button>
            </div>
            <div style={{ overflowY: "auto", flex: 1 }}>
              {journal.map((entry, i) => (
                <div key={i} style={{ fontSize: 12, color: "#a89070", marginBottom: 10, lineHeight: 1.6, paddingBottom: 10, borderBottom: i < journal.length - 1 ? "1px solid rgba(212,168,67,0.05)" : "none" }}>{entry}</div>
              ))}
            </div>
          </div>
        </div>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "260px 1fr", minHeight: "100vh" }}>
        {/* SIDEBAR */}
        <div style={{ background: "rgba(0,0,0,0.5)", borderRight: "1px solid rgba(212,168,67,0.08)", padding: "20px 16px", position: "sticky", top: 0, height: "100vh", overflow: "auto" }}>
          <div style={{ textAlign: "center", marginBottom: 20, paddingBottom: 16, borderBottom: "1px solid rgba(212,168,67,0.08)" }}>
            <div style={{ fontSize: 28, marginBottom: 6 }}>{selectedClass?.emoji}</div>
            <div style={{ fontFamily: "'Cinzel', serif", color: "#D4A843", fontSize: 11, fontWeight: 700 }}>{selectedClass?.nom}</div>
          </div>

          <HPBar pv={stats.pv || pvMax} pvMax={pvMax} />

          <div style={{ marginBottom: 20 }}>
            {Object.entries(stats).filter(([k]) => STAT_LABELS[k]).map(([k, v]) => (
              <StatBar key={k} stat={k} value={v} flash={flashStats[k]} />
            ))}
          </div>

          {inventaire.length > 0 && (
            <div style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 9, color: "#5a3a1a", letterSpacing: 2, textTransform: "uppercase", marginBottom: 10, fontFamily: "'Cinzel', serif" }}>Inventaire</div>
              {inventaire.map((item, i) => (
                <div key={i} style={{ fontSize: 10, color: "#a89070", marginBottom: 5, padding: "5px 8px", background: "rgba(212,168,67,0.04)", borderRadius: 4, border: "1px solid rgba(212,168,67,0.08)" }}>{item}</div>
              ))}
            </div>
          )}

          <div style={{ borderTop: "1px solid rgba(212,168,67,0.08)", paddingTop: 12 }}>
            <button onClick={() => setShowJournal(true)} style={{ width: "100%", background: "rgba(212,168,67,0.06)", border: "1px solid rgba(212,168,67,0.15)", color: "#7a5c2a", padding: "8px", borderRadius: 6, cursor: "pointer", fontSize: 11, fontFamily: "'Cinzel', serif" }}>
              📖 Journal ({journal.length})
            </button>
            <div style={{ fontSize: 9, color: "#2a1808", textAlign: "center", marginTop: 10 }}>{history.length} scènes · Sauvegarde auto</div>
          </div>
        </div>

        {/* MAIN */}
        <div style={{ padding: "36px 48px 60px", maxWidth: 800 }}>
          {/* LIEU */}
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 28 }}>
            <div style={{ height: 1, flex: 1, background: "linear-gradient(90deg, transparent, rgba(212,168,67,0.2))" }} />
            <div style={{ fontFamily: "'Cinzel', serif", fontSize: 11, color: "#7a5c2a", letterSpacing: 3, textTransform: "uppercase" }}>📍 {scene?.lieu}</div>
            <div style={{ height: 1, flex: 1, background: "linear-gradient(90deg, rgba(212,168,67,0.2), transparent)" }} />
          </div>

          {/* COMBAT */}
          {showCombat && combatId && (
            <div style={{ marginBottom: 32, animation: "fadeIn 0.3s ease" }}>
              <CombatScreen enemyId={combatId} stats={stats} onVictoire={handleCombatVictoire} onDefaite={handleCombatDefaite} onFuite={handleCombatFuite} />
            </div>
          )}

          {/* TEXTE */}
          {!showCombat && (
            <div style={{ marginBottom: 36, minHeight: 180 }}>
              {currentTexts.slice(0, textIdx + 1).map((t, i) => (
                <div key={`${sceneId}-${i}`} style={{ marginBottom: 14, animation: "slideIn 0.3s ease" }}>
                  <p style={{ color: t.startsWith("—") ? "#D4A843" : "#c8a87a", fontSize: 16, lineHeight: 1.9, fontStyle: t.startsWith("—") ? "italic" : "normal" }}>
                    {i === textIdx && i === currentTexts.length - 1 ? (
                      <TypewriterText text={t} onDone={() => {
                        setShowChoices(true);
                        if (scene?.fin) {
                          setJournal(prev => [...prev, `🏁 Fin atteinte : ${scene.lieu}`]);
                        }
                      }} />
                    ) : i === textIdx ? (
                      <TypewriterText text={t} onDone={() => setTextIdx(idx => idx + 1)} />
                    ) : t}
                  </p>
                </div>
              ))}
              {textIdx < currentTexts.length - 1 && (
                <button onClick={() => setTextIdx(idx => idx + 1)} style={{ background: "none", border: "none", color: "#3a2810", fontSize: 12, cursor: "pointer", marginTop: 4 }}>
                  [Passer →]
                </button>
              )}
            </div>
          )}

          {/* STAT FLASH */}
          {statFlash && (
            <div style={{ position: "fixed", top: 24, right: 24, background: "rgba(212,168,67,0.95)", color: "#0d0a06", padding: "8px 18px", borderRadius: 100, fontSize: 13, fontWeight: 800, animation: "statFlash 2s ease forwards", zIndex: 300, fontFamily: "'Cinzel', serif" }}>
              {statFlash}
            </div>
          )}

          {/* REPLIQUE */}
          {showRep && lastRep && (
            <div style={{ background: "rgba(212,168,67,0.06)", border: "1px solid rgba(212,168,67,0.2)", borderRadius: 8, padding: "12px 20px", marginBottom: 20, fontStyle: "italic", color: "#D4A843", fontSize: 15, animation: "fadeIn 0.3s ease" }}>
              {lastRep}
            </div>
          )}

          {/* CHOIX */}
          {showChoices && !showCombat && scene?.choix && (
            <div style={{ animation: "fadeIn 0.4s ease" }}>
              <div style={{ height: 1, background: "rgba(212,168,67,0.08)", marginBottom: 20 }} />
              <div style={{ fontSize: 10, color: "#5a3a1a", letterSpacing: 2, textTransform: "uppercase", marginBottom: 14, fontFamily: "'Cinzel', serif" }}>Que faites-vous ?</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {scene.choix.map((choix, i) => (
                  <button key={i} onClick={() => applyChoix(choix)}
                    style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(212,168,67,0.15)", borderRadius: 6, padding: "13px 18px", textAlign: "left", color: "#c8a87a", fontSize: 14, cursor: "pointer", lineHeight: 1.5, fontFamily: "serif", transition: "all 0.15s" }}
                    onMouseEnter={e => { e.currentTarget.style.background = "rgba(212,168,67,0.07)"; e.currentTarget.style.borderColor = "rgba(212,168,67,0.4)"; e.currentTarget.style.color = "#D4A843"; }}
                    onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.02)"; e.currentTarget.style.borderColor = "rgba(212,168,67,0.15)"; e.currentTarget.style.color = "#c8a87a"; }}
                  >
                    <span style={{ color: "#5a3a1a", marginRight: 10, fontFamily: "'Cinzel', serif", fontSize: 12 }}>{String.fromCharCode(65 + i)}.</span>
                    {choix.texte}
                    {choix.combat && <span style={{ marginLeft: 8, fontSize: 11, color: "#C0392B" }}>⚔️ Combat</span>}
                  </button>
                ))}
              </div>
            </div>
          )}

          {scene?.fin && scene?.finType !== "bonne" && showChoices && !showCombat && (
            <div style={{ marginTop: 16, padding: "14px", background: `rgba(${scene.finType === "neutre" ? "212,168,67" : "192,57,43"},0.06)`, border: `1px solid rgba(${scene.finType === "neutre" ? "212,168,67" : "192,57,43"},0.2)`, borderRadius: 8 }}>
              <div style={{ fontSize: 11, color: scene.finType === "neutre" ? "#D4A843" : "#C0392B", fontFamily: "'Cinzel', serif", letterSpacing: 1 }}>
                {scene.finType === "neutre" ? "🥩 FIN ALTERNATIVE" : "💀 GAME OVER"}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
