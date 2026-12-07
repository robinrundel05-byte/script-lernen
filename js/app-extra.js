/* WEITERE ÜBUNGEN: Blitzrunde, Checkliste, Vertrauensquiz, Stimme, Tagesmix, Skript bearbeiten */
(function(){
"use strict";
const A = window.APP, S = A.S, esc = A.esc, RP = window.RP;

/* Einwand Blitzrunde */
A.routes.blitz = { title:"Einwand Blitzrunde", tab:"ueben", render(root, params){
  const sek = params.sek || 10;
  let pool = params.pool || "offiziell", ids = [], idx = 0, limit = 0, left = sek, timer = null, revealed = false, stats = { ok:0, bad:0 };
  const buildPool = () => {
    const all = A.allObjections();
    let list = pool === "alle" ? all : pool === "extra" ? all.filter(o => !o.offiziell) : all.filter(o => o.offiziell);
    ids = A.shuffle(list.map(o => o.id));
    limit = Math.min(ids.length, 10);
  };
  const findObj = id => A.allObjections().find(o => o.id === id);
  buildPool();
  const stop = () => { if (timer) { clearInterval(timer); timer = null; } };
  A.onLeave = stop;
  const startTimer = () => {
    stop(); left = sek;
    timer = setInterval(() => { left--; const el = root.querySelector("#tm"); if (el) { el.textContent = left; el.style.color = left <= 3 ? "var(--red)" : ""; } if (left <= 0) { stop(); revealed = true; draw(); } }, 1000);
  };
  const draw = () => {
    if (idx >= limit) {
      stop();
      A.autoDone("blitz", { sek: params.sek });
      root.innerHTML = "<div class='card big-card'><div class='score'>"+stats.ok+" / "+(stats.ok+stats.bad)+"</div><p style='text-align:center'>Blitzrunde fertig.</p><button class='btn primary' id='again'>Noch eine Runde</button></div>";
      root.querySelector("#again").onclick = () => { buildPool(); idx = 0; stats = {ok:0,bad:0}; revealed = false; draw(); startTimer(); };
      return;
    }
    const o = findObj(ids[idx]);
    const chips = "<div class='chips'>"+[["offiziell","16 offizielle Einwände"],["extra","Weitere Einwände"],["alle","Alle gemischt"]].map(x=>"<button class='chip"+(pool===x[0]?" on":"")+"' data-pool='"+x[0]+"'>"+x[1]+"</button>").join("")+"</div>";
    let h = chips + "<div class='note'>Einwand "+(idx+1)+" von "+limit+(o.offiziell?" · offizieller Einwand "+String(o.nr).padStart(2,"0"):" · weiterer Einwand")+"</div>";
    h += "<div class='card big-card' style='text-align:center'><div class='note'>Der Kunde sagt:</div><div style='font-size:24px;font-weight:700;margin:10px 0'>„"+esc(o.t)+"“</div>";
    if (!revealed) h += "<div class='timer' id='tm'>"+left+"</div><p class='note'>Antworte laut in "+sek+" Sekunden.</p>";
    h += "</div>";
    if (!revealed) h += "<button class='btn primary' id='show' style='width:100%'>Ich habe geantwortet</button>";
    else {
      if (o.offiziell) {
        h += "<div class='card'><div class='ewlabel'>Offizielle Antwort</div>" + o.antworten.map(a => (a.label ? "<div class='note' style='margin-top:6px'><b>"+esc(a.label)+"</b></div>" : "") + "<div class='say'>"+esc(a.text)+"</div>").join("") + "</div>";
        h += A.officialTippsHtml(o.nr);
      } else {
        h += A.tippBox("<p>"+esc(o.tipp)+"</p><p><b>Musterantwort:</b> „"+esc(o.beispiel)+"“</p>");
      }
      h += "<button class='btn small' id='tts' style='margin-top:8px'>🔊 Antwort vorlesen</button>";
      h += "<div class='row' style='margin-top:10px'><button class='btn bad' id='no'>✖ Nicht gut</button><button class='btn good' id='yes'>✔ Gut beantwortet</button></div>";
    }
    root.innerHTML = h;
    const sh = root.querySelector("#show"); if (sh) sh.onclick = () => { stop(); revealed = true; draw(); };
    const tt = root.querySelector("#tts"); if (tt) tt.onclick = () => A.speak(o.offiziell ? o.antworten.map(a=>a.text).join(" ") : o.beispiel);
    root.querySelectorAll("[data-pool]").forEach(b => b.onclick = () => { stop(); pool = b.dataset.pool; buildPool(); idx = 0; revealed = false; stats = {ok:0,bad:0}; draw(); startTimer(); });
    const nx = ok => { ok ? stats.ok++ : stats.bad++; idx++; revealed = false; S.blitz.push({ d:A.today(), id: ids[idx-1], ok }); A.save(); A.practiced(); draw(); if (idx < limit) startTimer(); };
    const y = root.querySelector("#yes"); if (y) y.onclick = () => nx(true);
    const n = root.querySelector("#no"); if (n) n.onclick = () => nx(false);
  };
  draw(); if (idx < ids.length) startTimer();
}};

/* Auftreten Checkliste */
A.routes.checkliste = { title:"Auftreten Checkliste", tab:"ueben", render(root){
  const list = window.COACH.checkliste;
  const draw = () => {
    const n = list.filter(c => S.checklist[c.id]).length;
    root.innerHTML = "<p class='note'>Geh die Liste kurz durch, bevor du klingelst. Sie ist ein Tipp und kein offizieller Teil des Skripts.</p><div class='card'>"
      + list.map(c => "<div class='task'><button class='check"+(S.checklist[c.id]?" on":"")+"' data-c='"+c.id+"'>"+(S.checklist[c.id]?"✔":"")+"</button><div class='txt'>"+esc(c.t)+"</div></div>").join("")
      + "</div><div class='bar"+(n===list.length?" g":"")+"'><i style='width:"+(100*n/list.length)+"%'></i></div><p class='note'>"+n+" von "+list.length+"</p><button class='btn' id='clr' style='width:100%'>Alle Häkchen löschen</button>";
    root.querySelectorAll("[data-c]").forEach(b => b.onclick = () => { const id = b.dataset.c; S.checklist[id] = !S.checklist[id]; A.save(); draw(); });
    root.querySelector("#clr").onclick = () => { S.checklist = {}; A.save(); draw(); };
    if (n === list.length) A.autoDone("checkliste", {});
  };
  draw();
}};

/* Vertrauens Training */
A.routes.vertrauen = { title:"Vertrauens Training", tab:"ueben", render(root){
  let qs = A.shuffle(window.COACH.vertrauen), idx = 0, ok = 0, answered = null, order = null;
  const draw = () => {
    if (idx >= qs.length) {
      A.autoDone("vertrauen", {});
      root.innerHTML = "<div class='card big-card'><div class='score'>"+ok+" / "+qs.length+"</div><p style='text-align:center'>Quiz fertig.</p><button class='btn primary' id='again'>Nochmal</button></div>";
      root.querySelector("#again").onclick = () => { qs = A.shuffle(window.COACH.vertrauen); idx = 0; ok = 0; answered = null; draw(); };
      return;
    }
    const q = qs[idx];
    if (!order) order = A.shuffle(q.a.map((t,i)=>({t,i})));
    let h = "<div class='note'>Frage "+(idx+1)+" von "+qs.length+"</div><div class='card'><b style='font-size:19px'>"+esc(q.f)+"</b></div>";
    h += order.map(o => {
      let cls = "btn"; let style = "width:100%;margin-bottom:8px;justify-content:flex-start;text-align:left";
      if (answered !== null) { if (o.i === q.r) style += ";border-color:var(--green);background:color-mix(in srgb,var(--green) 18%,var(--card))"; else if (o.i === answered) style += ";border-color:var(--red);background:color-mix(in srgb,var(--red) 14%,var(--card))"; }
      return "<button class='"+cls+"' style='"+style+"' data-a='"+o.i+"'>"+esc(o.t)+"</button>";
    }).join("");
    if (answered !== null) { h += A.tippBox("<b>"+(answered===q.r?"Richtig. ":"Nicht ganz. ")+"</b>"+esc(q.e)) + "<button class='btn primary' id='nx' style='width:100%;margin-top:10px'>"+(idx===qs.length-1?"Auswertung":"Nächste Frage")+"</button>"; }
    root.innerHTML = h;
    root.querySelectorAll("[data-a]").forEach(b => b.onclick = () => { if (answered !== null) return; answered = +b.dataset.a; if (answered === q.r) ok++; draw(); });
    const nx = root.querySelector("#nx"); if (nx) nx.onclick = () => { idx++; answered = null; order = null; A.practiced(); draw(); };
  };
  draw();
}};

/* Stimme und Aussprache */
A.routes.stimme = { title:"Stimme und Aussprache", tab:"ueben", render(root, params){
  let tab = params.tab || "betonung";
  let li = 0, zi = 0, rec = null, recording = false, tempoRes = null;
  const lines = A.allLines();
  const tabs = [["betonung","Betonung"],["pausen","Pausen"],["tempo","Tempo"],["zungen","Zungenbrecher"]];
  const draw = () => {
    let h = "<div class='chips'>"+tabs.map(t=>"<button class='chip"+(tab===t[0]?" on":"")+"' data-tab='"+t[0]+"'>"+t[1]+"</button>").join("")+"</div>";
    const l = lines[li % lines.length]; const c = A.coach(l.id) || {};
    if (tab === "betonung") {
      h += "<p class='note'>Lies die Zeile laut und betone die fett markierten Wörter. Das sind Tipps, kein offizieller Skripttext.</p>";
      h += "<div class='card'><div class='note'>"+esc(l.phaseTitel)+"</div><div class='say' style='font-size:22px'>"+A.markBetonung(l.text, c.betonung)+"</div>"+(c.ton?"<p class='note'>Ton: "+esc(c.ton)+"</p>":"")+"</div>";
      h += "<div class='row'><button class='btn' id='tts'>🔊 Vorlesen</button><button class='btn primary' id='nx'>Nächste Zeile</button></div>";
    } else if (tab === "pausen") {
      const p = c.pausen || l.text;
      h += "<p class='note'>Achte auf die roten Pausenstriche ❙. Mach dort eine kurze Pause, bei Fragen wartest du auf die Reaktion des Kunden.</p>";
      h += "<div class='card'><div class='note'>"+esc(l.phaseTitel)+"</div><div class='say' style='font-size:22px'>"+esc(p).replace(/\|/g,"<span style='color:var(--red);font-weight:800'> ❙ </span>")+"</div></div>";
      h += "<div class='row'><button class='btn' id='tts'>🔊 Vorlesen</button><button class='btn primary' id='nx'>Nächste Zeile</button></div>";
    } else if (tab === "tempo") {
      h += "<p class='note'>Sprich die Zeile mit der Spracheingabe. Die App misst, wie lange du brauchst, und zeigt dein Tempo in Wörtern pro Minute. Ziel: deutlich und ruhig, etwa 110 bis 150 Wörter pro Minute. Bei Zahlen langsamer.</p>";
      h += "<div class='card'><div class='note'>"+esc(l.phaseTitel)+"</div><div class='say' style='font-size:22px'>"+esc(l.text)+"</div><div class='note'>"+A.words(l.text).length+" Wörter</div></div><div id='sb'></div>";
      h += "<div class='row' style='margin-top:10px'><button class='btn primary' id='nx'>Nächste Zeile</button></div>";
    } else {
      const z = window.COACH.zungenbrecher[zi % window.COACH.zungenbrecher.length];
      h += "<p class='note'>Warmup für Lippen und Zunge. Erst langsam und deutlich, dann schneller.</p><div class='card big-card'><div class='say' style='font-size:22px;text-align:center'>"+esc(z)+"</div></div>";
      h += "<div class='row'><button class='btn' id='tts'>🔊 Vorlesen</button><button class='btn primary' id='nxz'>Nächster Zungenbrecher</button></div>";
    }
    root.innerHTML = h;
    root.querySelectorAll("[data-tab]").forEach(b => b.onclick = () => { tab = b.dataset.tab; draw(); });
    const tt = root.querySelector("#tts"); if (tt) tt.onclick = () => A.speak(tab==="zungen" ? window.COACH.zungenbrecher[zi % window.COACH.zungenbrecher.length] : l.text);
    const nx = root.querySelector("#nx"); if (nx) nx.onclick = () => { li++; A.practiced(); A.autoDone("stimme", { tab }); draw(); };
    const nxz = root.querySelector("#nxz"); if (nxz) nxz.onclick = () => { zi++; A.practiced(); A.autoDone("stimme", { tab }); draw(); };
    if (tab === "tempo") {
      A.speechBox(root.querySelector("#sb"), l.text, { nextLabel: "Nächste Zeile", onDone: (pct, how, wpm) => { li++; A.practiced(); A.autoDone("stimme", { tab }); draw(); } });
    }
  };
  draw();
}};

/* Tagesmix 15 bis 20 Minuten */
A.routes.tagesmix = { title:"Tagesmix", tab:"ueben", render(root){
  const steps = [
    { t: "Zungenbrecher Warmup, 2 Minuten", go: "stimme", p: { tab: "zungen" } },
    { t: "Lernkarten, 5 Minuten", go: "karten", p: { phase: "alle" } },
    { t: "Erste Buchstaben oder Lückentext, 3 Minuten", go: "buchstaben", p: { phase: "alle" } },
    { t: "Einwand Blitzrunde, 4 Minuten", go: "blitz", p: {} },
    { t: "Rollenspiel mit einem Zufallskunden, 5 Minuten", go: "rollen", p: { thema: "zufall" } }
  ];
  A.mixDone = A.mixDone || {};
  root.innerHTML = "<p class='note'>Kurzes gemischtes Training für Tage mit wenig Zeit, etwa 15 bis 20 Minuten.</p><div class='card'>"
    + steps.map((s,i) => "<div class='task"+(A.mixDone[i]?" done":"")+"'><button class='check"+(A.mixDone[i]?" on":"")+"' data-m='"+i+"'>"+(A.mixDone[i]?"✔":"")+"</button><div class='txt'>"+esc(s.t)+"</div><button class='btn small' data-g='"+i+"'>Öffnen</button></div>").join("")
    + "</div>";
  root.querySelectorAll("[data-m]").forEach(b => b.onclick = () => { const i = b.dataset.m; A.mixDone[i] = !A.mixDone[i]; A.render(); });
  root.querySelectorAll("[data-g]").forEach(b => b.onclick = () => { const s = steps[b.dataset.g]; A.mixDone[b.dataset.g] = true; A.nav(s.go, s.p); });
}};

/* Skript bearbeiten */
A.routes.editor = { title:"Skript bearbeiten", tab:"mehr", render(root){
  const draw = () => {
    let h = "<div class='card'><p class='note'>Hier kannst du den Wortlaut korrigieren, falls eine Zeile nicht genau zum Original passt, oder neue Phasen ergänzen, zum Beispiel aus weiteren Videos. Alles bleibt nur auf diesem Gerät.</p></div>";
    A.phases().forEach(p => {
      h += "<div class='phase'>"+esc(p.titel)+(p.extra?" <span class='pill'>eigene Phase</span>":"")+"</div><div class='card'>";
      p.lines.forEach(l => { h += "<label class='note'>"+esc(l.id)+"</label><textarea data-id='"+l.id+"' style='min-height:70px;margin-bottom:10px'>"+esc(l.text)+"</textarea>"; });
      if (p.extra) h += "<button class='btn small' data-del='"+p.id+"' style='color:var(--red)'>Diese eigene Phase löschen</button>";
      h += "</div>";
    });
    h += "<div class='row'><button class='btn primary' id='save'>Speichern</button><button class='btn' id='orig'>Auf Original zurücksetzen</button></div>";
    h += "<h3>Neue Phase hinzufügen</h3><div class='card'><input type='text' id='nt' placeholder='Titel der Phase, zum Beispiel Video 3' style='min-height:50px'><textarea id='nl' placeholder='Eine Zeile pro Skriptzeile' style='margin-top:8px'></textarea><button class='btn' id='add' style='width:100%;margin-top:8px'>Phase hinzufügen</button></div>";
    root.innerHTML = h;
    root.querySelector("#save").onclick = () => {
      root.querySelectorAll("textarea[data-id]").forEach(t => {
        const id = t.dataset.id; const orig = window.SKRIPT.phases.concat(S.extraPhases).flatMap(p => p.lines).find(l => l.id === id);
        const v = t.value.trim();
        if (orig && v && v !== orig.text) S.edits[id] = v; else if (orig && v === orig.text) delete S.edits[id];
      });
      A.save(); alert("Gespeichert."); draw();
    };
    root.querySelector("#orig").onclick = () => { if (confirm("Alle Korrekturen am Wortlaut zurücksetzen?")) { S.edits = {}; A.save(); draw(); } };
    root.querySelector("#add").onclick = () => {
      const titel = root.querySelector("#nt").value.trim(); const txt = root.querySelector("#nl").value.trim();
      if (!titel || !txt) { alert("Bitte Titel und mindestens eine Zeile eingeben."); return; }
      const pid = "x" + Date.now();
      const lines = txt.split(/\n+/).map(s => s.trim()).filter(Boolean).map((s,i) => ({ id: pid+"_"+(i+1), text: s }));
      S.extraPhases.push({ id: pid, titel, kurz: "eigene Phase", extra: true, lines }); A.save(); draw();
    };
    root.querySelectorAll("[data-del]").forEach(b => b.onclick = () => { if (confirm("Eigene Phase löschen?")) { S.extraPhases = S.extraPhases.filter(p => p.id !== b.dataset.del); A.save(); draw(); } });
  };
  draw();
}};
})();
