/* PREISE: Spickzettel und Preis Quiz */
(function(){
"use strict";
const A = window.APP, S = A.S, esc = A.esc, P = window.PREISE;
const eur = n => n.toFixed(2).replace(".", ",") + " €";
const r2 = n => Math.round(n * 100) / 100;

/* Angebot Tipp */
A.preisTippHtml = () => A.tippBox("<b>Preise richtig nennen</b><p>Die Skriptzeile „300er Leitung für nur noch 49,99€“ nennt den Preis des 300er Tarifs <b>ab dem 10. Monat</b>. In den Monaten 1 bis 9 kostet der 300er 19,99 €.</p><p>Ein 1000er kostet ab dem 10. Monat <b>64,99 €</b>. Nur <b>CableMax 1000</b> kostet dauerhaft 49,99 €. Nenne Preise immer korrekt, damit es keine Stornos gibt.</p><p class='note'>"+esc(P.quelle)+"</p>");

A.routes.preise = { title:"Preise", tab:"preise", render(root){
  const t = P.tarife, a = P.alle;
  let h = "<div class='chips'><button class='chip on' data-pt='liste'>Spickzettel</button><button class='chip' data-pt='quiz'>Preis Quiz</button></div>";
  h += "<div class='card'><div class='note'>"+esc(P.quelle)+"</div></div>";
  h += "<h3>Monatliche Preise</h3><div class='tbl-wrap'><table class='tbl'><thead><tr><th>Tarif</th><th>Down/<br>Upload</th><th>Monat<br>1 bis 9</th><th>ab<br>Monat 10</th><th>Start-<br>guthaben</th></tr></thead><tbody>";
  t.forEach(x => {
    const same = x.m1 === x.m10;
    h += "<tr"+(x.id==="cm"?" class='hl'":"")+"><td><b>"+esc(x.name)+"</b></td><td>"+esc(x.speed)+"</td>";
    if (same) h += "<td colspan='2' class='c'>"+eur(x.m1)+(x.id==="cm"?" dauerhaft":" durchgehend")+"</td>";
    else h += "<td class='c'>"+eur(x.m1)+"</td><td class='c'>"+eur(x.m10)+"</td>";
    h += "<td class='c'>"+x.start+" €</td></tr>";
  });
  h += "</tbody></table></div>";
  h += "<h3>Für alle Tarife</h3><div class='card'>"
    + "<div class='kv'><span>Telefonie</span><b>"+esc(a.telefonie)+"</b></div>"
    + "<div class='kv'><span>TV</span><b>"+esc(a.tv)+"</b></div>"
    + "<div class='kv'><span>Bereitstellung</span><b>einmalig "+eur(a.bereitstellung)+"</b></div>"
    + "<div class='kv'><span>Versandkosten</span><b>"+eur(a.versand)+"</b></div>"
    + "<div class='kv'><span>Mindestlaufzeit</span><b>"+a.laufzeit+" Monate</b></div>"
    + "<div class='note' style='margin-top:6px'>Die Mindestlaufzeit von 24 Monaten steht ausdrücklich auf der CableMax Seite.</div></div>";
  h += "<h3>CableMax</h3><div class='card'><div class='note'>Aktionszeitraum: "+esc(P.cablemax.aktion)+" · Zielgruppe: "+esc(P.cablemax.zielgruppe)+"</div><ul>"+P.cablemax.punkte.map(p=>"<li>"+esc(p)+"</li>").join("")+"</ul></div>";
  const w = P.wechsel, C = w.spalten;
  h += "<h3>Wechselgarantie Übersicht (ab dem 10. Monat)</h3><div class='tbl-wrap'><table class='tbl'><thead><tr><th>Ausgangstarif</th><th colspan='6' class='c'>Wechselgarantie in folgende Tarife möglich</th></tr><tr><th></th>"+C.map(s=>"<th class='c'>"+esc(s)+"</th>").join("")+"</tr></thead><tbody>";
  w.zeilen.forEach(z => {
    h += "<tr><td>"+esc(z.von)+"</td>";
    C.forEach((s,i) => {
      const sp = (z.spans||[]).find(x => i >= x[0] && i <= x[1]);
      if (sp) { if (i === sp[0]) h += "<td class='c muted' colspan='"+(sp[1]-sp[0]+1)+"'>✕</td>"; }
      else h += "<td class='c'>"+(z.ok.includes(s)?"<span class='ok-w'>✓</span>":((z.x||[]).includes(s)?"<span class='muted'>✕</span>":""))+"</td>";
    });
    h += "</tr>";
  });
  h += "</tbody></table></div><div class='note' style='margin:4px 0 10px'>Übernommen wie auf der Folie. Die Folie erklärt nicht, was ✓ und ✕ bedeuten. Einige ✕ Zellen sind dort zusammengelegt, deshalb steht das ✕ dort in der Mitte.</div>";
  h += "<div class='card'><b>Hinweis von der Folie</b><p style='margin:6px 0 0'>"+esc(w.hinweis)+"</p></div>";
  h += "<h3>Kosten im ersten Jahr</h3><div class='tbl-wrap'><table class='tbl'><thead><tr><th>Tarif</th><th>Nur Tarif<br>(12 Monate)</th><th>Mit Bereitstellung und Versand</th></tr></thead><tbody>";
  t.forEach(x => { const j = r2(9*x.m1 + 3*x.m10); h += "<tr><td><b>"+esc(x.name)+"</b></td><td class='c'>"+eur(j)+"</td><td class='c'>"+eur(r2(j + a.bereitstellung + a.versand))+"</td></tr>"; });
  h += "</tbody></table></div><div class='note' style='margin-top:4px'>Rechnung: 9 Monate zum Preis von Monat 1 bis 9 plus 3 Monate zum Preis ab Monat 10. Das Startguthaben ist nicht abgezogen.</div>" + A.tippBox("<b>Startguthaben:</b> Die Werte 50 €, 80 €, 80 €, 100 €, 100 €, 100 € stammen aus dem ausgelesenen Text der Preisliste. Im Bild von Seite 3 ist diese Zeile von einem leeren Kasten mit schwarzem Rahmen verdeckt. Bitte prüfe das Startguthaben noch einmal in deiner Original Preisliste.");
  h += "<h3>Wichtig fürs Angebot</h3>" + A.preisTippHtml();
  h += "<button class='btn primary' id='goQuiz' style='width:100%;margin-top:12px'>Preis Quiz starten</button>";
  root.innerHTML = h;
  root.querySelector("[data-pt=quiz]").onclick = () => A.nav("preisquiz");
  root.querySelector("#goQuiz").onclick = () => A.nav("preisquiz");
  A.autoDone("preise", {});
}};

/* Quiz */
function buildQuestions(){
  const t = P.tarife, a = P.alle, qs = [];
  const prices = ["19,99 €","29,99 €","44,99 €","49,99 €","54,99 €","64,99 €"];
  const opts = (correct, pool, n) => { const o = [correct].concat(A.shuffle(pool.filter(p => p !== correct)).slice(0, (n||4)-1)); return A.shuffle(o); };
  t.forEach(x => {
    if (x.m1 === x.m10) {
      const c = eur(x.m1);
      qs.push({ f: "Was kostet der Tarif "+x.name+" pro Monat?", o: opts(c, prices), r: c, e: x.name+" kostet "+c+" "+(x.id==="cm"?"dauerhaft":"durchgehend, von Monat 1 bis 24")+"." });
    } else {
      let c = eur(x.m1);
      qs.push({ f: "Was kostet der Tarif "+x.name+" in Monat 1 bis 9?", o: opts(c, prices), r: c, e: x.name+": Monat 1 bis 9 kostet "+c+", ab Monat 10 "+eur(x.m10)+"." });
      c = eur(x.m10);
      qs.push({ f: "Was kostet der Tarif "+x.name+" ab Monat 10?", o: opts(c, prices), r: c, e: x.name+": ab Monat 10 kostet "+c+". In Monat 1 bis 9 waren es "+eur(x.m1)+"." });
    }
    const s = x.start + " €";
    qs.push({ f: "Wie hoch ist das Startguthaben beim Tarif "+x.name+"?", o: opts(s, ["50 €","80 €","100 €","0 €"]), r: s, e: "Startguthaben "+x.name+": "+s+"." + (x.id==="cm" ? " Bei CableMax muss es aktiv hinzugefügt werden." : "") });
  });
  qs.push({ f: "Welcher Tarif kostet dauerhaft 49,99 €?", o: A.shuffle(["CableMax","1000","300","600"]), r: "CableMax", e: "Nur CableMax (1000/75) kostet dauerhaft 49,99 €. Der normale 1000er kostet ab Monat 10 64,99 €, der 300er ab Monat 10 49,99 €." });
  qs.push({ f: "Was kostet die Bereitstellung einmalig?", o: opts("49,99 €", ["9,99 €","19,99 €","49,99 €","59,98 €"]), r: "49,99 €", e: "Bereitstellung einmalig 49,99 €. Bei CableMax heißt sie Anschlusspreis einmalig 49,99 €." });
  qs.push({ f: "Wie hoch sind die Versandkosten?", o: opts("9,99 €", ["9,99 €","4,99 €","19,99 €","49,99 €"]), r: "9,99 €", e: "Versandkosten 9,99 €. Bei CableMax heißt es Lieferpauschale einmalig 9,99 €." });
  qs.push({ f: "Wie lange ist die Mindestlaufzeit bei CableMax?", o: A.shuffle(["24 Monate","12 Monate","9 Monate","36 Monate"]), r: "24 Monate", e: "CableMax: Mindestlaufzeit 24 Monate." });
  qs.push({ f: "Ab welchem Monat gilt die Wechselgarantie?", o: A.shuffle(["Ab dem 10. Monat","Ab dem 1. Monat","Ab dem 7. Monat","Ab dem 25. Monat"]), r: "Ab dem 10. Monat", e: "Die Wechselgarantie gilt ab dem 10. Monat: Upsell in einen Tarif zum mind. 1 € höheren Preis möglich." });
  qs.push({ f: "Bis wann läuft die CableMax Aktion?", o: A.shuffle(["Bis 29.03.2027","Bis 31.12.2026","Bis 27.08.2026","Bis 29.09.2026"]), r: "Bis 29.03.2027", e: "Aktionszeitraum CableMax: 27.08.2026 bis 29.03.2027, Zielgruppe Neukunden." });
  qs.push({ f: "Was kostet die Vodafone Station bei CableMax nach 24 Monaten?", o: A.shuffle(["4,99 € / Monat","0 €","9,99 € / Monat","49,99 €"]), r: "4,99 € / Monat", e: "Vodafone Station: 24 x 0 €, danach 4,99 € / Monat." });
  t.forEach(x => {
    const j = r2(9*x.m1 + 3*x.m10);
    const pool = Array.from(new Set(t.map(y => eur(r2(9*y.m1 + 3*y.m10)))));
    qs.push({ f: "Was kostet der Tarif "+x.name+" im ersten Jahr, nur der Tarif ohne Bereitstellung und Versand?", o: opts(eur(j), pool.concat(["479,88 €","299,88 €"])), r: eur(j), e: "9 × "+eur(x.m1)+" + 3 × "+eur(x.m10)+" = "+eur(j)+". Mit Bereitstellung und Versand wären es "+eur(r2(j + a.bereitstellung + a.versand))+"." });
  });
  qs.push({ f: "Im Skript steht „300er Leitung für nur noch 49,99€“. Für welchen Zeitraum gilt dieser Preis?", o: A.shuffle(["Ab dem 10. Monat","Monat 1 bis 9","Dauerhaft","Nur im ersten Monat"]), r: "Ab dem 10. Monat", e: "Der 300er kostet in Monat 1 bis 9 19,99 € und ab Monat 10 49,99 €. Ein 1000er kostet ab Monat 10 64,99 €. Nur CableMax 1000 ist dauerhaft 49,99 €." });
  return qs;
}
A.routes.preisquiz = { title:"Preis Quiz", tab:"preise", render(root){
  let qs = A.shuffle(buildQuestions()).slice(0, 10), idx = 0, ok = 0, answered = null;
  const draw = () => {
    if (idx >= qs.length) {
      S.preisquiz = S.preisquiz || []; S.preisquiz.push({ d: A.today(), ok, n: qs.length }); A.save(); A.practiced(); A.autoDone("preisquiz", {});
      root.innerHTML = "<div class='card big-card'><div class='score'>"+ok+" / "+qs.length+"</div><p style='text-align:center'>"+(ok >= 9 ? "Stark! Die Preise sitzen." : "Schau dir den Preis Spickzettel nochmal an.")+"</p><div class='row'><button class='btn primary' id='again'>Noch eine Runde</button><button class='btn' id='lst'>Zum Spickzettel</button></div></div>";
      root.querySelector("#again").onclick = () => { qs = A.shuffle(buildQuestions()).slice(0, 10); idx = 0; ok = 0; answered = null; draw(); };
      root.querySelector("#lst").onclick = () => A.nav("preise");
      return;
    }
    const q = qs[idx];
    let h = "<div class='chips'><button class='chip' data-pt='liste'>Spickzettel</button><button class='chip on'>Preis Quiz</button></div>";
    h += "<div class='note'>Frage "+(idx+1)+" von "+qs.length+"</div><div class='card'><b style='font-size:19px'>"+esc(q.f)+"</b></div>";
    q.o.forEach((o,i) => {
      let style = "width:100%;margin-bottom:8px;justify-content:flex-start;text-align:left";
      if (answered !== null) { if (o === q.r) style += ";border-color:var(--green);background:color-mix(in srgb,var(--green) 18%,var(--card))"; else if (i === answered) style += ";border-color:var(--red);background:color-mix(in srgb,var(--red) 14%,var(--card))"; }
      h += "<button class='btn' style='"+style+"' data-a='"+i+"'>"+esc(o)+"</button>";
    });
    if (answered !== null) h += A.tippBox("<b>"+(q.o[answered] === q.r ? "Richtig. " : "Nicht ganz. ")+"</b>"+esc(q.e)) + "<button class='btn primary' id='nx' style='width:100%;margin-top:10px'>"+(idx === qs.length-1 ? "Auswertung" : "Nächste Frage")+"</button>";
    root.innerHTML = h;
    root.querySelector("[data-pt=liste]").onclick = () => A.nav("preise");
    root.querySelectorAll("[data-a]").forEach(b => b.onclick = () => { if (answered !== null) return; answered = +b.dataset.a; if (q.o[answered] === q.r) ok++; draw(); });
    const nx = root.querySelector("#nx"); if (nx) nx.onclick = () => { idx++; answered = null; draw(); };
  };
  draw();
}};
})();
