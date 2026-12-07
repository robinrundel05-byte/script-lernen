/* LERNEN: Übersicht, Lesen, Lernkarten, Lückentext, Erste Buchstaben, Spracheingabe, Prüfungsmodus */
(function(){
"use strict";
const A = window.APP, S = A.S, esc = A.esc;

function coachHtml(id){
  const c = A.coach(id); if (!c) return "";
  let h = "<div class='tipp'><span class='lbl'>TIPP: Aussprache und Auftreten</span>";
  if (c.betonung && c.betonung.length) h += "<div><b>Betonen:</b> "+c.betonung.map(esc).join(", ")+"</div>";
  if (c.pausen) h += "<div><b>Pausen:</b> "+esc(c.pausen).replace(/\|/g,"<span style='color:var(--red);font-weight:800'> ❙ </span>")+"</div>";
  if (c.tempo) h += "<div><b>Tempo:</b> "+esc(c.tempo)+"</div>";
  if (c.ton) h += "<div><b>Ton:</b> "+esc(c.ton)+"</div>";
  if (c.mimik) h += "<div><b>Mimik:</b> "+esc(c.mimik)+"</div>";
  if (c.gestik) h += "<div><b>Gestik:</b> "+esc(c.gestik)+"</div>";
  if (c.koerper) h += "<div><b>Körper:</b> "+esc(c.koerper)+"</div>";
  if (c.live) h += "<div style='margin-top:6px'><b>So klingt es live:</b> "+esc(c.live)+"</div>";
  h += "</div>";
  return h;
}
A.officialTippsHtml = nr => { const t = A.einwandTipps(nr); return t.length ? "<div class='tipp'><span class='lbl'>TIPP AUS DER EINWANDBEHANDLUNG</span><ul>"+t.map(x=>"<li>"+esc(x)+"</li>").join("")+"</ul></div>" : ""; };
/* Kopf einer Zeile: Label und Kundenstichwort in Listen */
A.listHead = (l, prevEw) => {
  let h = "";
  if (l.einwand && l.einwand !== prevEw) h += "<div class='ewlabel' style='margin-top:10px'>Einwand "+String(l.einwand).padStart(2,"0")+" von 16</div>";
  if (l.label && l.einwand) h += "<div class='note'><b>"+esc(l.label)+"</b></div>";
  if (l.cue) h += "<div class='regie kunde-r'>Kunde: „"+esc(l.cue)+"“</div>";
  return h;
};
A.coachHtml = coachHtml;

/* Übersicht Lernen */
A.routes.lernen = { title:"Lernen", tab:"lernen", render(root){
  const tiles = [
    ["lesen","📖","Lesen","Ganzer Text mit Regieanweisungen und Tipps"],
    ["karten","🃏","Lernkarten","Vorherige Zeile als Hinweis, dann aufdecken"],
    ["luecken","✏️","Lückentext","Schlüsselwörter verdeckt, antippen zum Aufdecken"],
    ["buchstaben","🔤","Erste Buchstaben","Nur der Anfangsbuchstabe jedes Wortes"],
    ["sprache","🎤","Spracheingabe","Zeile sprechen, App vergleicht und zeigt Prozent"],
    ["pruefung","🏁","Prüfungsmodus","Ganzes Skript aus dem Kopf, Zeile für Zeile"]
  ];
  root.innerHTML = "<h2>Lernen</h2><div class='grid'>"+tiles.map(t=>"<button class='tile' data-go='"+t[0]+"'><span class='ico'>"+t[1]+"</span><span class='tt'>"+t[2]+"</span><span class='ds'>"+t[3]+"</span></button>").join("")+"</div>"
   + "<h3>Fortschritt je Phase</h3>" + A.phases().map(p => { const pc = A.learnedPct(p.id); return "<div class='card tight'><div class='row' style='justify-content:space-between'><b>"+esc(p.titel)+"</b><span>"+pc+" %</span></div><div class='bar"+(pc>=90?" g":"")+"' style='margin-top:6px'><i style='width:"+pc+"%'></i></div><div class='note'>"+p.lines.length+" Zeilen</div></div>"; }).join("")
   + "<div class='card'><div class='row' style='justify-content:space-between'><b>🔥 Serie</b><span>"+A.streak()+" "+(A.streak()===1?"Tag":"Tage")+"</span></div><div class='note'>Geübt an "+S.practiceDays.length+" Tagen insgesamt.</div></div>";
  root.querySelectorAll("[data-go]").forEach(b => b.onclick = () => A.nav(b.dataset.go));
}};

/* Lesen */
A.routes.lesen = { title:"Lesen", tab:"lernen", render(root, params){
  let sel = params.phase || "alle"; let showTipps = !!params.tipps;
  const draw = () => {
    const phases = A.phases().filter(p => sel==="alle" || p.id===sel || (p.id==="einwand" && /^ew:/.test(sel))).map(p => (p.id==="einwand" && /^ew:/.test(sel)) ? Object.assign({}, p, { lines: p.lines.filter(l => { const m = /^ew:(\d+)-(\d+)$/.exec(sel); return l.einwand >= +m[1] && l.einwand <= +m[2]; }) }) : p);
    let h = A.phaseChips(sel, A.phases(), true, false);
    h += "<div class='row' style='margin-bottom:10px'><button class='btn small' id='ttsAll'>🔊 Phase vorlesen</button><button class='btn small' id='tipT'>"+(showTipps?"Tipps ausblenden":"Tipps anzeigen")+"</button></div>";
    h += "<div class='card'><div class='note'>"+esc(window.SKRIPT.meta.stand)+"</div><div class='note' style='margin-top:6px'>"+esc(window.SKRIPT.meta.platzhalterHinweis)+"</div><div class='note' style='margin-top:6px'>"+esc(window.SKRIPT.meta.hinweisZahlen)+"</div></div>";
    phases.forEach(p => {
      h += "<div class='phase'>"+esc(p.titel)+"</div>";
      if (p.ziel) h += "<div class='note' style='margin-bottom:6px'>"+esc(p.ziel)+"</div>";
      h += "<div class='card'>";
      let prevEw = null;
      p.lines.forEach((l,i) => {
        h += "<div class='line'>";
        h += A.listHead(l, prevEw); prevEw = l.einwand || prevEw;
        if (l.vor) h += "<div class='regie'>["+esc(l.vor)+"]</div>";
        h += "<div class='say'>"+A.fmtText(l.text)+(l.icon?" <span class='ico-inline'>"+l.icon+"</span>":"")+" <button class='btn small' data-say='"+esc(l.text)+"' aria-label='Vorlesen'>🔊</button></div>";
        if (l.nach) h += "<div class='regie'>["+esc(l.nach)+"]</div>";
        if (showTipps) { h += coachHtml(l.id); if (l.einwand) h += A.officialTippsHtml(l.einwand); }
        h += "</div>";
        if (l.id === "g3" && A.preisTippHtml) h += A.preisTippHtml();
      });
      h += "</div>";
    });
    root.innerHTML = h;
    A.bindChips(root, ph => { sel = ph; draw(); });
    root.querySelectorAll("[data-say]").forEach(b => b.onclick = () => A.speak(b.dataset.say));
    root.querySelector("#tipT").onclick = () => { showTipps = !showTipps; draw(); };
    root.querySelector("#ttsAll").onclick = () => {
      const txt = phases.map(p => p.lines.map(l => l.text).join(" ")).join(" ");
      A.speak(txt);
    };
    A.autoDone("lesen", { phase: sel, tipps: showTipps ? 1 : undefined });
  };
  draw();
}};

/* Lernkarten */
A.routes.karten = { title:"Lernkarten", tab:"lernen", render(root, params){
  let sel = params.phase || "alle";
  let queue = [], idx = 0, revealed = false, stats = { ok:0, bad:0 };
  const all = A.allLines();
  const prevText = l => { const i = all.findIndex(x => x.id === l.id); return i > 0 ? all[i-1].text : null; };
  const build = () => { queue = A.orderCards(A.selectLines(sel)); idx = 0; revealed = false; stats = {ok:0,bad:0}; };
  build();
  const draw = () => {
    let h = A.phaseChips(sel, A.phases(), true, true);
    if (idx >= queue.length) {
      h += "<div class='card big-card'><div class='score'>"+(stats.ok+stats.bad ? Math.round(100*stats.ok/(stats.ok+stats.bad)) : 0)+" %</div><p style='text-align:center'>Runde fertig: "+stats.ok+" gewusst, "+stats.bad+" nicht gewusst.</p><button class='btn primary' id='again'>Noch eine Runde</button></div>";
      root.innerHTML = h; A.bindChips(root, ph => { sel = ph; build(); draw(); });
      root.querySelector("#again").onclick = () => { build(); draw(); };
      if (stats.ok+stats.bad > 0) A.autoDone("karten", { phase: sel });
      return;
    }
    const l = queue[idx]; const cue = A.cueFor(l, all);
    h += "<div class='note' style='margin-bottom:6px'>Karte "+(idx+1)+" von "+queue.length+" · "+esc(l.phaseTitel)+(A.lineLabel(l)?" · "+esc(A.lineLabel(l)):"")+"</div>";
    h += "<div class='card big-card'>";
    h += cue ? A.cueHtml(cue) : "<div class='cue'>Das ist die erste Zeile.</div>";
    if (l.vor) h += "<div class='regie'>["+esc(l.vor)+"]</div>";
    h += "<p><b>"+(cue && cue.art==="kunde" ? "Was antwortest du?" : "Wie geht es weiter?")+"</b> Sag die Antwort laut.</p>";
    if (revealed) {
      h += "<div class='say' style='font-size:22px'>"+A.fmtText(l.text)+" <button class='btn small' id='tts'>🔊</button></div>";
      if (l.nach) h += "<div class='regie'>["+esc(l.nach)+"]</div>";
      h += coachHtml(l.id);
      if (l.einwand) h += A.officialTippsHtml(l.einwand);
    }
    h += "</div>";
    if (!revealed) h += "<button class='btn primary' id='rev' style='width:100%'>Aufdecken</button>";
    else h += "<div class='row'><button class='btn bad' id='no'>✖ Nicht gewusst</button><button class='btn good' id='yes'>✔ Gewusst</button></div>";
    root.innerHTML = h;
    A.bindChips(root, ph => { sel = ph; build(); draw(); });
    const r = root.querySelector("#rev"); if (r) r.onclick = () => { revealed = true; draw(); };
    const t = root.querySelector("#tts"); if (t) t.onclick = () => A.speak(l.text);
    const rate = ok => { A.rate(l.id, ok); ok ? stats.ok++ : stats.bad++; if (!ok) queue.push(l); idx++; revealed = false; draw(); };
    const y = root.querySelector("#yes"); if (y) y.onclick = () => rate(true);
    const n = root.querySelector("#no"); if (n) n.onclick = () => rate(false);
  };
  draw();
}};

/* Lückentext */
const STOP = new Set("der die das den dem des ein eine einen einem einer und oder aber auch nur noch ja ne okay da es ich sie wir ihr du er ist sind war waren wird werden haben hat habe hatte bei mit für von zu zum zur auf in im an am als wie so dann mal kurz bitte genau super perfekt wunderbar dass wenn weil sich mir mich dir dich uns euch ihm ihn ihnen nicht kein keine einen".split(" "));
function splitKeepPlaceholder(text){
  const parts = String(text).split(/(\{[^}]*\})/); const out = [];
  parts.forEach(pt => { if (/^\{.*\}$/.test(pt)) out.push(pt); else out.push.apply(out, A.words(pt)); });
  return out;
}
function isKey(w){ const n = A.norm(w); if (!n) return false; if (/\d/.test(n)) return true; if (STOP.has(n)) return false; return n.length >= 6; }
A.routes.luecken = { title:"Lückentext", tab:"lernen", render(root, params){
  let sel = params.phase || "alle", allOpen = false;
  const draw = () => {
    const phases = A.phases().filter(p => sel==="alle" || p.id===sel || (p.id==="einwand" && /^ew:/.test(sel))).map(p => (p.id==="einwand" && /^ew:/.test(sel)) ? Object.assign({}, p, { lines: p.lines.filter(l => { const m = /^ew:(\d+)-(\d+)$/.exec(sel); return l.einwand >= +m[1] && l.einwand <= +m[2]; }) }) : p);
    let h = A.phaseChips(sel, A.phases(), true, false);
    h += "<div class='row' style='margin-bottom:10px'><button class='btn small' id='all'>"+(allOpen?"Alle Lücken verdecken":"Alle Lücken aufdecken")+"</button></div><p class='note'>Tippe auf eine Lücke, um das Wort zu sehen.</p>";
    phases.forEach(p => {
      h += "<div class='phase'>"+esc(p.titel)+"</div><div class='card'>";
      let prevEw = null;
      p.lines.forEach(l => {
        h += A.listHead(l, prevEw); prevEw = l.einwand || prevEw;
        if (l.vor) h += "<div class='regie'>["+esc(l.vor)+"]</div>";
        h += "<div class='line say'>" + splitKeepPlaceholder(l.text).map(w => /^\{.*\}[,.]?$/.test(w) ? "<span class='platzhalter'>"+esc(w)+"</span>" : isKey(w) ? "<span class='hidden-word"+(allOpen?" on":"")+"'>"+esc(w)+"</span>" : esc(w)).join(" ") + "</div>";
        if (l.nach) h += "<div class='regie'>["+esc(l.nach)+"]</div>";
      });
      h += "</div>";
    });
    root.innerHTML = h;
    A.bindChips(root, ph => { sel = ph; draw(); });
    root.querySelectorAll(".hidden-word").forEach(s => s.onclick = () => s.classList.toggle("on"));
    root.querySelector("#all").onclick = () => { allOpen = !allOpen; draw(); };
    A.autoDone("luecken", { phase: sel });
  };
  draw();
}};

/* Erste Buchstaben */
function firstLetters(text){
  return A.words(text).map(w => {
    const m = w.match(/^([^A-Za-zÄÖÜäöüß0-9]*)([A-Za-zÄÖÜäöüß0-9])(.*)$/);
    if (!m) return esc(w);
    const rest = m[3].replace(/[A-Za-zÄÖÜäöüß0-9]/g, "·");
    return esc(m[1]) + "<b>" + esc(m[2]) + "</b>" + esc(rest);
  }).join(" ");
}
A.routes.buchstaben = { title:"Erste Buchstaben", tab:"lernen", render(root, params){
  let sel = params.phase || "alle", show = false;
  const draw = () => {
    const phases = A.phases().filter(p => sel==="alle" || p.id===sel || (p.id==="einwand" && /^ew:/.test(sel))).map(p => (p.id==="einwand" && /^ew:/.test(sel)) ? Object.assign({}, p, { lines: p.lines.filter(l => { const m = /^ew:(\d+)-(\d+)$/.exec(sel); return l.einwand >= +m[1] && l.einwand <= +m[2]; }) }) : p);
    let h = A.phaseChips(sel, A.phases(), true, false);
    h += "<div class='row' style='margin-bottom:10px'><button class='btn small' id='sh'>"+(show?"Lösung verbergen":"Lösung anzeigen")+"</button></div><p class='note'>Sprich jede Zeile laut und nutze nur die Anfangsbuchstaben als Hilfe.</p>";
    phases.forEach(p => {
      h += "<div class='phase'>"+esc(p.titel)+"</div><div class='card'>";
      let prevEw = null;
      p.lines.forEach(l => {
        h += A.listHead(l, prevEw); prevEw = l.einwand || prevEw;
        if (l.vor) h += "<div class='regie'>["+esc(l.vor)+"]</div>";
        h += "<div class='line'><div class='fl'>"+firstLetters(l.text)+"</div>"+(show?"<div class='say' style='margin-top:6px'>"+A.fmtText(l.text)+"</div>":"")+"</div>";
        if (l.nach) h += "<div class='regie'>["+esc(l.nach)+"]</div>";
      });
      h += "</div>";
    });
    root.innerHTML = h;
    A.bindChips(root, ph => { sel = ph; draw(); });
    root.querySelector("#sh").onclick = () => { show = !show; draw(); };
    A.autoDone("buchstaben", { phase: sel });
  };
  draw();
}};

/* Spracheingabe: Vergleich einer gesprochenen Zeile */
A.speechBox = (root, target, opts) => {
  opts = opts || {};
  const box = document.createElement("div");
  root.appendChild(box);
  let rec = null, recording = false;
  const drawInput = (msg) => {
    box.innerHTML = "<div class='row'>" + (A.srOk ? "<button class='btn primary' id='mic'>🎤 Sprechen</button>" : "") + "</div>"
      + (!A.srOk ? "<p class='note'>Spracheingabe wird von diesem Browser nicht unterstützt (zum Beispiel iPhone Safari ohne diese Funktion). Tipp die Zeile ein oder bewerte dich selbst.</p>" : "")
      + (msg ? "<p class='note'>"+esc(msg)+"</p>" : "")
      + "<textarea id='typed' placeholder='Oder hier eintippen, was du gesagt hast'></textarea>"
      + "<div class='row' style='margin-top:8px'><button class='btn' id='cmp'>Vergleichen</button></div>"
      + "<div class='row' style='margin-top:8px'><button class='btn bad' id='selfNo'>✖ Selbst: nicht gewusst</button><button class='btn good' id='selfOk'>✔ Selbst: gewusst</button></div>";
    const mic = box.querySelector("#mic");
    if (mic) mic.onclick = () => {
      if (recording) { try { rec && rec.stop(); } catch(e){} return; }
      recording = true; mic.textContent = "⏹ Stopp"; mic.classList.add("mic","on");
      rec = A.listen(t => { box.querySelector("#typed").value = t; }, (t, secs) => { recording = false; if (t) showResult(t, secs); else drawInput("Ich habe nichts verstanden. Versuch es nochmal."); }, err => { recording = false; drawInput("Spracheingabe nicht möglich (" + err + "). Tipp die Zeile ein oder bewerte dich selbst."); });
    };
    box.querySelector("#cmp").onclick = () => { const t = box.querySelector("#typed").value.trim(); if (t) showResult(t, null); };
    box.querySelector("#selfOk").onclick = () => { opts.onDone && opts.onDone(100, "selbst"); };
    box.querySelector("#selfNo").onclick = () => { opts.onDone && opts.onDone(0, "selbst"); };
  };
  const showResult = (spoken, secs) => {
    const r = A.align(A.spokenText(target), spoken);
    let h = "<div class='score' style='color:"+(r.pct>=90?"var(--green)":r.pct>=70?"var(--amber)":"var(--red)")+"'>"+r.pct+" %</div>";
    h += "<p style='text-align:center' class='note'>Übereinstimmung mit dem Skript</p>";
    h += "<div class='card'><div class='say'>" + r.words.map(w => "<span class='"+(w.ok?"ok-w":"bad-w")+"'>"+esc(w.w)+"</span>").join(" ") + "</div>";
    if (r.missing.length) h += "<p><b>Fehlt oder anders:</b> "+r.missing.map(esc).join(", ")+"</p>";
    if (r.extra.length) h += "<p class='note'><b>Zusätzlich gesagt:</b> "+r.extra.map(esc).join(", ")+"</p>";
    h += "<p class='note'><b>Erkannt:</b> „"+esc(spoken)+"“</p>";
    if (secs && secs > 0.5) { const wpm = Math.round(A.words(spoken).length / secs * 60); h += "<p class='note'>Tempo: etwa "+wpm+" Wörter pro Minute</p>"; opts.wpm = wpm; }
    h += "</div><div class='row'><button class='btn' id='retry'>Nochmal</button><button class='btn primary' id='next'>"+(opts.nextLabel||"Weiter")+"</button></div>";
    box.innerHTML = h;
    box.querySelector("#retry").onclick = () => drawInput();
    box.querySelector("#next").onclick = () => { opts.onDone && opts.onDone(r.pct, "vergleich", opts.wpm); };
  };
  drawInput();
  return box;
};

A.routes.sprache = { title:"Abfrage per Spracheingabe", tab:"lernen", render(root, params){
  let sel = params.phase || "alle", queue = A.orderCards(A.selectLines(sel)), idx = 0, results = [];
  const all = A.allLines();
  const draw = () => {
    let h = A.phaseChips(sel, A.phases(), true, true);
    if (idx >= queue.length) {
      const avg = results.length ? Math.round(results.reduce((a,b)=>a+b,0)/results.length) : 0;
      h += "<div class='card big-card'><div class='score'>"+avg+" %</div><p style='text-align:center'>Durchschnitt über "+results.length+" Zeilen.</p><button class='btn primary' id='again'>Nochmal</button></div>";
      root.innerHTML = h; A.bindChips(root, ph => { sel = ph; queue = A.orderCards(A.selectLines(sel)); idx = 0; results = []; draw(); });
      root.querySelector("#again").onclick = () => { queue = A.orderCards(A.selectLines(sel)); idx = 0; results = []; draw(); };
      return;
    }
    const l = queue[idx]; const cue = A.cueFor(l, all);
    h += "<div class='note'>Zeile "+(idx+1)+" von "+queue.length+" · "+esc(l.phaseTitel)+(A.lineLabel(l)?" · "+esc(A.lineLabel(l)):"")+"</div><div class='card'>";
    h += cue ? A.cueHtml(cue) : "<div class='cue'>Erste Zeile.</div>";
    h += "<p><b>"+(cue && cue.art==="kunde" ? "Sag deine Antwort auf diesen Einwand." : "Sag die nächste Zeile.")+"</b></p><details><summary>Lösung anzeigen</summary><div class='say'>"+A.fmtText(l.text)+"</div></details></div><div id='sb'></div>";
    root.innerHTML = h;
    A.bindChips(root, ph => { sel = ph; queue = A.orderCards(A.selectLines(sel)); idx = 0; results = []; draw(); });
    A.speechBox(root.querySelector("#sb"), l.text, { onDone: pct => { A.setScore(l.id, pct); results.push(pct); idx++; A.practiced(); draw(); } });
  };
  draw();
}};

/* Prüfungsmodus */
A.routes.pruefung = { title:"Prüfungsmodus", tab:"lernen", render(root, params){
  const phases = A.phases();
  const gespraech = phases.filter(p => p.gruppe !== "einwand");
  const hatEinwand = phases.some(p => p.gruppe === "einwand");
  let von = params.von || gespraech[0].id, bis = params.bis || gespraech[gespraech.length-1].id;
  let mode = "selbst"; // selbst | sprache
  let started = false, idx = 0, results = [], lines = [];
  let gemischt = params.gemischt ? +params.gemischt : 0;
  const einwandNummern = () => { const set = []; A.allLines().forEach(l => { if (l.einwand && !set.includes(l.einwand)) set.push(l.einwand); }); return set; };
  const range = () => {
    if (gemischt) {
      const nrs = A.shuffle(einwandNummern()).slice(0, gemischt);
      return A.allLines().filter(l => l.einwand && nrs.includes(l.einwand));
    }
    const a = phases.findIndex(p => p.id === von), b = phases.findIndex(p => p.id === bis);
    const ids = phases.slice(Math.min(a,b), Math.max(a,b)+1).map(p => p.id);
    return A.allLines().filter(l => ids.includes(l.phase));
  };
  const finish = () => {
    const avg = results.length ? Math.round(results.reduce((a,b)=>a+b,0)/results.length) : 0;
    S.exam.push({ d: A.today(), pct: avg, von, bis, n: results.length }); save();
    A.practiced();
    const full = !gemischt && von === gespraech[0].id && bis === gespraech[gespraech.length-1].id;
    if (gemischt) A.autoDone("pruefung", { gemischt });
    else if (full) A.autoDone("pruefung", {}); else A.autoDone("pruefung", { von, bis });
    let h = "<div class='card big-card'><div class='score' style='color:"+(avg>=90?"var(--green)":"var(--amber)")+"'>"+avg+" %</div><p style='text-align:center'>"+(avg>=90?"Stark! Ziel von 90 Prozent erreicht.":"Noch nicht bei 90 Prozent. Wiederhole die Zeilen, die nicht saßen.")+"</p></div>";
    h += "<div class='card'>" + lines.map((l,i) => "<div class='line'><div class='note'>"+esc(l.phaseTitel)+"</div><div>"+esc(l.text)+"</div><b style='color:"+(results[i]>=85?"var(--green)":"var(--red)")+"'>"+(results[i]!=null?results[i]+" %":"")+"</b></div>").join("") + "</div>";
    h += "<button class='btn primary' id='again' style='width:100%'>Nochmal prüfen</button>";
    root.innerHTML = h;
    root.querySelector("#again").onclick = () => { started = false; idx = 0; results = []; draw(); };
  };
  const draw = () => {
    if (!started) {
      const opts = ph => phases.map(p => "<option value='"+p.id+"'"+(p.id===ph?" selected":"")+">"+esc(p.titel)+"</option>").join("");
      const hist = S.exam.slice(-5).reverse();
      root.innerHTML = "<div class='card'><p>Sag das Skript von Anfang bis Ende aus dem Kopf, Zeile für Zeile. Bei den Einwänden steht der Satz des Kunden als Stichwort, du sagst die offizielle Antwort. Nach jeder Zeile deckst du die Lösung auf und bewertest dich, oder du nutzt die Spracheingabe.</p>"
        + "<label>Von Phase <select id='von' class='btn' style='width:100%'>"+opts(von)+"</select></label>"
        + "<label style='display:block;margin-top:8px'>Bis Phase <select id='bis' class='btn' style='width:100%'>"+opts(bis)+"</select></label>"
        + "<div class='row' style='margin-top:10px'><button class='chip"+(mode==="selbst"?" on":"")+"' data-m='selbst'>Selbst bewerten</button><button class='chip"+(mode==="sprache"?" on":"")+"' data-m='sprache'>Mit Spracheingabe</button></div>"
        + "<button class='btn primary' id='start' style='width:100%;margin-top:12px'>Prüfung starten</button>"
        + (hatEinwand ? "<hr><b>Einwände gemischt</b><p class='note'>Zufällige Einwände aus den 16, der Kunde sagt seinen Satz, du antwortest.</p><div class='row'><button class='btn' id='mix4'>4 Einwände</button><button class='btn' id='mix8'>8 Einwände</button><button class='btn' id='mix16'>Alle 16</button></div>" : "")
        + "</div>"
        + (hist.length ? "<h3>Letzte Prüfungen</h3><div class='card'>"+hist.map(e => "<div class='row' style='justify-content:space-between'><span>"+A.fmtDate(e.d)+"</span><b>"+e.pct+" %</b></div>").join("")+"</div>" : "");
      root.querySelector("#von").onchange = e => von = e.target.value;
      root.querySelector("#bis").onchange = e => bis = e.target.value;
      root.querySelectorAll("[data-m]").forEach(b => b.onclick = () => { mode = b.dataset.m; draw(); });
      root.querySelector("#start").onclick = () => { gemischt = 0; lines = range(); started = true; idx = 0; results = []; draw(); };
      [4,8,16].forEach(n => { const b = root.querySelector("#mix"+n); if (b) b.onclick = () => { gemischt = n; lines = range(); started = true; idx = 0; results = []; draw(); }; });
      return;
    }
    if (idx >= lines.length) { finish(); return; }
    const l = lines[idx];
    let h = "<div class='note'>Zeile "+(idx+1)+" von "+lines.length+" · "+esc(l.phaseTitel)+(A.lineLabel(l)?" · "+esc(A.lineLabel(l)):"")+"</div><div class='bar' style='margin:6px 0 10px'><i style='width:"+(100*idx/lines.length)+"%'></i></div>";
    h += "<div class='card'>";
    let cue = null;
    if (l.cue) cue = { art: "kunde", text: l.cue };
    else if (idx > 0) cue = { art: "vorher", text: lines[idx-1].text };
    h += cue ? A.cueHtml(cue) : "<div class='cue'>Beginne mit der ersten Zeile.</div>";
    h += "<p><b>"+(cue && cue.art==="kunde" ? "Was antwortest du?" : "Welche Zeile kommt jetzt?")+"</b></p><details id='sol'><summary>Lösung aufdecken</summary>" + (l.vor?"<div class='regie'>["+esc(l.vor)+"]</div>":"") + "<div class='say'>"+A.fmtText(l.text)+"</div>" + (l.nach?"<div class='regie'>["+esc(l.nach)+"]</div>":"") + "</details></div><div id='sb'></div>";
    root.innerHTML = h;
    const sb = root.querySelector("#sb");
    if (mode === "sprache") {
      A.speechBox(sb, l.text, { nextLabel: idx === lines.length-1 ? "Auswertung" : "Nächste Zeile", onDone: pct => { results.push(pct); A.setScore(l.id, pct); idx++; draw(); } });
    } else {
      sb.innerHTML = "<div class='row'><button class='btn bad' id='no'>✖ Nicht gewusst</button><button class='btn' id='half'>〜 Teilweise</button><button class='btn good' id='yes'>✔ Gewusst</button></div>";
      const r = v => { results.push(v); A.setScore(l.id, v); idx++; draw(); };
      sb.querySelector("#no").onclick = () => r(0);
      sb.querySelector("#half").onclick = () => r(50);
      sb.querySelector("#yes").onclick = () => r(100);
    }
  };
  draw();
}};
})();
