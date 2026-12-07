# Skript lernen: Vodafone Haustür

Statische Lern App (PWA), komplett offline, ohne Server und ohne Bot. Fortschritt liegt in localStorage auf dem Gerät.

## Benutzen

- Einfachste Variante: `skript-lernen.html` auf dem Handy öffnen (eine einzige Datei, alles eingebaut, keine Netzwerkanfragen).
- Als echte App: den Ordner auf einen beliebigen Webspace legen (https) oder lokal mit `python3 -m http.server` starten, im Browser öffnen und auf den Homescreen legen (iPhone: Teilen, Zum Home Bildschirm). Dann arbeitet der Service Worker und die App läuft offline.

## Inhalt erweitern

- Skript: `js/script-data.js` (Phasen und Zeilen, Regieanweisungen in `vor` und `nach`).
- Tipps pro Zeile, Checkliste, Quiz, Zungenbrecher: `js/coach-data.js` (Schlüssel = Zeilen id).
- Rollenspiel (Kundentypen, Einwände, Erkennungsmuster): `js/roleplay-data.js`.
- 14 Tage Plan: `js/plan-data.js`.
- Preise Spickzettel und Preis-Quiz: `js/preise-data.js`.
- In der App unter Mehr, Skript bearbeiten kann der Wortlaut ohne Code korrigiert und neue Phasen ergänzt werden.

## Neu bauen

`python3 make-single.py` erzeugt `skript-lernen.html` und `skript-lernen.zip` neu. Beim Ändern von Dateien `CACHE` in `sw.js` hochzählen.
