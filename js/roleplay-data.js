/* ROLLENSPIEL DATEN: Kundentypen, Kundensätze, Einwände und Tipps.
   keywords: Regex Teile (klein geschrieben, ohne Umlaute ä=ae nicht nötig, Umlaute bleiben).
   phase: auf welche Skriptphase sich der Einwand bezieht. */
window.RP = {
  personas: [
    { id: "freundlich", name: "Freundliche Kundin", emoji: "🙂", oeffner: ["Hallo? Ja, bitte?", "Guten Tag, was kann ich für Sie tun?"],
      stil: "offen", einwaende: ["keine_zeit", "partner", "post"], abschluss: "positiv" },
    { id: "gestresst", name: "Gestresster Kunde", emoji: "😤", oeffner: ["Ja? Ich bin gerade mitten beim Kochen.", "Was ist denn? Ich hab's eilig."],
      stil: "knapp", einwaende: ["keine_zeit", "kein_interesse", "post"], abschluss: "zoegernd" },
    { id: "skeptisch", name: "Skeptische Kundin", emoji: "🤨", oeffner: ["Ja, bitte? Wer ist da?", "Hallo. Schon wieder jemand an der Tür?"],
      stil: "misstrauisch", einwaende: ["wer_sind_sie", "ausweis", "haustuer", "kostenlos"], abschluss: "zoegernd" },
    { id: "rentner", name: "Älterer Herr", emoji: "👴", oeffner: ["Ja? Moment, ich hab den Schlüssel...", "Guten Tag, junger Mann. Was gibt's?"],
      stil: "langsam", einwaende: ["verstehe_nicht", "sohn", "vertrag_laeuft", "glasfaser_nicht"], abschluss: "zoegernd" },
    { id: "familie", name: "Junge Familie", emoji: "👨‍👩‍👧", oeffner: ["Hallo! Entschuldigen Sie das Chaos, die Kinder...", "Ja? Oh, Vodafone?"],
      stil: "offen", einwaende: ["partner", "keine_zeit", "umzug"], abschluss: "positiv" },
    { id: "telekomfan", name: "Telekom Fan", emoji: "🩷", oeffner: ["Ja? Ich bin bei der Telekom und bleibe es auch.", "Hallo. Worum geht's?"],
      stil: "ablehnend", einwaende: ["telekom_zufrieden", "bin_zufrieden", "router"], abschluss: "zoegernd" },
    { id: "mieter", name: "Mieterin ohne Entscheidungsrecht", emoji: "🔑", oeffner: ["Hallo? Ich wohne hier nur zur Miete.", "Ja, bitte?"],
      stil: "unsicher", einwaende: ["mieter", "vermieter", "partner"], abschluss: "zoegernd" },
    { id: "vodafone", name: "Schon Vodafone Kunde", emoji: "🔴", oeffner: ["Hallo. Ich bin doch schon bei Vodafone.", "Ja?"],
      stil: "offen", einwaende: ["schon_vodafone", "vertrag_laeuft", "router"], abschluss: "positiv" }
  ],

  einwaende: {
    keine_zeit: { t: "Ich hab gerade keine Zeit.", phase: "einstieg",
      tipp: "Zeit respektieren, sehr kurz halten und den Vorteil in einem Satz nennen. Biete an, dass es nur eine Minute dauert.",
      beispiel: "Kein Problem, es dauert wirklich nur eine Minute. Es geht nur um die Umstellung aufs Kabel-Glasfasernetz, und ab Oktober können wir Sie dadurch 20 Prozent günstiger abrechnen." },
    kein_interesse: { t: "Kein Interesse.", phase: "einstieg",
      tipp: "Nicht diskutieren. Ruhig bleiben, den Grund kurz nennen und mit einer leichten Frage weiterführen.",
      beispiel: "Verstehe ich. Es geht auch gar nicht um etwas Neues, sondern nur um die Umstellung aufs Kabel-Glasfasernetz. Da bleibt alles gleich, nur günstiger. Darf ich Ihnen das in einem Satz zeigen?" },
    bin_zufrieden: { t: "Ich bin zufrieden mit meinem Anschluss.", phase: "angebot",
      tipp: "Zustimmung geben, dann den Vorteil zeigen: mehr Leistung für weniger Geld, alles bleibt gleich.",
      beispiel: "Das freut mich. Genau deshalb ist das Angebot so gut: Sie bekommen mehr Leistung und zahlen weniger. Da bleibt alles gleich." },
    telekom_zufrieden: { t: "Ich bin bei der Telekom und sehr zufrieden.", phase: "angebot",
      tipp: "Telekom nicht schlechtreden. Über Zahlen sprechen: mehr Leistung für weniger Geld.",
      beispiel: "Das ist gut zu hören. Schauen wir mal gemeinsam drüber. Sie haben ja aktuell bei der Telekom die 100er Leitung für 55,90. Wir erhöhen auf eine 300er Leitung, und dafür zahlen Sie nur noch 49,99." },
    schon_vodafone: { t: "Ich bin doch schon bei Vodafone.", phase: "einstieg",
      tipp: "Freuen und bestätigen: genau darum geht es, die Umstellung aufs Kabel-Glasfasernetz für bestehende Kunden.",
      beispiel: "Perfekt, genau darum geht es. Es geht um die Umstellung aufs Kabel-Glasfasernetz. Da bleibt alles gleich, und ab Oktober können wir Sie dadurch 20 Prozent günstiger abrechnen." },
    vertrag_laeuft: { t: "Mein Vertrag läuft doch noch.", phase: "angebot",
      tipp: "Nicht streiten. Auf die Abrechnung verweisen und gemeinsam nachschauen. Verbindliche Aussagen zu Laufzeiten mit dem Team klären.",
      beispiel: "Dann schauen wir mal gemeinsam drüber. Lassen Sie uns die Abrechnung einmal ansehen, dann sehen wir genau, was für Sie drin ist." },
    zu_teuer: { t: "Das ist mir zu teuer.", phase: "angebot",
      tipp: "Mit Zahlen vergleichen: aktuell mehr bezahlen, neu weniger bezahlen und mehr Leistung.",
      beispiel: "Schauen wir mal gemeinsam drüber. Aktuell zahlen Sie 55,90 für die 100er Leitung. Neu bekommen Sie die 300er Leitung für nur noch 49,99." },
    partner: { t: "Da muss ich erst mit meinem Partner reden.", phase: "abschluss",
      tipp: "Verständnis zeigen, alles zusammenfassen und einen Termin vorschlagen, an dem beide da sind.",
      beispiel: "Natürlich, das verstehe ich. Ich fasse Ihnen alles kurz zusammen, dann können Sie es gemeinsam besprechen. Wann sind Sie beide da, heute Abend oder morgen?" },
    post: { t: "Schicken Sie mir doch was per Post.", phase: "einstieg",
      tipp: "Freundlich bleiben, den Vorteil jetzt kurz zeigen. Post bringt meist nichts, deshalb direkt nach der Abrechnung fragen.",
      beispiel: "Mache ich gern. Damit ich Ihnen das Richtige mitgeben kann, schauen wir kurz auf Ihre aktuelle Abrechnung. Könnten Sie die einmal kurz raussuchen?" },
    haustuer: { t: "Ist das so ein Haustürgeschäft? Da hab ich schon schlechte Erfahrungen gemacht.", phase: "einstieg",
      tipp: "Ruhig bleiben, Ausweis zeigen, ehrlich sein, dass es ein Widerrufsrecht gibt. Nichts versprechen, was nicht stimmt.",
      beispiel: "Das verstehe ich gut. Hier ist mein Ausweis, ich bin von Vodafone. Sie haben selbstverständlich Ihre Rechte, die stehen auch in den Unterlagen. Ich zeige Ihnen nur, was sich bei der Umstellung für Sie ändert." },
    wer_sind_sie: { t: "Wer sind Sie überhaupt?", phase: "einstieg",
      tipp: "Sofort klar antworten: Name und Vodafone. Ausweis zeigen.",
      beispiel: "Entschuldigen Sie, ich habe mich noch gar nicht vorgestellt. Mein Name ist ... von Vodafone. Hier ist mein Ausweis." },
    ausweis: { t: "Können Sie mir mal Ihren Ausweis zeigen?", phase: "einstieg",
      tipp: "Sofort und freundlich zeigen, ohne Zögern. Nicht beleidigt sein.",
      beispiel: "Selbstverständlich, gerne. Hier bitte." },
    abrechnung_nicht: { t: "Die Abrechnung finde ich gerade nicht.", phase: "abrechnung",
      tipp: "Gelassen bleiben. Vorschlagen, im E-Mail Postfach oder in der App nachzusehen, oder kurz warten.",
      beispiel: "Kein Problem, ich warte kurz hier. Vielleicht ist sie auch im E-Mail Postfach. Schauen Sie einfach in Ruhe." },
    glasfaser_nicht: { t: "Glasfaser brauche ich nicht.", phase: "angebot",
      tipp: "Den Witz aus dem Skript nutzen und den Nutzen nennen: schneller, günstiger, alles bleibt gleich.",
      beispiel: "Kann Ihnen aber völlig egal sein. Das Licht wird nicht grün, und es fängt auch nicht komisch an zu riechen. Sie bekommen einfach mehr Leistung für weniger Geld." },
    router: { t: "Ich hatte früher schon Probleme mit dem Router.", phase: "angebot",
      tipp: "Verständnis zeigen, nachfragen, was los war. Keine technischen Zusagen machen, die du nicht kennst.",
      beispiel: "Das ist ärgerlich, das verstehe ich. Was war denn damals los? Dann schauen wir gemeinsam, was in Ihrem Fall passt." },
    umzug: { t: "Ich ziehe bald um.", phase: "angebot",
      tipp: "Nachfragen, wohin und wann. Vielleicht ist Vodafone dort auch verfügbar. Keine Zusagen zu Mitnahme machen.",
      beispiel: "Oh, das ist ja spannend. Wohin geht es denn? Dann schauen wir, was für Sie am besten passt." },
    mieter: { t: "Ich bin nur Mieter, da entscheide ich nicht.", phase: "angebot",
      tipp: "Nachfragen, ob der Anschluss auf den Kunden läuft. Wenn er selbst zahlt, darf er meist selbst entscheiden. Verbindliches mit dem Team klären.",
      beispiel: "Verstehe. Läuft die Internetabrechnung denn auf Ihren Namen? Dann schauen wir einfach gemeinsam drüber." },
    vermieter: { t: "Das muss der Vermieter entscheiden.", phase: "angebot",
      tipp: "Freundlich klären, wer den Vertrag hat. Wenn der Kunde selbst zahlt, ist er oft der richtige Ansprechpartner.",
      beispiel: "Das klären wir gern. Wer bekommt denn die Internetabrechnung? Dann schauen wir gemeinsam, was möglich ist." },
    sohn: { t: "Das macht alles mein Sohn.", phase: "abrechnung",
      tipp: "Verständnis zeigen. Fragen, wann der Sohn da ist, oder ob man ihn kurz anrufen kann.",
      beispiel: "Das ist doch gut, wenn er sich kümmert. Wann ist er denn da? Dann komme ich gern nochmal vorbei, wenn Sie beide da sind." },
    verstehe_nicht: { t: "Das verstehe ich nicht so ganz.", phase: "angebot",
      tipp: "Langsamer sprechen, in einfachen Worten wiederholen, auf die Rechnung zeigen.",
      beispiel: "Gerne erkläre ich es nochmal ganz einfach. Hier steht, was Sie jetzt zahlen. Und hier sehen Sie, was Sie danach zahlen: weniger, und trotzdem schneller." },
    kostenlos: { t: "Kostet mich das was?", phase: "angebot",
      tipp: "Mit den Zahlen antworten: mehr Leistung, weniger Preis.",
      beispiel: "Im Gegenteil. Sie zahlen danach nur noch 49,99 statt 55,90, und bekommen die schnellere Leitung." }
  },

  kundePositiv: {
    einstieg: ["Aha, okay. Und was genau ändert sich?", "Ja, hab ich gehört. Worum geht's genau?", "Hm, na gut, erzählen Sie mal."],
    abrechnung: ["Ja, bekomme ich.", "Ja, per E-Mail.", "Moment, ich schau mal."],
    angebot: ["Okay, das klingt ja gut.", "Hm, mehr für weniger? Zeigen Sie mal.", "Aha."],
    abschluss: ["Ja, können wir machen.", "Gut, dann hier.", "Okay."]
  },
  kundeJa: ["Ja.", "Ja, genau.", "Stimmt."],
  kundeAbrechnungDa: ["Hier ist sie.", "So, hab sie gefunden.", "Hier, bitte."],
  kundeTisch: ["Ja, Tisch ist frei.", "Kommen Sie rein.", "Hier ist Platz."],

  /* Erkennung: welche Skriptbausteine hat er in seinem Satz verwendet */
  bausteine: {
    einstieg: [
      { id: "vodafone", label: "Vodafone genannt", re: "vodafone" },
      { id: "wissen", label: "Sie wissen ja, worum es geht", re: "worum es geht|um was es geht|wissen ja" },
      { id: "nachbarn", label: "Nachbarn erwähnt", re: "nachbar" },
      { id: "kabelglasfaser", label: "Kabel-Glasfasernetz", re: "glasfaser|kabel" },
      { id: "umstellung", label: "Umstellung", re: "umstell" },
      { id: "gleich", label: "Da bleibt alles gleich", re: "bleibt alles gleich|alles gleich|bleibt gleich" },
      { id: "prozent", label: "20 Prozent günstiger", re: "20 ?%|20 prozent|zwanzig prozent|g(ü|ue)nstiger" },
      { id: "oktober", label: "Oktober", re: "oktober|n(ä|ae)chsten monat" }
    ],
    abrechnung: [
      { id: "abrechnung", label: "Internetabrechnung", re: "abrechnung|rechnung" },
      { id: "monat", label: "einmal im Monat", re: "monat" },
      { id: "email", label: "per E-Mail", re: "e ?-? ?mail|mail" },
      { id: "raussuchen", label: "raussuchen", re: "raussuch|raus ?such|such.{0,10}raus|holen|heraussuch" },
      { id: "warte", label: "Ich warte kurz hier", re: "warte|bis gleich" }
    ],
    angebot: [
      { id: "schwarze", label: "gleich was gefunden, Scheibe von abschneiden", re: "schwarze|was gefunden|scheibe" },
      { id: "gemeinsam", label: "gemeinsam drüberschauen", re: "gemeinsam|schauen wir|dr(ü|ue)ber" },
      { id: "alt", label: "aktueller Preis genannt", re: "55[,.]90|54[,.]99|aktuell|telekom" },
      { id: "neu", label: "neues Angebot genannt", re: "49[,.]99|300er|1000er|erh(ö|oe)h" },
      { id: "unterschied", label: "Unterschied Frage", re: "unterschied" },
      { id: "reines", label: "reines Glasfasernetz", re: "reine?s? glasfaser|glasfasernetz" },
      { id: "witz", label: "Licht wird nicht grün, Fernseher nicht schwarz-weiß", re: "gr(ü|ue)n|riech|egal|schwarz" },
      { id: "fussabdruck", label: "ökologischer Fußabdruck", re: "fu(ß|ss)abdruck|(ö|oe)kolog" }
    ],
    abschluss: [
      { id: "aufnehmen", label: "einmal kurz aufnehmen", re: "aufnehm" },
      { id: "wahl", label: "Wahl hier oder Tisch", re: "hier machen|tisch|stuhl|drinnen|rein" },
      { id: "super", label: "Super, dann gehen wir rein", re: "super|gehen wir|rein|wohnung" }
    ]
  },

  /* Tipps, wenn gerade kein Einwand offen ist: nächster Schritt im Skript */
  naechsterSchritt: {
    einstieg: { tipp: "Weiter mit dem Grund deines Besuchs.", beispiel: "Es ging bei Ihnen nochmal darum, wie bei allen anderen Nachbarn in der Postleitzahl, dass wir aktuell mit anbieten umzustellen aufs Kabel- Glasfasernetz. Da bleibt alles gleich, ABER ab dem nächsten, spätestens was haben wir denn danach?! Oktober, können wir Sie dadurch 20% günstiger abrechnen." },
    abrechnung: { tipp: "Jetzt nach der Abrechnung fragen.", beispiel: "Einmal im Monat bekommen Sie ja die Internetabrechnung zugeschickt, per Email?! Die müssten Sie einmal kurz raussuchen, dann zeige ich Ihnen, was das für Sie bedeutet. Schauen Sie in Ruhe nach, ich warte kurz hier." },
    angebot: { tipp: "Den Kunden loben und gemeinsam auf die Rechnung schauen.", beispiel: "Super, da haben Sie ja gleich was gefunden, da können sich Ihre Nachbarn auf jeden Fall eine Scheibe von abschneiden! Dann schauen wir einmal gemeinsam drüber… Sie haben ja jetzt aktuell die 100er Leitung von Telekom für 55,90€, ja?! und das erhöhen wir jetzt auf eine 300er Leitung für nur noch 49,99€." },
    abschluss: { tipp: "Zur Aufnahme überleiten und die Wahl anbieten.", beispiel: "Ich muss das ganze nur einmal aufnehmen, wollen wir das kurz hier machen oder haben Sie ein Stück Tisch frei?!" }
  }
};
