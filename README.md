# Cooking Together

Eine Web-App, die ein Rezept in Aufgaben zerlegt und sie auf alle verteilt, die mitkochen. Jede Person sieht auf dem eigenen Handy, was sie gerade tun soll. Allein kochen geht auch.

Schulprojekt im Fach FFIT (BZZ, Klasse IM24ab), Einzelarbeit von Kevin Rechsteiner.

Publizierte Webseite: folgt, sobald die Jenkins-Pipeline läuft (Klassenserver unter `/projects/cooking-together/<Branch>`).

## Aufbau

| Ordner / Datei | Inhalt |
| --- | --- |
| `frontend/` | App und Webseite: Expo (React Native, TypeScript) mit Expo Router |
| `frontend/src/app/` | Seiten (jede Datei ist eine Route) |
| `frontend/src/logik/` | Logik ohne Oberfläche (Planung, Rezepte, Link), mit Unit-Tests daneben |
| `frontend/src/components/` | wiederverwendbare Bausteine der Oberfläche |
| `Jenkinsfile` | Build-Pipeline (Install, Format- und Lint-Check, Typecheck, Tests, SonarQube, Build, Deploy) |
| `sonar-project.properties` | Einstellungen für SonarQube |
| `.editorconfig` | Grundformatierung für alle Editoren |

Es gibt kein Backend: Jedes Gerät berechnet den Plan selbst, der Fortschritt wird auf dem Gerät gespeichert.

## Starten

Voraussetzung: Node.js 22 oder neuer (siehe `frontend/.nvmrc`).

```bash
cd frontend
npm ci
npm run web
```

Auf dem Handy: `npm start` und den QR-Code mit der App „Expo Go“ scannen.

## Befehle

Alle im Ordner `frontend/`:

| Befehl | Was er macht |
| --- | --- |
| `npm run web` | Entwicklungsserver im Browser |
| `npm start` | Entwicklungsserver für Expo Go |
| `npm run build` | Statische Webseite nach `dist/` exportieren |
| `npm run format` / `npm run format-check` | Formatieren mit Prettier / nur prüfen |
| `npm run lint` / `npm run lint-check` | ESLint mit automatischer Korrektur / nur prüfen |
| `npm run typecheck` | TypeScript prüfen (`tsc --noEmit`) |
| `npm test` / `npm run test-coverage` | Unit-Tests mit Jest / mit Abdeckung (`coverage/lcov.info`) |

Für einen Build unter einem Unterpfad die Variable `EXPO_BASE_URL` setzen, z. B. `EXPO_BASE_URL=/projects/cooking-together/develop npm run build`.

## Projekt-Board

Die Aufgaben stehen als Issues im Repo und auf dem [GitHub-Project-Board](https://github.com/users/Kevin-Rechsteiner/projects/3). Epics fassen Stories zusammen (Sub-Issues). Commits verweisen auf ihr Issue, z. B. `Plan für eine Person berechnen (#18)`.

| Spalte | Bedeutung |
| --- | --- |
| Backlog | Erfasst, noch nicht bereit |
| Ready | Erfüllt die Definition of Ready |
| In progress | Wird bearbeitet (höchstens 2 gleichzeitig) |
| In review | Fertig umgesetzt, wird gegen die Definition of Done geprüft |
| Done | Erfüllt die Definition of Done |

Labels: `epic`, `story`, `task`, `bug` sowie `must`, `should`, `could` aus dem Projektantrag.

## Definition of Ready

- Die Story ist als Issue mit Titel und kurzer Beschreibung erfasst.
- Mindestens ein Akzeptanzkriterium beschreibt, wann die Story erledigt ist.
- Der Aufwand ist geschätzt (Feld „Estimate“ in Stunden). Über 5 Stunden wird die Story aufgeteilt.
- Abhängigkeiten zu anderen Issues sind bekannt und erledigt oder geklärt.

## Definition of Done

- Alle Akzeptanzkriterien sind erfüllt.
- Der Code ist formatiert (Prettier) und ohne Fehler im Linting (ESLint) und Typecheck.
- Logik ist mit Unit-Tests abgedeckt, alle Tests sind grün.
- Die Jenkins-Pipeline ist grün und das Quality Gate von SonarQube bestanden.
- Die Änderung ist im Browser auf dem Handy ausprobiert.
- Der Commit verweist auf das Issue.
