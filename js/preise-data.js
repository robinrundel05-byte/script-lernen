/* PREISLISTE GigaZuhause Kabel, Neukunden. Quelle: GO Produktinfo, Release 29.09.2026, Portfolio gültig seit 29.01.2026.
   Bei einer neuen Preisliste nur diese Datei anpassen. */
window.PREISE = {
  quelle: "GO Produktinfo GigaZuhause Kabel, Neukunden. Release 29.09.2026, Portfolio gültig seit 29.01.2026.",
  tarife: [
    { id: "50",   name: "50",       speed: "50/25",   m1: 29.99, m10: 29.99, dauerhaft: true,  start: 50 },
    { id: "150",  name: "150",      speed: "150/75",  m1: 19.99, m10: 44.99, start: 80 },
    { id: "300",  name: "300",      speed: "300/75",  m1: 19.99, m10: 49.99, start: 80 },
    { id: "600",  name: "600",      speed: "600/75",  m1: 19.99, m10: 54.99, start: 100 },
    { id: "1000", name: "1000",     speed: "1000/75", m1: 19.99, m10: 64.99, start: 100 },
    { id: "cm",   name: "CableMax", speed: "1000/75", m1: 49.99, m10: 49.99, dauerhaft: true, start: 100 }
  ],
  alle: {
    telefonie: "Allnet Flat (dt. Fest- und Mobilfunknetz)",
    tv: "TV Connect Zuhause inklusive",
    bereitstellung: 49.99,
    versand: 9.99,
    laufzeit: 24
  },
  cablemax: {
    aktion: "27.08.2026 bis 29.03.2027",
    zielgruppe: "Neukunden",
    punkte: [
      "Dauerhaft 49,99 €",
      "Anschlusspreis einmalig: 49,99 €",
      "Lieferpauschale einmalig: 9,99 €",
      "Mindestlaufzeit: 24 Monate",
      "100 € Startguthaben (muss aktiv hinzugefügt werden)",
      "Upload auf 75 Mbit/s",
      "Hohe Geschwindigkeit 1000 Mbit/s",
      "Vodafone Station: 24 x 0 €, danach 4,99 € / Monat"
    ]
  },
  /* Wechselgarantie ab dem 10. Monat, Matrix wie auf der Folie: Ausgangstarif -> mögliche Tarife (Haken). */
  wechsel: {
    spalten: ["50", "150", "300", "600", "1000", "CableMax"],
    zeilen: [
      { von: "GigaZuhause Kabel 50", ok: [], spans: [[0, 5]] },
      { von: "GigaZuhause Kabel 150", ok: [], spans: [[0, 5]] },
      { von: "GigaZuhause Kabel 300", x: ["50"], ok: ["150"], spans: [[2, 5]] },
      { von: "GigaZuhause Kabel 600", x: ["50"], ok: ["150", "300"], spans: [[3, 5]] },
      { von: "GigaZuhause Kabel 1000", x: ["50"], ok: ["150", "300", "600"], spans: [[4, 5]] },
      { von: "GigaZuhause CableMax", ok: [], spans: [[0, 5]] }
    ],
    hinweis: "Wechselgarantie (ab dem 10. Monat): Upsell in einen Tarif zum mind. 1 € höheren Preis möglich (siehe Upsell-Folie)."
  }
};
