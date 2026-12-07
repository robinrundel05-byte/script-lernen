/* 14 TAGE LERNPLAN. Jeder Tag hat Aufgaben. task.mode = welcher Bereich geöffnet wird.
   params werden an den Bereich übergeben. */
window.PLAN = {
  tage: [
    { tag: 1, titel: "Einstieg verstehen", dauer: "60 bis 75 Min", aufgaben: [
      { id: "d1a", t: "Einstieg lesen und laut mitsprechen, 3 Durchgänge", mode: "lesen", params: { phase: "einstieg" }, min: 15 },
      { id: "d1b", t: "Lernkarten Einstieg, bis jede Zeile einmal gewusst ist", mode: "karten", params: { phase: "einstieg" }, min: 20 },
      { id: "d1c", t: "Betonung und Pausen beim Einstieg anschauen (Tipps)", mode: "lesen", params: { phase: "einstieg", tipps: 1 }, min: 10 },
      { id: "d1d", t: "Zungenbrecher Warmup", mode: "stimme", params: { tab: "zungen" }, min: 5 },
      { id: "d1e", t: "Auftreten Checkliste durchgehen", mode: "checkliste", min: 5 }
    ]},
    { tag: 2, titel: "Einstieg festigen, Abrechnung beginnen", dauer: "60 bis 75 Min", aufgaben: [
      { id: "d2a", t: "Erste Buchstaben: Einstieg", mode: "buchstaben", params: { phase: "einstieg" }, min: 15 },
      { id: "d2b", t: "Lückentext: Einstieg", mode: "luecken", params: { phase: "einstieg" }, min: 10 },
      { id: "d2c", t: "Lernkarten: Abrechnung raussuchen", mode: "karten", params: { phase: "abrechnung" }, min: 15 },
      { id: "d2d", t: "Vorlesen lassen und nachsprechen: Einstieg und Abrechnung", mode: "lesen", params: { phase: "abrechnung" }, min: 10 },
      { id: "d2e", t: "Vertrauens Training, 5 Fragen", mode: "vertrauen", min: 10 },
      { id: "d2p", t: "Preise: Preis Spickzettel anschauen, Tarife und Preise lesen", mode: "preise", min: 5 }

    ]},
    { tag: 3, titel: "Abrechnung raussuchen", dauer: "60 bis 75 Min", aufgaben: [
      { id: "d3a", t: "Erste Buchstaben: Abrechnung", mode: "buchstaben", params: { phase: "abrechnung" }, min: 10 },
      { id: "d3b", t: "Lückentext: Abrechnung", mode: "luecken", params: { phase: "abrechnung" }, min: 10 },
      { id: "d3c", t: "Abfrage per Spracheingabe: Einstieg und Abrechnung", mode: "sprache", params: { phase: "abrechnung" }, min: 15 },
      { id: "d3d", t: "Rollenspiel: Thema Einstieg", mode: "rollen", params: { thema: "einstieg" }, min: 15 },
      { id: "d3e", t: "Pausen Übung", mode: "stimme", params: { tab: "pausen" }, min: 5 },
      { id: "d3f", t: "Einwände 01 bis 03 lesen: Kundenzeile und offizielle Antwort, mit Tipps", mode: "lesen", params: { phase: "ew:1-3", tipps: 1 }, min: 15 },
      { id: "d3g", t: "Lernkarten Einwände 01 bis 03", mode: "karten", params: { phase: "ew:1-3" }, min: 10 }
    ]},
    { tag: 4, titel: "Angebot lernen", dauer: "60 bis 90 Min", aufgaben: [
      { id: "d4a", t: "Angebot lesen und laut mitsprechen", mode: "lesen", params: { phase: "angebot" }, min: 15 },
      { id: "d4b", t: "Lernkarten: Angebot", mode: "karten", params: { phase: "angebot" }, min: 20 },
      { id: "d4c", t: "Betonung Übung: Zahlen betonen", mode: "stimme", params: { tab: "betonung" }, min: 10 },
      { id: "d4d", t: "Wiederholung: Einstieg und Abrechnung mit Lernkarten", mode: "karten", params: { phase: "alle" }, min: 15 },
      { id: "d4e", t: "Einwände 04 bis 06 lesen und mit Lernkarten üben", mode: "karten", params: { phase: "ew:4-6" }, min: 15 }
    ]},
    { tag: 5, titel: "Angebot festigen, Abschluss beginnen", dauer: "60 bis 90 Min", aufgaben: [
      { id: "d5a", t: "Erste Buchstaben: Angebot", mode: "buchstaben", params: { phase: "angebot" }, min: 15 },
      { id: "d5b", t: "Lückentext: Angebot", mode: "luecken", params: { phase: "angebot" }, min: 10 },
      { id: "d5c", t: "Lernkarten: Abschluss", mode: "karten", params: { phase: "abschluss" }, min: 10 },
      { id: "d5d", t: "Rollenspiel: Thema Angebot", mode: "rollen", params: { thema: "angebot" }, min: 15 },
      { id: "d5e", t: "Tempo Übung mit Spracheingabe", mode: "stimme", params: { tab: "tempo" }, min: 10 },
      { id: "d5f", t: "Einwände 07 bis 09: Lückentext und Lernkarten", mode: "luecken", params: { phase: "ew:7-9" }, min: 15 },
      { id: "d5p", t: "Preise: 5 Minuten Preis Quiz, besonders 300er ab Monat 10 und 1000er 64,99 €", mode: "preisquiz", min: 5 }

    ]},
    { tag: 6, titel: "Abschluss und alle Phasen einzeln", dauer: "60 bis 90 Min", aufgaben: [
      { id: "d6a", t: "Erste Buchstaben: Abschluss", mode: "buchstaben", params: { phase: "abschluss" }, min: 10 },
      { id: "d6b", t: "Lückentext: alle Phasen", mode: "luecken", params: { phase: "alle" }, min: 15 },
      { id: "d6c", t: "Abfrage per Spracheingabe: alle Phasen", mode: "sprache", params: { phase: "alle" }, min: 20 },
      { id: "d6d", t: "So klingt es live: beide Video Vorbilder durchlesen", mode: "live", min: 10 },
      { id: "d6e", t: "Rollenspiel: Thema Abschluss", mode: "rollen", params: { thema: "abschluss" }, min: 15 },
      { id: "d6f", t: "Einwände 10 bis 12: Erste Buchstaben und Lernkarten", mode: "buchstaben", params: { phase: "ew:10-12" }, min: 15 }
    ]},
    { tag: 7, titel: "Phasen verbinden", dauer: "60 bis 90 Min", aufgaben: [
      { id: "d7a", t: "Einstieg und Abrechnung am Stück aus dem Kopf", mode: "pruefung", params: { von: "einstieg", bis: "abrechnung" }, min: 15 },
      { id: "d7b", t: "Angebot und Abschluss am Stück aus dem Kopf", mode: "pruefung", params: { von: "angebot", bis: "abschluss" }, min: 15 },
      { id: "d7c", t: "Einwand Blitzrunde, 8 Einwände", mode: "blitz", min: 15 },
      { id: "d7d", t: "Rollenspiel: Abrechnung raussuchen", mode: "rollen", params: { thema: "abrechnung" }, min: 15 },
      { id: "d7e", t: "Einwände 13 bis 16: Lesen, Sprachabfrage und Lernkarten", mode: "sprache", params: { phase: "ew:13-16" }, min: 20 }
    ]},
    { tag: 8, titel: "Ganzer Durchlauf", dauer: "60 bis 90 Min", aufgaben: [
      { id: "d8a", t: "Ganzer Prüfungsmodus von Anfang bis Ende", mode: "pruefung", params: {}, min: 20 },
      { id: "d8b", t: "Schwache Zeilen mit Lernkarten wiederholen", mode: "karten", params: { phase: "schwach" }, min: 15 },
      { id: "d8c", t: "Rollenspiel: Einwände gemischt", mode: "rollen", params: { thema: "einwaende" }, min: 20 },
      { id: "d8d", t: "Vertrauens Training, alle Fragen", mode: "vertrauen", min: 10 },
      { id: "d8e", t: "Alle 16 Einwände gemischt: Lernkarten", mode: "karten", params: { phase: "einwand" }, min: 15 },
      { id: "d8f", t: "Prüfung Einwände gemischt, 8 Einwände", mode: "pruefung", params: { gemischt: 8 }, min: 15 }
    ]},
    { tag: 9, titel: "Einwände sicher beantworten", dauer: "60 bis 90 Min", aufgaben: [
      { id: "d9a", t: "Einwand Blitzrunde, 10 Einwände", mode: "blitz", min: 15 },
      { id: "d9b", t: "Rollenspiel: Einwände gemischt", mode: "rollen", params: { thema: "einwaende" }, min: 20 },
      { id: "d9c", t: "Ganzer Prüfungsmodus", mode: "pruefung", params: {}, min: 20 },
      { id: "d9d", t: "Auftreten Checkliste vor dem Spiegel", mode: "checkliste", min: 10 },
      { id: "d9e", t: "Prüfung Einwände gemischt, alle 16", mode: "pruefung", params: { gemischt: 16 }, min: 20 },
      { id: "d9p", t: "Preise: Preis Quiz, 10 Fragen, Ziel mindestens 9 richtig", mode: "preisquiz", min: 5 }

    ]},
    { tag: 10, titel: "Flüssig und mit Auftreten", dauer: "60 bis 90 Min", aufgaben: [
      { id: "d10a", t: "Ganzer Prüfungsmodus", mode: "pruefung", params: {}, min: 20 },
      { id: "d10b", t: "Tempo Übung: gleichmäßig und deutlich", mode: "stimme", params: { tab: "tempo" }, min: 10 },
      { id: "d10c", t: "Rollenspiel: Zufallskunde", mode: "rollen", params: { thema: "zufall" }, min: 20 },
      { id: "d10d", t: "Tipps zu Stimme, Gestik und Vertrauen lesen", mode: "tipps", min: 10 },
      { id: "d10e", t: "Alle 16 Einwände gemischt: Sprachabfrage", mode: "sprache", params: { phase: "einwand" }, min: 15 }
    ]},
    { tag: 11, titel: "Prüfung: Ziel 90 Prozent", dauer: "60 bis 90 Min", aufgaben: [
      { id: "d11a", t: "Ganzer Prüfungsmodus, Ziel 90 Prozent", mode: "pruefung", params: {}, min: 20 },
      { id: "d11b", t: "Einwand Blitzrunde", mode: "blitz", min: 15 },
      { id: "d11c", t: "Rollenspiel: Zufallskunde", mode: "rollen", params: { thema: "zufall" }, min: 20 },
      { id: "d11d", t: "Schwache Zeilen wiederholen", mode: "karten", params: { phase: "schwach" }, min: 10 },
      { id: "d11e", t: "Prüfung Einwände gemischt, alle 16, Ziel 90 Prozent", mode: "pruefung", params: { gemischt: 16 }, min: 20 }
    ]},
    { tag: 12, titel: "Prüfung wiederholen", dauer: "60 bis 90 Min", aufgaben: [
      { id: "d12a", t: "Ganzer Prüfungsmodus, Ziel 90 Prozent", mode: "pruefung", params: {}, min: 20 },
      { id: "d12b", t: "Rollenspiel: Zufallskunde, 2 Gespräche", mode: "rollen", params: { thema: "zufall" }, min: 25 },
      { id: "d12c", t: "Einwand Blitzrunde", mode: "blitz", min: 15 },
      { id: "d12d", t: "Betonung und Pausen Übung", mode: "stimme", params: { tab: "betonung" }, min: 10 },
      { id: "d12e", t: "Alle 16 Einwände gemischt: Lückentext", mode: "luecken", params: { phase: "einwand" }, min: 10 }
    ]},
    { tag: 13, titel: "Unter Druck sicher", dauer: "60 bis 90 Min", aufgaben: [
      { id: "d13a", t: "Ganzer Prüfungsmodus, Ziel 90 Prozent", mode: "pruefung", params: {}, min: 20 },
      { id: "d13b", t: "Einwand Blitzrunde mit 7 Sekunden", mode: "blitz", params: { sek: 7 }, min: 15 },
      { id: "d13c", t: "Rollenspiel: Zufallskunde", mode: "rollen", params: { thema: "zufall" }, min: 20 },
      { id: "d13d", t: "So klingt es live nachsprechen", mode: "live", min: 10 },
      { id: "d13e", t: "Prüfung Einwände gemischt, alle 16, Ziel 90 Prozent", mode: "pruefung", params: { gemischt: 16 }, min: 20 },
     { id: "d13p", t: "Preise: Preis Spickzettel kurz wiederholen und Preis Quiz", mode: "preisquiz", min: 5 }

    ]},
    { tag: 14, titel: "Generalprobe", dauer: "60 bis 90 Min", aufgaben: [
      { id: "d14a", t: "Auftreten Checkliste", mode: "checkliste", min: 5 },
      { id: "d14b", t: "Ganzer Prüfungsmodus, Ziel 90 Prozent und mehr", mode: "pruefung", params: {}, min: 20 },
      { id: "d14c", t: "Rollenspiel: Zufallskunde, 3 Gespräche", mode: "rollen", params: { thema: "zufall" }, min: 30 },
      { id: "d14d", t: "Einwand Blitzrunde", mode: "blitz", min: 15 },
      { id: "d14e", t: "Prüfung Einwände gemischt, alle 16, Ziel 90 Prozent und mehr", mode: "pruefung", params: { gemischt: 16 }, min: 20 }
    ]}
  ]
};
