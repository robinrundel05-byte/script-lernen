/* ROLLENSPIEL CHAT: regelbasierter simulierter Kunde, komplett offline */
(function(){
"use strict";
const A = window.APP, S = A.S, esc = A.esc, RP = window.RP;
const ORDER = ["einstieg","abrechnung","angebot","abschluss"];
const themaStart = { einstieg:0, abrechnung:1, angebot:2, abschluss:3, einwaende:2, zufall:0 };
const THEMEN = [
  ["einstieg","Einstieg"],["abrechnung","Abrechnung raussuchen"],["angebot","Angebot"],["abschluss","Abschluss"],["einwaende","Einwände gemischt"],["zufall","Zufallskunde"]
];
const low = s => String(s||"").toLowerCase();

function G(thema){
  const g = { thema, persona: A.pick(RP.personas), msgs: [], stage: 0, pending: null, objections: 0, handled: 0, used: {}, turns: [], done: false, outcome: null, askedBill: false, askedObj: [] };
  if (thema === "angebot" || thema === "abschluss" || thema === "einwaende") g.stage = ORDER.indexOf(thema === "einwaende" ? "angebot" : thema);
  if (thema === "abrechnung") g.stage = 1;
  return g;
}
function say(g, who, text){ g.msgs.push({ who, text }); }
function officialForPhase(phase){
  return A.officialObjections().filter(o => (OFF_PHASE[o.nr] || ["einstieg"]).includes(phase));
}
const OFF_PHASE = {
  1: ["einstieg","abrechnung"], 2: ["einstieg"], 3: ["einstieg"], 4: ["einstieg","angebot","abschluss"],
  5: ["angebot"], 6: ["angebot"], 7: ["angebot"], 8: ["angebot"], 9: ["angebot"], 10: ["angebot"],
  11: ["angebot","abschluss"], 12: ["einstieg"], 13: ["einstieg"], 14: ["angebot"], 15: ["angebot","abschluss"], 16: ["einstieg"]
};
function objPool(g, phase){
  const off = officialForPhase(phase).map(o => o.id).filter(id => !g.askedObj.includes(id));
  const pers = g.persona.einwaende.filter(id => RP.einwaende[id]);
  const phaseIds = Object.keys(RP.einwaende).filter(id => RP.einwaende[id].phase === phase);
  let extra = pers.filter(id => !g.askedObj.includes(id));
  if (g.thema === "einwaende" || extra.length === 0) extra = extra.concat(phaseIds.filter(id => !g.askedObj.includes(id) && !extra.includes(id)));
  // Die 16 offiziellen Einwände kommen bevorzugt
  if (off.length && Math.random() < 0.75) return off;
  return extra.length ? extra : off;
}
function getObj(id){ return A.allObjections().find(o => o.id === id); }
function raiseObj(g, phase){
  const pool = objPool(g, phase);
  if (!pool.length) return false;
  const id = A.pick(pool); g.askedObj.push(id); g.pending = id; g.objections++;
  say(g, "k", getObj(id).t); return true;
}
function startChat(g){
  say(g, "sys", "Kundentyp: " + g.persona.emoji + " " + g.persona.name + ". Es klingelt, die Tür geht auf.");
  let opener = A.pick(g.persona.oeffner);
  if (g.stage === 2) opener = "So, hier ist die Abrechnung. Und jetzt?";
  if (g.stage === 3) opener = "Okay, und wie geht es jetzt weiter?";
  say(g, "k", opener);
}

function hits(text, phase){
  const t = low(text); const res = [];
  (RP.bausteine[phase]||[]).forEach(b => { if (new RegExp(b.re, "i").test(t)) res.push(b.id); });
  return res;
}
function isQuestion(t){ return /\?|^(wie|was|wann|wo|wer|warum|haben sie|sind sie|wollen sie|darf ich)/i.test(t.trim()); }

function respondInner(g, text){
  const t = low(text);
  const wc = A.words(text).length;
  g.maxStage = Math.max(g.maxStage || 0, g.stage);
  const phase = ORDER[g.stage];
  const turn = { text, wc, phase, newHits: 0 };
  say(g, "i", text);

  // Bausteine über alle Phasen sammeln (für Reihenfolge)
  const byPhase = {};
  ORDER.forEach(p => { byPhase[p] = hits(t, p); byPhase[p].forEach(id => { const k = p+"."+id; if (!g.used[k]) { g.used[k] = true; turn.newHits++; } }); });
  const furthest = Math.max.apply(null, ORDER.map((p,i) => byPhase[p].length ? i : -1));
  turn.jumped = furthest > Math.max(g.stage, g.maxStage || 0) + 1;
  g.turns.push(turn);

  // 1. Offener Einwand?
  if (g.pending) {
    const empathy = /versteh|kein problem|nat(ü|ue)rlich|klar|gerne|selbstverst(ä|ae)ndlich|entschuldig|tut mir leid|(ä|ae)rgerlich|schade|respekt/.test(t);
    const script = turn.newHits > 0 || /ausweis|termin|abends|morgen|zeigen|zusammenfass/.test(t);
    const question = isQuestion(text);
    if (wc <= 2 && !script) { say(g, "k", "Hm. Und was soll ich jetzt damit anfangen?"); return; }
    if (script || empathy || question) {
      g.handled++; const wasId = g.pending; g.pending = null;
      const soft = g.persona.stil === "ablehnend" || g.persona.stil === "misstrauisch";
      if (soft && Math.random() < 0.35 && g.objections < 3) { say(g, "k", "Na gut, aber ..."); raiseObj(g, phase); return; }
      say(g, "k", A.pick(["Okay, das klingt vernünftig.", "Hm, na gut.", "Gut, dann erzählen Sie mal weiter.", "Ja, okay."]));
      // nach Abrechnungs Einwand: evtl. Rechnung holen
      if (phase === "abrechnung" && g.askedBill) { say(g, "k", A.pick(RP.kundeAbrechnungDa)); g.stage = 2; }
      return;
    }
    say(g, "k", "Das überzeugt mich noch nicht. " + getObj(g.pending).t);
    return;
  }

  // 2. Kein offener Einwand: Fortschritt nach Phase
  if (phase === "einstieg") {
    const h = byPhase.einstieg;
    const benefit = h.includes("prozent") || h.includes("kabelglasfaser") || h.includes("umstellung");
    if (h.includes("vodafone") && benefit || (benefit && h.includes("nachbarn"))) {
      const p = g.persona.stil === "ablehnend" ? 0.7 : g.persona.stil === "knapp" ? 0.5 : 0.3;
      if (Math.random() < p && raiseObj(g, "einstieg")) return;
      say(g, "k", A.pick(RP.kundePositiv.einstieg)); g.stage = 1; return;
    }
    if (h.includes("vodafone")) { say(g, "k", "Vodafone? Und worum geht es genau?"); return; }
    say(g, "k", A.pick(["Und Sie sind?", "Worum geht es denn?", "Ja, und?"])); return;
  }
  if (phase === "abrechnung") {
    const h = byPhase.abrechnung;
    if (h.includes("raussuchen") || h.includes("warte") || (h.includes("abrechnung") && wc >= 6)) {
      g.askedBill = true;
      if (Math.random() < 0.35 && raiseObj(g, "abrechnung")) return;
      say(g, "k", A.pick(["Ja, Moment, ich hol sie.", "Okay, einen Augenblick."]));
      say(g, "k", A.pick(RP.kundeAbrechnungDa));
      g.stage = 2; return;
    }
    if (h.includes("abrechnung") || h.includes("email")) { say(g, "k", A.pick(RP.kundeJa) + " Bekomme ich immer per E-Mail."); return; }
    say(g, "k", A.pick(["Und was brauchen Sie von mir?", "Aha. Und jetzt?"])); return;
  }
  if (phase === "angebot") {
    const h = byPhase.angebot;
    if (h.includes("neu") || h.includes("fussabdruck") || h.includes("reines")) {
      const p = g.persona.stil === "ablehnend" ? 0.65 : 0.35;
      if (Math.random() < p && raiseObj(g, "angebot")) return;
      say(g, "k", A.pick(RP.kundePositiv.angebot)); g.stage = 3; return;
    }
    if (h.includes("unterschied")) { say(g, "k", "Nein, welchen denn?"); return; }
    if (h.includes("alt") || h.includes("gemeinsam") || h.includes("schwarze")) { say(g, "k", "Ja, schauen wir mal."); return; }
    if (Math.random() < 0.4 && raiseObj(g, "angebot")) return;
    say(g, "k", A.pick(["Und was heißt das für mich?", "Okay?"])); return;
  }
  if (phase === "abschluss") {
    const h = byPhase.abschluss;
    if (h.includes("wahl") || h.includes("aufnehmen")) {
      if (g.persona.abschluss === "zoegernd" && g.objections === 0 && Math.random() < 0.6 && raiseObj(g, "abschluss")) return;
      say(g, "k", A.pick(RP.kundeTisch));
      if (h.includes("super")) { g.done = true; g.outcome = "abschluss"; say(g, "sys", "Der Kunde bittet dich herein. Gespräch beendet."); }
      return;
    }
    if (h.includes("super")) { g.done = true; g.outcome = "abschluss"; say(g, "k", A.pick(RP.kundeTisch)); say(g, "sys", "Der Kunde bittet dich herein. Gespräch beendet."); return; }
    say(g, "k", A.pick(["Und jetzt?", "Ja?"])); return;
  }
}

function finishTheme(g, msg){ if (!g.done) { g.done = true; g.outcome = g.outcome || "thema"; say(g, "sys", msg); } }
function respond(g, text){
  const before = g.stage; const hadPending = !!g.pending;
  respondInner(g, text);
  if (g.done) return;
  if (g.thema === "einwaende" && !g.pending && g.objections < 4 && Math.random() < 0.75) raiseObj(g, ORDER[g.stage]);
  if (g.thema === "einwaende" && g.handled >= 4 && !g.pending) finishTheme(g, "Vier Einwände gelöst. Thema abgeschlossen.");
  if (g.thema === "einstieg" && g.stage >= 1 && !g.pending) finishTheme(g, "Der Einstieg ist geschafft. Thema abgeschlossen.");
  if (g.thema === "abrechnung" && g.stage >= 2 && !g.pending) finishTheme(g, "Der Kunde hat die Abrechnung geholt. Thema abgeschlossen.");
  if (g.thema === "angebot" && g.stage >= 3 && !g.pending) finishTheme(g, "Das Angebot ist durch. Thema abgeschlossen.");
  if (g.turns.length >= 16) finishTheme(g, "Das Gespräch war lang genug. Zeit für die Auswertung.");
}

function score(g){
  const usedIds = Object.keys(g.used);
  const totalB = ORDER.reduce((s,p)=>s+(RP.bausteine[p]||[]).length,0);
  const keyPct = usedIds.length / totalB;
  // Reihenfolge: Phasen der neuen Bausteine sollen nicht zurückspringen
  let jumps = 0;
  g.turns.forEach(tn => { if (tn.jumped) jumps++; });
  const stagesReached = g.stage;
  const orderScore = Math.max(0, 25 - jumps*8);
  const startIdx = (themaStart[g.thema] || 0);
  const reachableB = ORDER.slice(startIdx).reduce((s,p)=>s+(RP.bausteine[p]||[]).length,0);
  const reachedIds = usedIds.filter(k => ORDER.indexOf(k.split(".")[0]) >= startIdx).length;
  const keyScore = Math.round(30 * Math.min(1, reachedIds / Math.max(1, reachableB)));
  const objScore = g.objections ? Math.round(25 * g.handled / g.objections) : 25;
  const avgLen = g.turns.length ? g.turns.reduce((s,t)=>s+t.wc,0)/g.turns.length : 0;
  let lenScore = 20; if (avgLen < 4) lenScore = 6; else if (avgLen < 7) lenScore = 12; else if (avgLen > 60) lenScore = 10; else if (avgLen > 40) lenScore = 15;
  const progress = Math.round(10 * Math.min(1, (stagesReached + (g.done?1:0)) / 4));
  const total = Math.min(100, orderScore + keyScore + objScore + lenScore + progress);
  const fb = [];
  if (jumps) fb.push("Du bist "+jumps+" mal über eine Phase gesprungen. Geh die Schritte der Reihe nach: Einstieg, Abrechnung, Angebot, Abschluss."); else fb.push("Gute Reihenfolge, du bist Schritt für Schritt vorgegangen.");
  fb.push("Verwendete Skriptbausteine: "+usedIds.length+" von "+totalB+".");
  if (g.objections) fb.push("Einwände gelöst: "+g.handled+" von "+g.objections+"." + (g.handled<g.objections ? " Nutze bei Einwänden: Verständnis zeigen, kurz erklären, mit einer Frage zurück ins Skript." : " Sehr gut gelöst.")); else fb.push("In diesem Gespräch kam kein Einwand.");
  if (avgLen < 7) fb.push("Deine Antworten waren eher kurz (im Schnitt "+avgLen.toFixed(1)+" Wörter). Nimm ganze Skriptsätze, damit der Kunde den Vorteil hört.");
  else if (avgLen > 40) fb.push("Deine Antworten waren sehr lang (im Schnitt "+Math.round(avgLen)+" Wörter). Kürzer wirkt sicherer, lass den Kunden auch reden.");
  else fb.push("Gute Länge der Antworten (im Schnitt "+Math.round(avgLen)+" Wörter).");
  return { total, fb, avgLen };
}

A.routes.rollen = { title:"Rollenspiel Chat", tab:"rollen", render(root, params){
  let thema = params.thema || null;
  let g = null; let rec = null; let recording = false;
  if (params.thema) { g = G(thema); startChat(g); }
  const choose = () => {
    root.innerHTML = "<h2>Rollenspiel Chat</h2><p class='note'>Du schreibst oder sprichst deine Sätze, ein simulierter Kunde antwortet. Läuft komplett offline, ohne KI und ohne Internet.</p>"
      + "<h3>Thema wählen</h3><div class='grid'>"+THEMEN.map(t=>"<button class='tile' data-th='"+t[0]+"'><span class='tt'>"+t[1]+"</span></button>").join("")+"</div>"
      + (S.roleplay.length ? "<h3>Letzte Gespräche</h3><div class='card'>"+S.roleplay.slice(-5).reverse().map(e=>"<div class='row' style='justify-content:space-between'><span>"+A.fmtDate(e.d)+" · "+esc(e.persona)+"</span><b>"+e.score+" / 100</b></div>").join("")+"</div>" : "");
    root.querySelectorAll("[data-th]").forEach(b => b.onclick = () => { thema = b.dataset.th; g = G(thema); startChat(g); chat(); });
  };
  const hintHtml = () => {
    if (g.pending) {
      const o = getObj(g.pending);
      if (o.offiziell) {
        let h = "<div class='card'><div class='ewlabel'>Offizieller Einwand "+String(o.nr).padStart(2,"0")+"</div><p><b>Kunde:</b> „"+esc(o.t)+"“</p>" + o.antworten.map(a => (a.label ? "<div class='note'><b>"+esc(a.label)+"</b></div>" : "") + "<div class='say'>"+esc(a.text)+"</div>").join("") + "</div>";
        return h + A.officialTippsHtml(o.nr);
      }
      return A.tippBox("<b>Weiterer Einwand: "+esc(o.t)+"</b><p>"+esc(o.tipp)+"</p><p><b>Beispiel:</b> „"+esc(o.beispiel)+"“</p>");
    }
    const n = RP.naechsterSchritt[ORDER[g.stage]]; return A.tippBox("<p>"+esc(n.tipp)+"</p><p><b>Beispiel:</b> „"+esc(n.beispiel)+"“</p>");
  };
  const chat = () => {
    let h = "<div class='note'>Thema: "+esc((THEMEN.find(t=>t[0]===thema)||[])[1])+" · Kunde: "+g.persona.emoji+" "+esc(g.persona.name)+" · Phase: "+esc((A.phaseById(ORDER[g.stage])||{}).titel||"")+"</div>";
    h += "<div class='chat' id='chat'>"+g.msgs.map(m => "<div class='msg "+m.who+"'>"+esc(m.text)+"</div>").join("")+"</div>";
    h += "<div id='hint'></div>";
    if (!g.done) {
      h += "<div class='row' style='margin:8px 0'><button class='btn small' id='hintBtn'>💡 Tipp zeigen</button><button class='btn small' id='endBtn'>Gespräch beenden</button></div>";
      h += "<div class='composer'><textarea id='inp' placeholder='Dein Satz an den Kunden ...'></textarea><div class='row' style='margin-top:6px'>"+(A.srOk?"<button class='btn' id='mic'>🎤 Sprechen</button>":"")+"<button class='btn primary' id='send'>Senden</button></div>"+(!A.srOk?"<p class='note'>Spracheingabe wird hier nicht unterstützt, tippe deinen Satz.</p>":"")+"</div>";
    } else {
      const sc = g.score || (g.score = score(g));
      h += "<div class='card'><div class='score'>"+sc.total+" / 100</div><ul>"+sc.fb.map(f=>"<li>"+esc(f)+"</li>").join("")+"</ul></div>";
      h += "<div class='row'><button class='btn primary' id='again'>Neuer Kunde</button><button class='btn' id='choose'>Thema wählen</button></div>";
    }
    root.innerHTML = h;
    const c = root.querySelector("#chat"); window.scrollTo(0, document.body.scrollHeight);
    const hb = root.querySelector("#hintBtn"); if (hb) hb.onclick = () => { root.querySelector("#hint").innerHTML = hintHtml(); };
    const eb = root.querySelector("#endBtn"); if (eb) eb.onclick = () => end();
    const send = root.querySelector("#send");
    if (send) {
      const inp = root.querySelector("#inp");
      const doSend = () => { const t = inp.value.trim(); if (!t) return; inp.value = ""; respond(g, t); if (g.done) { end(true); return; } chat(); };
      send.onclick = doSend;
      inp.onkeydown = e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); doSend(); } };
      const mic = root.querySelector("#mic");
      if (mic) mic.onclick = () => {
        if (recording) { try { rec && rec.stop(); } catch(e){} return; }
        recording = true; mic.textContent = "⏹ Stopp"; mic.classList.add("on");
        rec = A.listen(t => { inp.value = t; }, () => { recording = false; mic.textContent = "🎤 Sprechen"; mic.classList.remove("on"); }, () => { recording = false; mic.textContent = "🎤 Sprechen"; mic.classList.remove("on"); });
      };
      setTimeout(() => { try { inp.focus({preventScroll:true}); } catch(e){} }, 50);
    }
    const ag = root.querySelector("#again"); if (ag) ag.onclick = () => { g = G(thema); startChat(g); chat(); };
    const ch = root.querySelector("#choose"); if (ch) ch.onclick = () => choose();
  };
  const end = (already) => {
    if (!g.done) { g.done = true; if (!already) say(g, "sys", "Du hast das Gespräch beendet."); }
    const sc = g.score = score(g);
    S.roleplay.push({ d: A.today(), persona: g.persona.name, score: sc.total, thema }); A.save(); A.practiced();
    A.autoDone("rollen", { thema });
    chat();
  };
  if (g) chat(); else choose();
  A.onLeave = () => { try { rec && rec.stop(); } catch(e){} };
}};
})();
