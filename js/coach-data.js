/* TIPPS pro Skriptzeile (selbst geschrieben, KEIN offizieller Skripttext).
   key = id der Zeile aus script-data.js.
   betonung: Wörter, die betont werden (werden fett gezeigt).
   pausen: Text mit | an den Pausenstellen.
   live: was der Trainer in den Videos macht. */
window.COACH = {
  lines: {
    e1: {
      betonung: ["Halloooo", "Vodafone", "um was es geht"], pausen: "Halloooo, | einmal von Vodafone. | Sie wissen ja um was es geht, ne?!",
      tempo: "Locker und direkt. Das lange Halloooo freundlich ziehen.", ton: "Freundlich, offen, hell in der Stimme. Selbstverständlich, so als wäre es ganz normal.",
      mimik: "Lächeln, bevor die Tür ganz auf ist. Leicht fragender Blick bei ne?!",
      gestik: "Tablet oder Mappe in der linken Hand, Ausweis sichtbar. Aufrecht stehen, Hände sichtbar.",
      koerper: "Etwa eine Armlänge Abstand zur Tür. Gewicht auf beiden Beinen. Fester Blickkontakt.",
      live: "Im Video macht der Trainer nach dem Hallo eine kurze Pause und wartet, bis die Tür auf ist. Er spricht direkt und selbstverständlich."
    },
    e2: {
      betonung: ["allen anderen Nachbarn", "Kabel- Glasfasernetz"],
      pausen: "Es ging bei Ihnen nochmal darum, wie bei allen anderen Nachbarn in der Postleitzahl, | dass wir aktuell mit anbieten umzustellen aufs Kabel- Glasfasernetz. | (Pause)",
      tempo: "Flüssig, nicht gehetzt. Der lange Satz braucht eine kurze Luftpause in der Mitte.",
      ton: "Sicher und sachlich. Du erzählst etwas, das alle betrifft.",
      mimik: "Offen, freundlich.",
      gestik: "Breite Geste nach vorne und oben bei allen anderen Nachbarn, als würdest du die ganze Nachbarschaft zeigen. Nach dem Satz die Pause halten.",
      koerper: "Leicht offene Körperhaltung, ein Fuß leicht versetzt.",
      live: "Breite Geste nach vorne und oben für alle anderen Nachbarn."
    },
    e3: {
      betonung: ["gleich", "ABER", "Oktober", "20% günstiger"],
      pausen: "Da bleibt alles gleich, | ABER ab dem nächsten, spätestens was haben wir denn danach?! | Oktober, | können wir Sie dadurch 20% günstiger abrechnen.",
      tempo: "Ruhig bei Da bleibt alles gleich, dann bei 20% günstiger etwas langsamer, damit es ankommt.",
      ton: "Beruhigend bei gleich, dann positiv und mit einem Hauch Vorfreude.",
      mimik: "Entspannt, Lächeln bei günstiger.",
      gestik: "Flache Hand ruhig nach unten bei Da bleibt alles gleich. Kurz so tun, als würdest du den Monat überlegen, das klingt spontan.",
      koerper: "Stabil stehen, Blickkontakt.",
      live: "Flache ruhige Hand nach unten bei Da bleibt alles gleich. Starke Betonung auf Kabel-Glasfasernetz und 20 Prozent günstiger. Der Trainer tut so, als würde er den Monat kurz überlegen."
    },
    a1: {
      betonung: ["Einmal im Monat", "Internetabrechnung", "per Email"],
      pausen: "Einmal im Monat bekommen Sie ja die Internetabrechnung zugeschickt, per Email?! | (Ja nicken)",
      tempo: "Ruhig.", ton: "Freundlich, fragend am Satzende.",
      mimik: "Nicken bei der Frage, damit der Kunde mitnickt.",
      gestik: "Zum Kunden zeigen, dabei nicken.",
      koerper: "Blickkontakt.",
      live: "Nach der Frage macht der Trainer eine Pause. Der Kunde sagt Ja, und er nickt mit, damit Zustimmung entsteht."
    },
    a2: {
      betonung: ["raussuchen", "in Ruhe", "warte kurz hier"],
      pausen: "Die müssten Sie einmal kurz raussuchen, | dann zeige ich Ihnen, was das für Sie bedeutet. | Schauen Sie in Ruhe nach, | ich warte kurz hier.",
      tempo: "Selbstverständlich, ruhig.",
      ton: "Freundlich und bestimmt, aber nicht befehlend. Geduldig.",
      mimik: "Freundlich.",
      gestik: "Einen kleinen Schritt zurück, kurz wegschauen, zum Beispiel aufs Tablet. Der Kunde holt die Rechnung.",
      koerper: "Ruhig stehen bleiben und warten. Nicht ungeduldig werden.",
      live: "Am Ende geht der Trainer einen kleinen Schritt zurück und schaut aufs Tablet."
    },
    g1: {
      betonung: ["Super", "Scheibe"], pausen: "Super, da haben Sie ja gleich was gefunden, | da können sich Ihre Nachbarn auf jeden Fall eine Scheibe von abschneiden!",
      tempo: "Lebendig.", ton: "Begeistert, wertschätzend, leicht humorvoll. Der Kunde soll sich gut fühlen.",
      mimik: "Breites, echtes Lächeln (😊).",
      gestik: "Kleine, freudige Geste mit der Hand.",
      koerper: "Offen, leicht zum Kunden geneigt.",
      live: "Sicher und freundlich, mit warmem Lächeln."
    },
    g2: {
      betonung: ["gemeinsam"], pausen: "Dann schauen wir einmal gemeinsam drüber…",
      tempo: "Ruhig.", ton: "Partnerschaftlich, wir schauen zusammen.",
      mimik: "Aufmerksam, freundlich (👀).",
      gestik: "Blick in die Unterlagen.",
      koerper: "Leicht zur Seite drehen, damit ihr beide auf die Abrechnung schaut.",
      live: "Bei Schauen wir mal gemeinsam drüber schaut der Trainer in die Mappe."
    },
    g3: {
      betonung: ["aktuell", "100er", "55,90€", "300er", "nur noch 49,99€"],
      pausen: "Sie haben ja jetzt aktuell {Leitung des Kunden von Anbieter für XY Preis} die 100er Leitung von Telekom für 55,90€, ja?! | und das erhöhen wir jetzt auf eine 300er Leitung für nur noch 49,99€.",
      tempo: "Langsamer bei den Zahlen.", ton: "Sachlich, klar, sicher.",
      mimik: "Aufmerksam, Lächeln bei nur noch 49,99€.",
      gestik: "Mit dem Finger auf die Stelle in der Abrechnung zeigen.",
      koerper: "Nah genug, dass der Kunde mitlesen kann.",
      live: "Die Zahlen 100er, 1000er und 49,99 werden im Video deutlich betont."
    },
    g4: {
      betonung: ["Unterschied", "welchen"],
      pausen: "Einen Unterschied zu vorher gibt es, | wissen Sie welchen?! | Kurze Pause für die Reaktion.",
      tempo: "Ruhig, dann Pause.", ton: "Neugierig machend.",
      mimik: "Fragender Blick (📶 steht im Bild für das Netz).",
      gestik: "Kunde an Schulter fassen (Regieanweisung aus dem Bild). Nur, wenn es die Situation erlaubt und der Kunde es zulässt.",
      koerper: "Blickkontakt, warten bis der Kunde reagiert.",
      live: "Bewusste Pause nach Wissen Sie, welchen? Der Kunde schüttelt den Kopf."
    },
    g5: {
      betonung: ["nur noch Kabelglasfaser", "völlig egal", "grün", "schwarz-weiß"],
      pausen: "Na, Sie haben nur noch Kabelglasfaser im Haus. | Das kann Ihnen aber völlig egal sein, | Ihr Licht wird nicht grün | und der Fernseher wird nicht schwarz-weiß.",
      tempo: "Locker, mit Humor.", ton: "Witzig, augenzwinkernd.",
      mimik: "Schmunzeln, spielerisch (💡 📺).",
      gestik: "Spielerisch abwinkende Hand beim Witz.",
      koerper: "Entspannt.",
      live: "Spielerisch abwinkende Hand beim Witz Licht wird nicht grün."
    },
    g6: {
      betonung: ["ökologischer Fußabdruck", "gesenkt"],
      pausen: "Nur Ihr ökologischer Fußabdruck wird gesenkt",
      tempo: "Ruhig.", ton: "Freundlich, positiv.",
      mimik: "Lächeln (🌳 🦶).",
      gestik: "Bein anheben und senken, dabei aufs Bein gucken mit dem Kunden (Regieanweisung aus dem Bild).",
      koerper: "Ruhig.",
      live: ""
    },
    s1: {
      betonung: ["einmal aufnehmen", "hier", "Stück Tisch frei"],
      pausen: "Ich muss das ganze nur einmal aufnehmen, | wollen wir das kurz hier machen | oder haben Sie ein Stück Tisch frei?!",
      tempo: "Selbstverständlich.", ton: "Locker, einladend. Beide Antworten führen weiter.",
      mimik: "Lächeln.",
      gestik: "Dabei auf den Boden zeigen und danach mit ausgestreckter Hand an ihm vorbei ins Haus oder die Wohnung (Regieanweisung aus dem Bild, 👉).",
      koerper: "Leicht nach vorne lehnen. Erst eintreten, wenn der Kunde dich hereinbittet.",
      live: "Am Ende Handbewegung hin und her für die Wahl hier oder drinnen, dabei leicht nach vorne lehnen."
    }
  },

  allgemein: [
    { titel: "Stimme", punkte: [
      "Sprich aus dem Bauch, nicht aus dem Hals. Eine tiefe, ruhige Stimme wirkt sicherer.",
      "Satzenden nach unten führen. Wer am Satzende hochgeht, klingt unsicher.",
      "Pausen sind dein Freund. Nach einer Frage kurz warten, nicht selbst weiterreden.",
      "Tempo: deutlich, eher zügig im Einstieg, langsamer bei Zahlen und Preisen.",
      "Laut genug, aber nicht laut. Im Treppenhaus etwas deutlicher sprechen."
    ]},
    { titel: "Aussprache", punkte: [
      "Zahlen klar aussprechen: fünfundfünfzig neunzig, neunundvierzig neunundneunzig.",
      "Fachwörter sauber: Ka bel Glas fa ser netz, ö ko lo gi scher Fuß ab druck.",
      "Keine Füllwörter wie ähm oder halt. Ausnahme: das gespielte Überlegen beim Monat im Video, das ist bewusst.",
      "Endsilben nicht verschlucken: günstiger, abrechnen, raussuchen.",
      "Vor der Runde Zungenbrecher machen, dann sind die Lippen locker."
    ]},
    { titel: "Gestik", punkte: [
      "Hände sichtbar und ruhig. Eine Hand hält Tablet oder Mappe, die andere macht die Gesten.",
      "Große Geste für die Nachbarn, ruhige flache Hand für Da bleibt alles gleich.",
      "Nicht mit dem Finger auf den Kunden zeigen, nur sanft hindeuten.",
      "Keine Arme verschränken, keine Hände in den Taschen."
    ]},
    { titel: "Auftreten", punkte: [
      "Saubere, wettergerechte Kleidung, Ausweis gut sichtbar.",
      "Eine Armlänge Abstand. Nicht in die Türöffnung stellen.",
      "Aufrecht stehen, Gewicht gleichmäßig, Schultern locker.",
      "Lächeln schon bevor die Tür ganz offen ist.",
      "Blickkontakt halten, aber nicht anstarren."
    ]},
    { titel: "Vertrauen an der Tür", punkte: [
      "Sag sofort, wer du bist und von wem du kommst.",
      "Zeig deinen Ausweis unaufgefordert, wenn der Kunde zögert.",
      "Bleib ruhig, wenn jemand ablehnt. Freundlich gehen ist auch ein guter Eindruck.",
      "Höre zu, wiederhole kurz, was der Kunde gesagt hat.",
      "Keine Übertreibungen. Versprich nur, was im Angebot steht.",
      "Dräng nicht in die Wohnung. Warte auf eine Einladung."
    ]}
  ],

  checkliste: [
    { id: "c1", t: "Kleidung sauber, ordentlich, zum Wetter passend" },
    { id: "c2", t: "Ausweis sichtbar getragen" },
    { id: "c3", t: "Tablet oder Mappe in der Hand, Unterlagen sortiert" },
    { id: "c4", t: "Handy stumm, keine Kaugummis, keine Kopfhörer" },
    { id: "c5", t: "Abstand etwa eine Armlänge zur Tür" },
    { id: "c6", t: "Aufrechter Stand, Gewicht auf beiden Beinen" },
    { id: "c7", t: "Schultern locker, Hände sichtbar" },
    { id: "c8", t: "Lächeln bereit, bevor die Tür aufgeht" },
    { id: "c9", t: "Blickkontakt, freundlich und ruhig" },
    { id: "c10", t: "Einmal tief durchatmen, ersten Satz im Kopf durchgehen" }
  ],

  vertrauen: [
    { f: "Die Tür geht auf. Was stärkt das Vertrauen am meisten?",
      a: ["Sofort losreden, damit keine Pause entsteht", "Kurz lächeln, Namen und Vodafone nennen, Ausweis sichtbar", "Einen Schritt in die Tür machen"],
      r: 1, e: "Wer klar sagt, wer er ist, und den Ausweis zeigt, nimmt dem Kunden die Unsicherheit. Sofort losreden oder in die Tür treten wirkt aufdringlich." },
    { f: "Der Kunde fragt: Wer sind Sie überhaupt?",
      a: ["Genervt reagieren", "Ruhig Namen und Vodafone nennen und den Ausweis zeigen", "Sagen, dass das nicht wichtig ist"],
      r: 1, e: "Die Frage ist berechtigt. Ruhig antworten und den Ausweis zeigen schafft Vertrauen." },
    { f: "Wie wirkt eine Stimme mit hochgezogenem Satzende?",
      a: ["Sicher", "Unsicher, als würde man um Erlaubnis fragen", "Neutral"],
      r: 1, e: "Satzenden nach unten klingen sicher. Nach oben klingt es fragend." },
    { f: "Was tötet Vertrauen schnell?",
      a: ["Zuhören und kurz wiederholen", "Den Kunden unterbrechen", "Eine kurze Pause nach einer Frage"],
      r: 1, e: "Unterbrechen zeigt, dass du nicht zuhörst. Zuhören und Pausen stärken Vertrauen." },
    { f: "Welcher Abstand zur Tür ist gut?",
      a: ["Direkt vor der Türschwelle", "Etwa eine Armlänge", "Drei Meter weg"],
      r: 1, e: "Etwa eine Armlänge gibt dem Kunden Raum und wirkt respektvoll." },
    { f: "Der Kunde sagt, er habe schlechte Erfahrungen mit Anbietern gemacht.",
      a: ["Sofort vom Preis reden", "Verständnis zeigen und fragen, was genau passiert ist", "Sagen, dass das bei dir nicht passiert"],
      r: 1, e: "Verständnis und eine Rückfrage zeigen, dass du ihn ernst nimmst." },
    { f: "Was ist besser beim Versprechen?",
      a: ["Nur sagen, was im Angebot steht", "Großzügig mehr versprechen", "Gar nichts zum Preis sagen"],
      r: 0, e: "Nur Zusagen machen, die im Angebot stehen. Sonst gibt es später Ärger und Stornos." },
    { f: "Der Kunde lehnt freundlich ab.",
      a: ["Weiter diskutieren", "Freundlich bedanken und gehen", "Beleidigt sein"],
      r: 1, e: "Freundlich gehen hinterlässt einen guten Eindruck, auch bei den Nachbarn." },
    { f: "Arme verschränkt beim Sprechen wirkt",
      a: ["Offen", "Abwehrend oder distanziert", "Besonders professionell"],
      r: 1, e: "Offene Hände wirken einladend. Verschränkte Arme wirken verschlossen." },
    { f: "Wie reagierst du, wenn der Kunde nach einem Widerruf fragt?",
      a: ["Ausweichen", "Ehrlich erklären, dass es ein Widerrufsrecht gibt, und zeigen wo es steht", "Sagen, das gibt es nicht"],
      r: 1, e: "Ehrlichkeit zu Rechten des Kunden schafft Vertrauen. Was genau gilt, klärst du mit deinem Team." },
    { f: "Blickkontakt: was ist gut?",
      a: ["Anstarren", "Freundlich halten, zwischendurch kurz lösen", "Nur aufs Tablet schauen"],
      r: 1, e: "Freundlicher Blickkontakt zeigt Interesse. Anstarren wirkt bedrohlich." },
    { f: "Der Kunde wirkt gestresst.",
      a: ["Schneller reden", "Kurz sein, freundlich bleiben und einen Termin anbieten", "Einfach weiterreden, bis er zuhört"],
      r: 1, e: "Wer Stress respektiert, wirkt rücksichtsvoll und bekommt eher eine zweite Chance." }
  ],

  zungenbrecher: [
    "Fischers Fritz fischt frische Fische, frische Fische fischt Fischers Fritz.",
    "Zwischen zwei Zwetschgenzweigen zwitschern zwei Schwalben.",
    "Brautkleid bleibt Brautkleid und Blaukraut bleibt Blaukraut.",
    "Kabel-Glasfasernetz, Kabel-Glasfasernetz, Kabel-Glasfasernetz.",
    "Der ökologische Fußabdruck, der wird einmal gesenkt.",
    "Zwanzig Prozent günstiger abrechnen, zwanzig Prozent günstiger abrechnen.",
    "Sie haben ja aktuell bei der Telekom die 100er Leitung für 55,90."
  ]
};

/* Tipps zu Aussprache und Auftreten für die Einwandbehandlung (selbst geschrieben, keine offizielle Unterlage). */
window.COACH.einwandAllgemein = {
  betonung: [],
  tempo: "Ruhig und gleichmäßig. Lange Antworten in kurze Sinneinheiten teilen.",
  ton: "Sicher, locker, mit einem Lächeln in der Stimme. Nicht beleidigt, nicht rechtfertigend.",
  mimik: "Freundlich bleiben, auch wenn der Kunde laut wird.",
  gestik: "Ruhige, offene Hände. Bei Ausweis oder Foto den Ausweis sichtbar halten.",
  koerper: "Stehen bleiben, nicht zurückweichen. Etwa eine Armlänge Abstand.",
  live: ""
};
