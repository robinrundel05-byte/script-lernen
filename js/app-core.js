/* APP KERN: Speicher, Hilfsfunktionen, Navigation, Fortschritt, Sprache */
(function(){
"use strict";
const A = window.APP = {};
const KEY = "skriptlernen_v1";
const today = () => { const d = new Date(); return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); };
A.today = today;
const dayDiff = (a,b) => Math.round((new Date(b+"T12:00:00") - new Date(a+"T12:00:00"))/86400000);
A.dayDiff = dayDiff;
const addDays = (a,n) => { const d = new Date(a+"T12:00:00"); d.setDate(d.getDate()+n); return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); };
A.addDays = addDays;
A.fmtDate = s => { const [y,m,d]=s.split("-"); return d+"."+m+"."+y; };

function defaults(){ return { v:1, planStart:null, planDone:{}, practiceDays:[], cards:{}, exam:[], roleplay:[], blitz:[], quiz:{}, checklist:{}, settings:{ rate:0.95, theme:"auto" }, edits:{}, extraPhases:[] }; }
let S;
try { S = JSON.parse(localStorage.getItem(KEY) || "null") || defaults(); } catch(e){ S = defaults(); }
S = Object.assign(defaults(), S);
if (!S.planStart) S.planStart = today();
function save(){ try { localStorage.setItem(KEY, JSON.stringify(S)); } catch(e){ A.storageOk = false; } }
A.S = S; A.save = save; A.defaults = defaults;
A.storageOk = true; try { localStorage.setItem(KEY+"_t","1"); localStorage.removeItem(KEY+"_t"); } catch(e){ A.storageOk = false; }

A.practiced = () => { const t = today(); if (!S.practiceDays.includes(t)) { S.practiceDays.push(t); save(); } };
A.streak = () => { const days = new Set(S.practiceDays); let n = 0; let d = today(); if (!days.has(d)) d = addDays(d,-1); while (days.has(d)) { n++; d = addDays(d,-1); } return n; };

A.esc = s => String(s==null?"":s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
A.shuffle = a => { a = a.slice(); for (let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
A.pick = a => a[Math.floor(Math.random()*a.length)];

/* Skript mit eigenen Korrekturen und Zusatzphasen */
A.phases = () => {
  const base = window.SKRIPT.phases.concat(S.extraPhases || []);
  return base.map(p => Object.assign({}, p, { lines: p.lines.map(l => S.edits[l.id] ? Object.assign({}, l, { text: S.edits[l.id] }) : l) }));
};
A.allLines = () => { const out = []; A.phases().forEach((p,pi) => p.lines.forEach((l,li) => out.push(Object.assign({}, l, { phase:p.id, phaseTitel:p.titel, pi, li })))); return out; };
A.phaseById = id => A.phases().find(p => p.id === id);
A.coach = id => (window.COACH.lines && window.COACH.lines[id]) || (/^ew/.test(id) ? window.COACH.einwandAllgemein : null) || null;
/* Die 16 offiziellen Einwände aus script-data.js, zusammengefasst je Einwandnummer */
A.officialObjections = () => {
  const p = window.SKRIPT.phases.find(x => x.id === "einwand"); if (!p) return [];
  const map = {}; const order = [];
  p.lines.forEach(l0 => {
    const l = S.edits[l0.id] ? Object.assign({}, l0, { text: S.edits[l0.id] }) : l0;
    const n = l.einwand;
    if (!map[n]) { map[n] = { id: "off"+n, nr: n, offiziell: true, t: l.cue || "", antworten: [] }; order.push(n); }
    if (l.cue && !map[n].t) map[n].t = l.cue;
    map[n].antworten.push({ label: l.label || "", text: l.text });
  });
  return order.map(n => map[n]);
};
A.allObjections = () => {
  const off = A.officialObjections();
  const extra = Object.keys(window.RP.einwaende).map(k => Object.assign({ id: k, offiziell: false }, window.RP.einwaende[k]));
  return off.concat(extra);
};
/* Offizielle Hinweise aus der Einwandbehandlung je Einwandnummer */
A.einwandTipps = nr => (window.SKRIPT.einwandTipps && window.SKRIPT.einwandTipps[nr]) || [];
/* Platzhalter {…} hervorheben */
A.fmtText = t => A.esc(t).replace(/\{([^}]*)\}/g, "<span class='platzhalter' title='Platzhalter für die echten Daten des Kunden'>{$1}</span>");
/* Text für Vorlesen und Vergleich: Platzhalter entfernen */
A.spokenText = t => String(t).replace(/\s*\{[^}]*\}\s*/g, " ").replace(/\s+/g, " ").trim();
/* Stichwort für eine Zeile: Kundenzeile (Einwand) oder vorherige Skriptzeile */
A.cueFor = (l, all) => {
  all = all || A.allLines();
  if (l.cue) return { art: "kunde", text: l.cue };
  const i = all.findIndex(x => x.id === l.id);
  if (i > 0 && all[i-1].phase === l.phase) return { art: "vorher", text: all[i-1].text };
  return null;
};
A.cueHtml = c => !c ? "" : (c.art === "kunde" ? "<div class='cue kunde-cue'><span class='pill blau'>Kunde sagt</span><br>„"+A.esc(c.text)+"“</div>" : "<div class='cue'>Vorher kam:<br>„"+A.esc(c.text)+"“</div>");
A.lineLabel = l => (l.einwand ? "Einwand "+String(l.einwand).padStart(2,"0") : "") + (l.label ? (l.einwand ? " · " : "") + l.label : "");

/* Karten: einfache Wiederholung mit Abständen (in Stunden) */
const INTERVALS = [0, 0.2, 4, 24, 72, 168, 336];
A.card = id => S.cards[id] || (S.cards[id] = { box:0, due:0, seen:0, ok:0, bad:0 });
A.rate = (id, ok) => {
  const c = A.card(id); c.seen++;
  if (ok) { c.ok++; c.box = Math.min(c.box+1, INTERVALS.length-1); } else { c.bad++; c.box = Math.max(0, Math.min(c.box-2, 1)); }
  c.due = Date.now() + INTERVALS[c.box]*3600000;
  A.practiced(); save();
};
A.setScore = (id, pct) => A.rate(id, pct >= 85);
A.learnedPct = phaseId => {
  const lines = A.allLines().filter(l => !phaseId || phaseId==="alle" || l.phase===phaseId);
  if (!lines.length) return 0;
  const sum = lines.reduce((s,l) => s + Math.min(S.cards[l.id] ? S.cards[l.id].box : 0, 4)/4, 0);
  return Math.round(100*sum/lines.length);
};
A.weakLines = () => A.allLines().filter(l => !S.cards[l.id] || S.cards[l.id].box < 3);

/* Wörter, Vergleich */
A.words = t => String(t).split(/\s+/).filter(Boolean);
A.norm = w => String(w).toLowerCase().replace(/ß/g,"ss").replace(/[.,!?;:„“"‚‘'()\[\]…]/g,"").replace(/(\d),(\d)/g,"$1.$2").trim();
A.align = (target, spoken) => {
  const T = A.words(target), Sp = A.words(spoken);
  const a = T.map(A.norm), b = Sp.map(A.norm);
  const n=a.length, m=b.length;
  const dp = Array.from({length:n+1},()=>new Array(m+1).fill(0));
  for (let i=0;i<=n;i++) dp[i][0]=i; for (let j=0;j<=m;j++) dp[0][j]=j;
  for (let i=1;i<=n;i++) for (let j=1;j<=m;j++) dp[i][j] = Math.min(dp[i-1][j]+1, dp[i][j-1]+1, dp[i-1][j-1] + (a[i-1]===b[j-1]?0:1));
  let i=n,j=m; const res=[]; const extra=[];
  while (i>0 || j>0) {
    if (i>0 && j>0 && dp[i][j] === dp[i-1][j-1] + (a[i-1]===b[j-1]?0:1)) { res.unshift({ w:T[i-1], ok:a[i-1]===b[j-1], said:Sp[j-1] }); i--; j--; }
    else if (i>0 && dp[i][j] === dp[i-1][j]+1) { res.unshift({ w:T[i-1], ok:false }); i--; }
    else { extra.unshift(Sp[j-1]); j--; }
  }
  const ok = res.filter(r=>r.ok).length;
  const pct = Math.round(100*ok/Math.max(1,n));
  return { words:res, extra, pct, missing: res.filter(r=>!r.ok).map(r=>r.w) };
};

/* Vorlesen */
A.ttsOk = "speechSynthesis" in window;
A.voices = [];
function loadVoices(){ if (A.ttsOk) A.voices = speechSynthesis.getVoices() || []; }
if (A.ttsOk) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
A.speak = (text, onend) => {
  if (!A.ttsOk) { alert("Vorlesen wird von diesem Browser nicht unterstützt."); return; }
  speechSynthesis.cancel();
  const clean = A.spokenText(String(text).replace(/\s*\|\s*/g, ", "));
  const u = new SpeechSynthesisUtterance(clean); u.lang = "de-DE"; u.rate = S.settings.rate || 0.95;
  const v = A.voices.find(v => v.lang === "de-DE") || A.voices.find(v => /^de/i.test(v.lang)); if (v) u.voice = v;
  if (onend) u.onend = onend;
  speechSynthesis.speak(u);
};
A.stopSpeak = () => { if (A.ttsOk) speechSynthesis.cancel(); };

/* Spracheingabe */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
A.srOk = !!SR;
A.listen = (onResult, onEnd, onError) => {
  if (!SR) { onError && onError("nicht unterstützt"); return null; }
  let rec;
  try { rec = new SR(); } catch(e){ onError && onError("nicht unterstützt"); return null; }
  rec.lang = "de-DE"; rec.interimResults = true; rec.continuous = false; rec.maxAlternatives = 1;
  let finalText = "", start = Date.now();
  rec.onresult = e => { let t=""; for (let i=0;i<e.results.length;i++) t += e.results[i][0].transcript + " "; finalText = t.trim(); onResult(finalText, false); };
  rec.onerror = e => { onError && onError(e.error || "Fehler"); };
  rec.onend = () => { onEnd && onEnd(finalText, (Date.now()-start)/1000); };
  try { rec.start(); } catch(e){ onError && onError("Start fehlgeschlagen"); return null; }
  return rec;
};

/* Betonung markieren */
A.markBetonung = (text, list) => {
  let html = A.esc(text);
  (list||[]).forEach(b => { const e = A.esc(b).replace(/[.*+?^${}()|[\]\\]/g,"\\$&"); html = html.replace(new RegExp(e, "gi"), m => "<b class='betont'>"+m+"</b>"); });
  return html;
};

/* Navigation */
A.routes = {};
A.stack = [];
A.nav = (name, params, replace) => {
  A.stopSpeak();
  if (A.onLeave) { try { A.onLeave(); } catch(e){} A.onLeave = null; }
  if (!replace && A.current) A.stack.push(A.current);
  A.current = { name, params: params || {} };
  A.render();
  window.scrollTo(0,0);
};
A.back = () => { const p = A.stack.pop(); A.current = p || { name:"home", params:{} }; if (A.onLeave) { try { A.onLeave(); } catch(e){} A.onLeave = null; } A.render(); window.scrollTo(0,0); };
A.render = () => {
  const r = A.routes[A.current.name] || A.routes.home;
  const app = document.getElementById("app");
  document.getElementById("topTitle").textContent = r.title || "Skript lernen";
  document.getElementById("backBtn").hidden = A.stack.length === 0;
  app.innerHTML = "";
  r.render(app, A.current.params || {});
  const tab = r.tab || "home";
  document.querySelectorAll("#tabs button").forEach(b => b.classList.toggle("on", b.dataset.go === tab));
};

/* Aufgaben aus dem Plan automatisch abhaken */
A.autoDone = (mode, params) => {
  const plan = window.PLAN.tage; let changed = false;
  plan.forEach(d => d.aufgaben.forEach(a => {
    if (a.mode !== mode) return;
    const ap = a.params || {};
    const ok = Object.keys(ap).every(k => String(ap[k]) === String((params||{})[k]) || (k==="phase" && (params||{}).phase==="alle"));
    const loose = ["tipps","sek"].every(()=>true);
    if (ok && !S.planDone[a.id]) { S.planDone[a.id] = "auto"; changed = true; }
  }));
  if (changed) save();
};

/* Kleine Bausteine */
A.tippBox = html => "<div class='tipp'><span class='lbl'>TIPP</span><div>"+html+"</div></div>";
A.phaseChips = (sel, phases, withAll, withWeak) => {
  let h = "<div class='chips' data-chips>";
  if (withAll) h += "<button class='chip"+(sel==="alle"?" on":"")+"' data-ph='alle'>Alle Phasen</button>";
  phases.forEach(p => h += "<button class='chip"+(sel===p.id?" on":"")+"' data-ph='"+p.id+"'>"+A.esc(p.titel)+"</button>");
  if (withWeak) h += "<button class='chip"+(sel==="schwach"?" on":"")+"' data-ph='schwach'>Schwache Zeilen</button>";
  [["ew:1-4","Einwände 01 bis 04"],["ew:5-8","Einwände 05 bis 08"],["ew:9-12","Einwände 09 bis 12"],["ew:13-16","Einwände 13 bis 16"]].forEach(x => { if (phases.some(p => p.id === "einwand")) h += "<button class='chip"+(sel===x[0]?" on":"")+"' data-ph='"+x[0]+"'>"+x[1]+"</button>"; });
  return h + "</div>";
};
A.bindChips = (root, cb) => { root.querySelectorAll("[data-ph]").forEach(b => b.onclick = () => cb(b.dataset.ph)); };

/* Auswahl von Zeilen für Übungen */
A.selectLines = sel => {
  const all = A.allLines();
  if (!sel || sel === "alle") return all;
  if (sel === "schwach") { const w = A.weakLines(); return w.length ? w : all; }
  const m = /^ew:(\d+)-(\d+)$/.exec(sel);
  if (m) return all.filter(l => l.einwand && l.einwand >= +m[1] && l.einwand <= +m[2]);
  return all.filter(l => l.phase === sel);
};
/* Reihenfolge mit Wiederholung: fällige und schwache Karten zuerst */
A.orderCards = lines => {
  const now = Date.now();
  return A.shuffle(lines).sort((x,y) => {
    const cx = S.cards[x.id] || {box:0,due:0}, cy = S.cards[y.id] || {box:0,due:0};
    const px = (cx.due <= now ? 0 : 1)*10 + cx.box, py = (cy.due <= now ? 0 : 1)*10 + cy.box;
    return px - py;
  });
};
})();
