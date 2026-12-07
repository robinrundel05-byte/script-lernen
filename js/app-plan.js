/* STARTSEITE: 14 Tage Lernplan, Üben Übersicht, Live Vorbild, Tipps, Fortschritt, Einstellungen */
(function(){
"use strict";
const A = window.APP, S = A.S, esc = A.esc;

A.planDay = () => Math.max(1, A.dayDiff(S.planStart, A.today()) + 1);
A.dayComplete = d => d.aufgaben.every(a => S.planDone[a.id]);

A.routes.home = { title:"Skript lernen", tab:"home", render(root){
  const tage = window.PLAN.tage;
  const cal = A.planDay();
  let firstOpen = tage.findIndex(d => !A.dayComplete(d)); if (firstOpen < 0) firstOpen = tage.length - 1;
  const behind = cal - 1 - firstOpen;
  if (A._selDay == null) A._selDay = Math.min(firstOpen, tage.length-1);
  const selIdx = Math.min(A._selDay, tage.length-1);
  const d = tage[selIdx];
  const totalTasks = tage.reduce((s,x)=>s+x.aufgaben.length,0), doneTasks = tage.reduce((s,x)=>s+x.aufgaben.filter(a=>S.planDone[a.id]).length,0);
  const endDate = A.addDays(S.planStart, 13);
  let h = "<div class='card'><div class='row' style='justify-content:space-between;align-items:center'><div><div class='note'>14 Tage Lernplan</div><h2 style='margin:0'>Tag "+Math.min(cal,14)+(cal>14?"+":"")+" von 14</h2></div><div style='text-align:right'><div style='font-size:24px'>🔥 "+A.streak()+"</div><div class='note'>Tage in Folge</div></div></div>";
  h += "<div class='bar' style='margin-top:10px'><i style='width:"+(100*doneTasks/totalTasks)+"%'></i></div><div class='note' style='margin-top:4px'>"+doneTasks+" von "+totalTasks+" Aufgaben erledigt · Start "+A.fmtDate(S.planStart)+" · geplant bis "+A.fmtDate(endDate)+"</div>";
  if (behind >= 1) h += "<div class='tipp'><span class='lbl'>HINWEIS</span>Du bist etwa "+behind+" "+(behind===1?"Tag":"Tage")+" hinter dem Kalender. Kein Stress: Mach einfach mit Tag "+(firstOpen+1)+" weiter, der Plan verschiebt sich mit dir. Lieber jeden Tag etwas als alles auf einmal.</div>";
  if (cal > 14 && firstOpen < 13 || (cal > 14 && !A.dayComplete(tage[13]))) h += "<div class='note' style='margin-top:6px'>Die 14 Tage sind im Kalender vorbei. Hol die offenen Tage in Ruhe nach.</div>";
  h += "</div>";
  h += "<div class='days'>" + tage.map((x,i) => "<button class='day"+(i===selIdx?" on":"")+(A.dayComplete(x)?" done":(x.aufgaben.some(a=>S.planDone[a.id])?" part":""))+"' data-day='"+i+"'>"+(i+1)+"</button>").join("") + "</div>";
  h += "<div class='card' style='margin-top:12px'><div class='note'>Tag "+d.tag+" · "+esc(d.dauer)+"</div><h3 style='margin-top:2px'>"+esc(d.titel)+"</h3>";
  d.aufgaben.forEach(a => {
    const done = !!S.planDone[a.id];
    h += "<div class='task"+(done?" done":"")+"'><button class='check"+(done?" on":"")+"' data-task='"+a.id+"' aria-label='Erledigt'>"+(done?"✔":"")+"</button><div class='txt'>"+esc(a.t)+"<div class='note'>etwa "+a.min+" Min</div></div><button class='btn small' data-open='"+a.id+"'>Öffnen</button></div>";
  });
  h += "</div>";
  const allL = A.learnedPct("alle");
  h += "<div class='card'><div class='row' style='justify-content:space-between'><b>Skript gelernt</b><span>"+allL+" %</span></div><div class='bar"+(allL>=90?" g":"")+"' style='margin-top:6px'><i style='width:"+allL+"%'></i></div></div>";
  h += "<div class='row'><button class='btn' data-go='rollen'>💬 Rollenspiel</button><button class='btn' data-go='pruefung'>🏁 Prüfung</button></div>";
  root.innerHTML = h;
  root.querySelectorAll("[data-day]").forEach(b => b.onclick = () => { A._selDay = +b.dataset.day; A.render(); });
  root.querySelectorAll("[data-task]").forEach(b => b.onclick = () => { const id = b.dataset.task; if (S.planDone[id]) delete S.planDone[id]; else { S.planDone[id] = "manuell"; A.practiced(); } A.save(); A.render(); });
  root.querySelectorAll("[data-open]").forEach(b => b.onclick = () => { const a = d.aufgaben.find(x => x.id === b.dataset.open); A.nav(a.mode, Object.assign({ planTask: a.id }, a.params || {})); });
  root.querySelectorAll("[data-go]").forEach(b => b.onclick = () => A.nav(b.dataset.go));
}};

A.routes.ueben = { title:"Üben", tab:"ueben", render(root){
  const tiles = [
    ["rollen","💬","Rollenspiel Chat","Simulierter Kunde mit Einwänden, offline"],
    ["blitz","⚡","Einwand Blitzrunde","Einwand, 10 Sekunden, dann Musterantwort"],
    ["checkliste","✅","Auftreten Checkliste","Vor der Tür: Kleidung, Ausweis, Stand, Lächeln"],
    ["vertrauen","🤝","Vertrauens Training","Was stärkt und was zerstört Vertrauen"],
    ["stimme","🗣️","Stimme und Aussprache","Betonung, Pausen, Tempo, Zungenbrecher"],
    ["tagesmix","⏱️","Tagesmix","15 bis 20 Minuten gemischte Übungen"],
    ["preise","💶","Preise","Preis Spickzettel und Preis Quiz"],
    ["live","🎬","So klingt es live","Vorbild aus den Trainer Videos"],
    ["tipps","💡","Tipps: Auftreten","Stimme, Gestik, Auftreten, Vertrauen"]
  ];
  root.innerHTML = "<h2>Üben</h2><div class='grid'>"+tiles.map(t=>"<button class='tile' data-go='"+t[0]+"'><span class='ico'>"+t[1]+"</span><span class='tt'>"+t[2]+"</span><span class='ds'>"+t[3]+"</span></button>").join("")+"</div>";
  root.querySelectorAll("[data-go]").forEach(b => b.onclick = () => A.nav(b.dataset.go));
}};

/* Live Vorbild */
A.routes.live = { title:"So klingt es live", tab:"ueben", render(root){
  let h = "<div class='card'><p>In den Videos ist kein Skripttext zu sehen, nur ein Trainer in roter Vodafone Jacke, der den Einstieg und den Abschluss vorspielt. Hier steht, was er sagt und wie er auftritt. <b>Der Lerntext bleibt das Skript unter Lesen.</b></p><p class='note'>"+esc(window.SKRIPT.meta.hinweisZahlen)+"</p></div>";
  window.SKRIPT.live.forEach(v => {
    h += "<h3>"+esc(v.titel)+"</h3><div class='card'>";
    v.schritte.forEach(s => {
      if (s.r === "reg") h += "<div class='regie'>["+esc(s.t)+"]</div>";
      else if (s.r === "kun") h += "<div class='line live-kun'>"+esc(s.t)+"</div>";
      else h += "<div class='line live-sag'>"+esc(s.t)+"</div>";
    });
    if (v.beispiel) h += "<p class='note'>"+esc(v.beispiel)+"</p>";
    h += A.tippBox("<b>Auftreten im Video</b><ul>"+v.auftritt.map(x=>"<li>"+esc(x)+"</li>").join("")+"</ul>") + "</div>";
  });
  root.innerHTML = h; A.autoDone("live", {});
}};

/* Allgemeine Tipps */
A.routes.tipps = { title:"Tipps: Auftreten", tab:"ueben", render(root){
  let h = "<div class='card'><p class='note'>Diese Tipps sind selbst geschrieben und kein Teil des offiziellen Skripts. Die Vorgaben deiner Schulung und deines Teamleiters gelten immer zuerst.</p></div>";
  window.COACH.allgemein.forEach(s => { h += "<h3>"+esc(s.titel)+"</h3>" + A.tippBox("<ul>"+s.punkte.map(p=>"<li>"+esc(p)+"</li>").join("")+"</ul>"); });
  root.innerHTML = h; A.autoDone("tipps", {});
}};

/* Mehr */
A.routes.mehr = { title:"Mehr", tab:"mehr", render(root){
  const tiles = [
    ["fortschritt","📈","Fortschritt","Prozent je Phase, Serie, Prüfungen"],
    ["editor","📝","Skript bearbeiten","Zeilen korrigieren, Zusatzphasen aus Videos"],
    ["einstellungen","⚙️","Einstellungen","Darstellung, Vorlese Tempo, Plan Startdatum, Daten"]
  ];
  root.innerHTML = "<h2>Mehr</h2><div class='grid'>"+tiles.map(t=>"<button class='tile' data-go='"+t[0]+"'><span class='ico'>"+t[1]+"</span><span class='tt'>"+t[2]+"</span><span class='ds'>"+t[3]+"</span></button>").join("")+"</div>"
   + "<div class='card' style='margin-top:12px'><b>Offline und unabhängig</b><p class='note'>Diese App läuft komplett auf deinem Gerät. Sie braucht keinen Bot und keinen Server. Dein Fortschritt wird nur hier im Browser gespeichert.</p>"
   + "<p class='note'>Auf den Homescreen legen: iPhone in Safari öffnen, Teilen, dann Zum Home Bildschirm. Android in Chrome: Menü, dann Zum Startbildschirm hinzufügen.</p>"
   + "<p class='note'>Speicher: "+(A.storageOk?"funktioniert":"nicht verfügbar, Fortschritt geht beim Schließen verloren")+" · Spracheingabe: "+(A.srOk?"verfügbar":"nicht verfügbar, du kannst tippen oder dich selbst bewerten")+" · Vorlesen: "+(A.ttsOk?"verfügbar":"nicht verfügbar")+"</p></div>";
  root.querySelectorAll("[data-go]").forEach(b => b.onclick = () => A.nav(b.dataset.go));
}};

A.routes.fortschritt = { title:"Fortschritt", tab:"mehr", render(root){
  let h = "<div class='card'><div class='row' style='justify-content:space-between'><b>🔥 Serie</b><span>"+A.streak()+" Tage</span></div><div class='note'>An "+S.practiceDays.length+" Tagen geübt.</div></div><h3>Phasen</h3>";
  A.phases().forEach(p => { const pc = A.learnedPct(p.id); h += "<div class='card tight'><div class='row' style='justify-content:space-between'><b>"+esc(p.titel)+"</b><span>"+pc+" %</span></div><div class='bar"+(pc>=90?" g":"")+"' style='margin-top:6px'><i style='width:"+pc+"%'></i></div></div>"; });
  h += "<h3>Prüfungen</h3><div class='card'>" + (S.exam.length ? S.exam.slice(-10).reverse().map(e => "<div class='row' style='justify-content:space-between'><span>"+A.fmtDate(e.d)+"</span><b>"+e.pct+" %</b></div>").join("") : "<span class='note'>Noch keine Prüfung gemacht.</span>") + "</div>";
  h += "<h3>Rollenspiele</h3><div class='card'>" + (S.roleplay.length ? S.roleplay.slice(-10).reverse().map(e => "<div class='row' style='justify-content:space-between'><span>"+A.fmtDate(e.d)+" · "+esc(e.persona)+"</span><b>"+e.score+" / 100</b></div>").join("") : "<span class='note'>Noch kein Rollenspiel gemacht.</span>") + "</div>";
  h += "<h3>Schwache Zeilen</h3><div class='card'>" + (A.weakLines().length ? A.weakLines().map(l => "<div class='line'>"+esc(l.text)+"</div>").join("") : "<span class='note'>Keine schwachen Zeilen mehr.</span>") + "</div>";
  root.innerHTML = h;
}};

A.routes.einstellungen = { title:"Einstellungen", tab:"mehr", render(root){
  const th = S.settings.theme || "auto";
  root.innerHTML = "<div class='card'><b>Darstellung</b><div class='row' style='margin-top:8px'>"+[["auto","Automatisch"],["light","Hell"],["dark","Dunkel"]].map(x=>"<button class='chip"+(th===x[0]?" on":"")+"' data-th='"+x[0]+"'>"+x[1]+"</button>").join("")+"</div></div>"
   + "<div class='card'><b>Vorlese Tempo: "+(S.settings.rate||0.95).toFixed(2)+"</b><input type='range' id='rate' min='0.5' max='1.5' step='0.05' value='"+(S.settings.rate||0.95)+"'><button class='btn small' id='test'>🔊 Probe hören</button></div>"
   + "<div class='card'><b>Start des 14 Tage Plans</b><p class='note'>Gespeichert beim ersten Öffnen: "+A.fmtDate(S.planStart)+"</p><input type='date' id='ps' value='"+S.planStart+"' class='btn' style='width:100%'></div>"
   + "<div class='card'><b>Daten</b><p class='note'>Fortschritt wird nur auf diesem Gerät gespeichert.</p><div class='row'><button class='btn' id='exp'>Sicherung anzeigen</button><button class='btn' id='imp'>Sicherung einlesen</button></div><button class='btn' id='reset' style='width:100%;margin-top:8px;color:var(--red)'>Fortschritt zurücksetzen</button><textarea id='bk' hidden></textarea></div>";
  root.querySelectorAll("[data-th]").forEach(b => b.onclick = () => { S.settings.theme = b.dataset.th; A.save(); A.applyTheme(); A.render(); });
  root.querySelector("#rate").oninput = e => { S.settings.rate = +e.target.value; A.save(); };
  root.querySelector("#test").onclick = () => A.speak("Einmal von Vodafone. Sie wissen ja, worum es geht, ne?");
  root.querySelector("#ps").onchange = e => { if (e.target.value) { S.planStart = e.target.value; A.save(); } };
  const bk = root.querySelector("#bk");
  root.querySelector("#exp").onclick = () => { bk.hidden = false; bk.value = JSON.stringify(S); bk.select(); };
  root.querySelector("#imp").onclick = () => { if (bk.hidden) { bk.hidden = false; bk.value = ""; bk.placeholder = "Sicherung hier einfügen und nochmal auf Sicherung einlesen tippen"; return; } try { const o = JSON.parse(bk.value); Object.assign(S, o); A.save(); alert("Sicherung eingelesen."); A.render(); } catch(e){ alert("Das ist keine gültige Sicherung."); } };
  root.querySelector("#reset").onclick = () => { if (confirm("Wirklich den ganzen Fortschritt löschen?")) { const d = A.defaults(); Object.keys(S).forEach(k => delete S[k]); Object.assign(S, d); S.planStart = A.today(); A.save(); A.render(); } };
}};

A.applyTheme = () => { const t = S.settings.theme || "auto"; if (t === "auto") document.documentElement.removeAttribute("data-theme"); else document.documentElement.setAttribute("data-theme", t); };
})();
