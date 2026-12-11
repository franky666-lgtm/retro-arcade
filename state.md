# retro-arcade — Stand (11.12.2026)

- Express-Server (`server.js`, Port 8080) liefert `public/` mit vorgebautem v86-Emulator (Retro OS Arcade).
- Letzte bewusste Arbeit: Mai 2026 (Emulator-Links ohne .html). Letzter Commit 01.07.2026 = automatischer WIP-Stand.
- Freitags-Sichtung W45: keine offenen Plan-Sprints, kein autonomer Rest. Dienst lief zum Zeitpunkt nicht (:8080 down).
- Freitags-Sichtung W46 (13.11.2026): unverändert, kein offener Plan-Sprint, kein autonomer Rest. :8080 antwortete nicht (Dienst nicht gestartet).
- Freitags-Sichtung W48 (27.11.2026): unverändert, kein offener Plan-Sprint, kein autonomer Rest. :8080 antwortete nicht (Dienst nicht gestartet).
- Freitags-Sichtung W49 (04.12.2026): Bug gefunden und behoben — `index.html` verlinkt `emulator?os=…` ohne `.html` (für GitHub Pages), der lokale Express-Server antwortete darauf mit 404, d. h. lokal startete kein einziges System. Fix: `express.static(..., { extensions: ['html'] })`. Dazu `PORT` per Umgebung, `server.js` exportiert `app`, Rauchtest `npm test` (node:test, prüft jeden Emulator-Link aus `index.html`) und CI-Workflow `.github/workflows/test.yml`.
- Abhängigkeiten W49: `npm audit fix` (express 4.22.1; body-parser, path-to-regexp, proxy-addr, qs behoben). Rest: 4 moderate Advisories in `qs@6.14.3` (von Express eng gepinnt, kein Fix im 4er-Zweig). Abgeschnitten durch `app.set('query parser', false)` — der Server braucht `req.query` nicht, qs sieht damit nie Anfragedaten; bewusst kein Override.
- Freitags-Sichtung W50 (11.12.2026): unverändert, `npm test` grün, kein autonomer Rest. Einziger offener Punkt ist die Entscheidung (sechste Woche).
- Hinweis: Im Hauptcheckout fehlt `public/v86/` (gitignored, wird von `start.sh` → `scripts/download-assets.sh` aus dem Netz geladen). Ohne diese Assets lädt die Emulator-Seite, startet aber kein System.
- Offen: Entscheidung von Franky, ob das Projekt weiterverfolgt oder ruhend gestellt wird (siehe `woche-2026-W49-retro-arcade.json`).
