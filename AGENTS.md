**IMPORTANT:** Do not add Claude or Codex or any AI to any commit messages

## Context Files

Read the following to get the full context of the project:

- @context/project-overview.md
- @context/coding-standards.md
- @context/ai-interaction.md
- @context/current-feature.md
- @context/bitne-stvari.md

## Commands

- **Dev server**: `npm run dev` (runs on http://localhost:5173)
- **Dev server dostupan telefonu u istoj mreži**: `npm run dev -- --host` (adresa se ispisuje u terminalu, npr. http://192.168.x.x:5173)
- **Build**: `npm run build` (izlaz u `dist/`)
- **Preview build-a**: `npm run preview` (runs on http://localhost:4173)
- **Lint**: `npm run lint` (radi od feature-a 01; do tada pada zbog stare ESLint 8 konfiguracije)
- **Test**: `npm run test` (single run) ili `npm run test:watch` (od feature-a 01)
- **Format**: `npm run format` i `npm run format:check` (od feature-a 00)

**IMPORTANT:** Do not add Claude or Codex or any AI to any commit messages
**INFO:** If there is changed name of some files, I done it, and that also goes to GitHub

# Pravila implementacije — uzelac_web (uzilight.com)

- Radi feature po feature; ne gradi ništa što nije eksplicitno traženo u toj sesiji.
- Izvor istine za IZGLED je postojeći sajt (uzilight.com, grana `master`) — vizuelne promene samo kad ih feature fajl izričito traži. Posle svake izmene koja može da utiče na izgled reci vlasniku tačno šta i gde da uporedi (uzilight.com i lokalna verzija, širine 375, 768 i 1440 px). Bez Playwright-a i drugih alata za screenshot-ove.
- Sav 3D i svi efekti (računar u hero-u, planeta, zvezde, 13 lopti, tilt kartice, animacije pri skrolu) MORAJU da ostanu. Ništa od toga se ne uklanja ni ne pojednostavljuje.
- Izvor istine za funkcionalnost i arhitekturu: context/project-overview.md + feature fajl. Kratke odluke vlasnika: context/bitne-stvari.md.
- Nedoumica ili sukob smernica → PRVO PITATI sa objašnjenjem problematike.
- Ne dirati postojeće komentare u kodu. Ako izmena traži brisanje ili premeštanje koda uz koji stoji komentar → pitati pre toga.
- Projekat ostaje JavaScript (bez TypeScript-a) i ostaje Vite + React SPA (nije Next.js).
- Stilovi: Tailwind CSS 3.4 (`tailwind.config.js`) + `src/index.css` + zajedničke klase u `src/styles.js`. Boje samo iz teme u `tailwind.config.js`.
- Tekstovi na engleskom i srpskom se ne menjaju bez odobrenja vlasnika: prijavi grešku, predloži ispravku i čekaj potvrdu. Ruski prevod (od feature-a 05) piše Claude Code.
- Kredencijali samo u env varijablama; sve pod `VITE_` završava u browser-u (EmailJS ključevi su javni po dizajnu). Imena postojećih env varijabli se ne menjaju.
- Jednokratni alati (kompresija modela, pravljenje OG slike i ikonica) se pokreću preko `npx` ili `npm install --no-save` i ne ulaze u `package.json`; commit-uju se samo fajlovi koje naprave.
- Za sve korake van koda (GitHub, Vercel, EmailJS, Google Search Console, VS Code) voditi vlasnika klik po klik.
- Posle svakog feature-a: `npm run build` mora proći bez grešaka (od feature-a 01 i `npm run test` i `npm run lint`).
