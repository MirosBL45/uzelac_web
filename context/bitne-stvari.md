# Bitne stvari

Ovde idu samo ultrakratke teze — jedna odluka ili savet po redu, bez objašnjavanja.

## Svrha

- Posao dolazi preko preporuka, ne pretrage — cilj je pristojan sajt uz što manje komplikovanja
- Bitno je kako link izgleda kad se podeli u porukama
- Mejlovi iz forme stižu vlasniku repoa

## Jezici

- Ostaje Vite; prevod preko `react-i18next`, jedan URL
- Jezici: EN (podrazumevan), SR latinica, RU
- Pri prvom ulasku uvek EN; izbor se pamti (`localStorage`)
- `?lang=en|sr|ru` odmah otvara taj jezik
- Jezik browser-a se ne čita
- Desktop: samo „EN" (bez strelice), na klik panel sa preostala dva jezika jedan ispod drugog
- Panel: `bg-primary`, senka kao navbar, zaobljene ivice, stil linkova, beli na hover
- Zatvaranje: posle izbora, klik van panela, Escape
- Mobilni: sve tri oznake jedna ispod druge; aktivna bela; posle izbora meni se zatvara
- `aria-label`: „Change language" / „Promeni jezik" / „Сменить язык"; stavke „English", „Srpski", „Русский"
- Naslov taba prati jezik; meta i OG ostaju na engleskom
- `alt`/`title` samo na engleskom ostaju samo na engleskom
- „Kontakt" u meniju ima hover na sva tri jezika

## Tekstovi

- EN i SR se ne menjaju bez odobrenja vlasnika
- Pregled EN i SR: samo greške, sekciju po sekciju
- RU prevodi Claude Code, bez pregleda
- RU: imena ljudi, firmi i brendova latinicom, kako su u engleskoj verziji
- Bez polja `language` u mejlu

## 3D i efekti

- Sav 3D i svi efekti MORAJU da ostanu
- Kompresija samo ako ništa ne pokvari; prioritet je da sve ostane, i po cenu MB
- Poređenje pre/posle radi vlasnik svojim okom (bez Playwright-a)
- Lopte u jednom canvas-u (`View`) samo ako sve ostane isto; inače 13 canvas-a
- Lopte i na mobilnom ako uspe jedan canvas; inače sličice
- Uređaji na dodir: lopte se same vrte dok traje skrol, nov nasumičan pravac pri svakom skrolu, staju za ~2 s
- Uređaji na dodir: bez prevlačenja preko planete i računara; planeta se i dalje sama okreće
- Uređaji sa mišem: sve kao danas
- Tilt vrednosti ostaju tačno (projekti 45/1/450, usluge podrazumevane 35/1.1/1000)
- Računar na mobilnom ostaje slika; planeta i zvezde ostaju i na mobilnom
- 3D se učitava posle teksta
- Spinner loader-a se popravlja
- Bez `prefers-reduced-motion`
- Skriveno dugme ostaje tačno kako jeste, samo dobija RU prevod
- CC-BY kredit vizuelno sakriven, u HTML-u

## Kontakt forma

- EmailJS ostaje; imena env varijabli ostaju
- Honeypot
- `blockHeadless` + `limitRate` 30 s, postojeća poruka o grešci
- Ime do 100, naslov do 150, poruka do 3000 znakova
- Dugme `disabled` dok se šalje; forma se prazni samo posle uspeha
- Greška nikad ne ostavlja „Sending…"

## SEO

- `keywords` ostaje
- OG slika: pozadina `herobg.webp` + znak „Uzi", bez teksta
- apple-touch-icon: pozadina `#27305e`
- Ikonice iz `uziLogo-small.svg`
- `robots.txt` i `sitemap.xml`

## Alati

- JavaScript ostaje, bez TypeScript-a
- Tailwind 3 ostaje (4 samo ako mora)
- Font Montserrat za sva tri jezika, lokalno (`@fontsource-variable`)
- Sve zavisnosti na aktuelne verzije; `react-router-dom` izlazi
- ESLint 10 flat config
- Testovi (Vitest) gde god ima logike — od 01
- Prettier sa jednim formatirajućim commit-om u feature-u 00
- `.vscode/settings.json`: Peacock boje ostaju + Prettier
- README: nova sekcija na engleskom, na kraju
- Jednokratni alati preko `npx`, ne u `package.json`
- Zastavice i stari favicon fajlovi se brišu
- Verzija 2.0.0 na kraju plana

## Git

- `develop` iz `master`-a; `feature/*` i `fix/*` iz `develop`-a
- `master`, PR-ove i merge radi isključivo vlasnik
- Commit poruke na engleskom, conventional commits
