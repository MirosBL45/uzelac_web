# Current Feature: 01 — Upgrade zavisnosti

## Status

<!-- Not Started|In Progress|Completed -->

Completed

## Goals

<!-- Goals & requirements -->

1. Grana `feature/upgrade-zavisnosti` iz `develop`-a; `master` netaknut
2. Korak 1 (poseban commit): Vite 8 + `@vitejs/plugin-react` 6 + `tailwindcss` 3.4.19 + `postcss` + `autoprefixer`; Tailwind ostaje 3 (ako Vite 8 ne radi sa njim → stati i pitati pre Tailwind-a 4)
3. Korak 2 (poseban commit): `react` i `react-dom` 19 (`>=19 <19.4`), `@react-three/fiber` 9, `@react-three/drei` 10, `three` i `maath` aktuelni; import u `src/components/canvas/Stars.jsx` usklađen sa novim `maath`-om (npr. `maath/random`)
4. Korak 3 (poseban commit): `framer-motion` 15 (paket i import ostaju; odluka vlasnika 14.12.2026.), `react-vertical-timeline-component` 4, `@emailjs/browser` 5, `react-tilt` → sopstveni `useTilt` hook (vidi Notes), uklonjen `react-router-dom`
5. Tilt — `ProjectCard.jsx` (blok „tilting for bigger screens"): `max 45`, `scale 1`, `speed 450`, `perspective 1000`, easing `cubic-bezier(.03,.98,.52,.99)`, `reset true`
6. Tilt — `ServiceCard.jsx`: podrazumevane vrednosti react-tilt-a (`max 35`, `scale 1.1`, `speed 1000`, `perspective 1000`, isti easing, `reset true`); neispravan prop `options` se sklanja sa unutrašnjeg `div`-a; vidljivo ponašanje isto
7. `react-parallax-tilt` ne dodaje ništa čega danas nema (glare, gyroscope, nagib na dodir); ako ne može da se podesi props-ima → pitati vlasnika pre sopstvenog hook-a (matematika vanilla-tilt-a, bez nove biblioteke)
8. Router: `<BrowserRouter>` uklonjen iz `src/App.jsx` (sadržaj isti); logo u `src/components/Navbar.jsx` postaje `<a href="/">` sa istim klasama, `onClick` radi `e.preventDefault()`, `setActive('')`, `window.scrollTo(0, 0)` — bez reload-a
9. EmailJS 5: u `src/components/Contact.jsx` poziv `emailjs.sendForm(SERVICE_BASE, TEMPLATE_BASE, formRef.current, { publicKey: PUBLIC_BASE })`, bez promene ponašanja (README paketa proveren za instaliranu verziju)
10. Timeline 4: proveren changelog i putanja CSS-a (`react-vertical-timeline-component/style.min.css` u `Experience.jsx` i `ExpirienceCard.jsx`); ako izgled ne može da ostane isti → ostaje 3.6.0 i javlja se vlasniku
11. Korak 4 (poseban commit): ESLint 10 flat config — `.eslintrc.cjs` obrisan, nov `eslint.config.js` po uzoru na zvanični `create-vite` React šablon (`@eslint/js`, `globals`, `eslint-plugin-react-hooks` 7, `eslint-plugin-react-refresh` 0.5; bez `eslint-plugin-react`); `ignores`: `dist`, `public`, `context`, `.claude`; Node `globals` za `*.config.js`; skripta `"lint": "eslint ."`
12. Sve stvarne lint prijave popravljene bez promene ponašanja (`rel="noopener noreferrer"` — `ProjectCard.jsx` ×2, `Footer.jsx` ×4; `"` u `FeedbackCard.jsx` ostaje isti znak na ekranu); komentari netaknuti; prijava na zakomentarisanom kodu → pitati
13. Korak 5 (poseban commit): Vitest kao devDependency; skripte `"test": "vitest run"` i `"test:watch": "vitest"`; `vitest.config.js` preko `mergeConfig` sa `vite.config.js` i `test: { environment: 'node' }`; prvi test `src/utils/functions.test.jsx` za `splitContent` (kratak tekst; tekst preko 300 znakova sa dva `<br>`; poslednja rečenica bez dodate „. ") — funkcija se ne menja
14. `@types/react` i `@types/react-dom` na 19
15. README sekcija „Development" dopunjena sa `npm run lint`, `npm run test`, `npm run test:watch`
16. `npm audit --omit=dev` bez nalaza (ako nešto ostane — prijaviti vlasniku paket i razlog)
17. `npm run lint`, `npm run test`, `npm run build` prolaze; sajt lokalno izgleda i radi isto kao uzilight.com

## Notes

<!-- Any extra notes -->

1. Ovo je samo zamena „ispod haube" — izgled i ponašanje sajta ostaju potpuno isti; sav kod od feature-a 02 piše se za ove verzije
2. Posle svakog koraka: `npm run build` i `npm run dev`, vlasnik uporedi sa uzilight.com, pa poseban commit (tačnu poruku predložiti vlasniku pre svakog commit-a)
3. Pravilo vizuelne jednakosti: svaka razlika se prijavljuje sa tačnim opisom gde da se pogleda; ako ne može da se otkloni, biblioteka ostaje na staroj verziji gde je to moguće sa React-om 19 (odluka vlasnika)
4. Pre svake biblioteke proveriti aktuelnu dokumentaciju (Context7 / zvanični migration vodiči: Vite, R3F v9, drei v10, `react-parallax-tilt`, `@emailjs/browser`, ESLint)
5. Vite 8 menja CommonJS interop i ukida `build.rollupOptions.output.manualChunks` — projekat ih ne koristi, ali proveriti upozorenja u build-u
6. Audit (05.11.2026.): 30 nalaza (1 low, 10 moderate, 19 high), 10 u produkcionim paketima (`react-router-dom`, `@react-three/drei` i zavisnosti); `react-tilt` 1.0.2 dozvoljava samo React `^18.2.0`; lint je padao sa 99 problema (85 errors, 14 warnings), uglavnom `prop-types` i lažne prijave za R3F props
7. `react-router-dom` je služio samo za klik na logo
8. Ovaj feature NE uvodi prevode (02), font (04), izmene 3D-a (06) ni nove zaštite forme (07)
9. Postojeći komentari u `Navbar.jsx`, `ProjectCard.jsx`, `Computers.jsx` i `Ball.jsx` ostaju na mestu
10. Prettier: formatira se samo ono što se menja
11. Odluke vlasnika (14.12.2026.): `framer-motion` ide na 15 (aktuelna), a ne na 14 kako je pisalo u spec-u — u skladu sa odlukom „sve na aktuelno"
12. Odluke vlasnika (14.12.2026.): koraci 2 i 3 zamenjuju mesta — prvo framer-motion, tilt, timeline, EmailJS i router (na React-u 18), pa React 19 i 3D paketi; razlog: `react-tilt` 1.0.2 i `framer-motion` 10 dozvoljavaju samo React 18, pa React 19 ne može čisto da se instalira pre njihove zamene
13. Odluke vlasnika (14.12.2026.): tilt ide preko sopstvenog hook-a `src/hooks/useTilt.js` (matematika u čistoj funkciji `src/utils/tilt.js`, testovi u koraku sa Vitest-om), a ne preko `react-parallax-tilt`; razlog: `react-parallax-tilt` drži prelaz stalno (kartica kasni za mišem) i ima ugrađene touch handler-e (nagib pri skrolu prstom), što props-ima ne može da se isključi
14. Odluke vlasnika (14.12.2026.): greška `removeChild` iz drei `Html` (Loader) posle prelaska na React 19 ostaje za feature 06 (zapisano u `06-3d.md`, Napomene); `shadows` → `shadows="percentage"` u `Computers.jsx` i `Earth.jsx` (three 0.187 je uklonio „soft" senke i već koristi PCF — isti izgled, bez upozorenja)
15. Odluke vlasnika (15.12.2026.): ESLint config ide po `create-vite` 9.0.7 (poslednja verzija čiji React šablon koristi ESLint; od 9.1.0 šablon koristi `oxlint`); bez `eslint-plugin-react` nema prijava za `rel` i `"`, pa se `rel="noopener noreferrer"` ipak dodaje na 6 linkova (coding-standards), a `FeedbackCard.jsx` ostaje netaknut; `SectionWrapper` ide u `extraHOCs`; nova `react-hooks/set-state-in-effect` prijava u `Computers.jsx` je utišana `eslint-disable-next-line` komentarom, pravo rešenje u feature-u 06 (zapisano u `06-3d.md`); `tilt.ref` → razlaganje rezultata `useTilt` (`react-hooks/refs`)
16. Testiranje: Vitest za `splitContent`; vlasnik poredi na 375, 768 i 1440 px — hero sa 3D računarom (slika na mobilnom), kartice usluga i projekata (nagib i brzina vraćanja na hover), timeline, 13 lopti (okretanje prevlačenjem), planeta, zvezde, animacije sekcija pri skrolu, mobilni meni, klik na logo vraća na vrh bez reload-a; slanje kontakt forme radi (mejl stiže vlasniku); `npm ls react-router-dom react-tilt` prazan; `npm audit --omit=dev` bez nalaza; `lint`, `test`, `build` prolaze

## Presek za nastavak (14.12.2026. | 23:10)

Stanje: grana `feature/upgrade-zavisnosti` (iz `develop`-a, još nije push-ovana). Urađeni i commit-ovani koraci (vlasnik je svaki uporedio sa uzilight.com — sve isto):

1. `eaa4c93` docs: load dependency upgrade feature
2. `04ec2e0` Vite 8 + Tailwind 3.4.19 toolchain
3. `402e52a` framer-motion 15, timeline 4 (`shadowSize="large"`), EmailJS 5, `react-tilt` → sopstveni `useTilt` hook, router uklonjen
4. `f3d9ff6` React 19.3.1 (`~19.3.1`), fiber 9.8.2, drei 10.7.9, three 0.187, maath 0.10.8, `shadows="percentage"`; `npm audit --omit=dev` = 0 nalaza
5. `fb20c40` (15.12.2026.) ESLint 10 flat config (Goals 11, 12; vidi Notes 15) + `npm audit fix` (`sucrase` 3.35.1) — `npm audit` = 0 i sa dev zavisnostima; **korak ESLint 10 ispod je urađen**
6. `e65f3ce` (15.12.2026.) Vitest 5.1.2, `vitest.config.js`, 11 testova (`splitContent`, tilt), README; završna provera prošla (lint, test, build, format:check, `npm audit` = 0, `npm ls react-router-dom react-tilt` prazan) — **korak Vitest ispod je urađen**

Ostala su još 2 koraka (svaki poseban commit; poruku predložiti vlasniku pre commit-a):

1. **ESLint 10 (Goals 11, 12)**
   1. Proverene verzije (14.12.2026.): `eslint` 10.17.0, `@eslint/js` 10.0.1, `globals` 17.15.0, `eslint-plugin-react-hooks` 7.1.1, `eslint-plugin-react-refresh` 0.5.8 — pre instalacije ponovo proveriti `npm view` i Context7 (ESLint flat config + aktuelni `create-vite` React šablon)
   2. Ukloniti `eslint` 8, `eslint-plugin-react`, stare verzije `react-hooks` / `react-refresh`; obrisati `.eslintrc.cjs`; napraviti `eslint.config.js`; skripta `"lint": "eslint ."`
   3. Popraviti stvarne prijave bez promene ponašanja: `rel="noopener noreferrer"` (`ProjectCard.jsx` ×2, `Footer.jsx` ×4), `"` u `FeedbackCard.jsx` (isti znak na ekranu); proveriti i `src/hooks/useTilt.js` (cleanup sa `.current` u `useEffect`) i `ServiceCard.jsx` (`key={index}` na `div`-u — ostaje kakav je bio na `Tilt`-u)
   4. Ne dirati komentare; prijava na zakomentarisanom kodu → pitati vlasnika
   5. `npm run lint`, `npm run build`, `npm run format:check` prolaze; vlasnik kratko proveri linkove u footer-u i na karticama projekata (otvaraju se u novom tabu kao ranije)
   6. Predlog poruke: `chore: migrate to eslint 10 flat config`
2. **Vitest (Goals 13, 15) + završna provera**
   1. `vitest` 5.1.2 (peer: Vite `^6.4 || ^7 || ^8`, Node `^22.12 || ^24 || >=26`) — ponovo proveriti verziju i Context7
   2. Skripte `"test": "vitest run"`, `"test:watch": "vitest"`; `vitest.config.js` preko `mergeConfig` sa `vite.config.js`, `test: { environment: 'node' }`
   3. Testovi: `src/utils/functions.test.jsx` za `splitContent` (kratak tekst; preko 300 znakova sa dva `<br>`; poslednja rečenica bez dodate „. ") i `src/utils/tilt.test.js` za `getTiltTransform` / `getResetTransform` / `getTiltTransition` (centar = 0°, ugao gore-levo = ±max/2, clamp van kartice, `scale3d`, reset string) — funkcije se ne menjaju
   4. README sekcija „Development": dodati `npm run lint`, `npm run test`, `npm run test:watch`
   5. Završno: `npm run lint`, `npm run test`, `npm run build`, `npm run format:check`, `npm audit --omit=dev` (0), `npm ls react-router-dom react-tilt` (prazno)
   6. Predlog poruke: `test: add vitest with first unit tests`
3. Posle toga: `/feature review`, pa `/feature complete` (push grane; PR pravi vlasnik)

Kako nastaviti: u novoj sesiji napisati „nastavi feature 01 po preseku iz current-feature.md".

## History

<!-- Keep this updated. Earliest to latest -->

### Thursday, 05.11.2026. | 10:11 — Audit projekta i plan rada

Pre ijedne izmene urađen je audit celog projekta: pročitan je sav kod, oko 2.600 linija u 44 izvorna fajla, i pregledana istorija od 96 commit-ova. Instalirane su zavisnosti, pokrenute su provera propusta i lista zastarelih paketa, lint i production build, a izgrađena stranica je otvorena u Chrome-u. Projekat je Vite i React jednostrani sajt sa three.js scenama, a ne Next.js, pa se next-intl ne može direktno uvesti. Prevod je bio ručno napravljen preko jednog stanja u glavnoj komponenti, sa uslovima za jezik u svakoj komponenti i dupliranim nizovima tekstova, pa su se engleska i srpska verzija vremenom razišle, mobilni meni je postavljao nevažeći kod jezika, izbor jezika se nije pamtio, a meta podaci su postojali samo na engleskom. Zavisnosti su bile zastarele: Vite 4 je van podrške, provera je prijavila 30 propusta, od toga 10 u produkcionim paketima, a jedan paket za tilt efekat blokira prelazak na React 19. Na desktop-u stranica pravi tačno 16 WebGL konteksta, koliko Chrome otprilike i dozvoljava, model računara ima 17,2 MB, a JavaScript je jedan deo od 1,22 MB. Kontakt forma je ostajala zauvek u stanju slanja kad fali podešavanje, brisala je poruku i kad slanje ne uspe i nije imala zaštitu od spama. Slika za deljenje linka bila je relativna putanja do ikonice, nedostajali su robots i sitemap, font Poppins nema ćirilicu, lint je padao sa 85 grešaka, a kredit za dva 3D modela pod CC-BY licencom nije postojao na sajtu. Dobro su urađeni izdvojeni tekstovi, mobilna verzija bez teškog 3D modela računara, ključevi u env varijablama i Search Console verifikacija.

Vlasnik je odlučio da projekat ostane na Vite-u, sa jednim URL-om, uz prevod preko react-i18next, jer posao dolazi preko preporuka, a ne pretrage, i cilj je pristojan sajt uz što manje komplikovanja. Engleski ostaje podrazumevan jezik, dodaje se ruski, a projekat ostaje na JavaScript-u i Tailwind-u 3. Sve zavisnosti idu na aktuelne verzije. Sav 3D i svi efekti moraju da ostanu, a kompresija je dozvoljena samo ako ništa ne pokvari. Font postaje Montserrat za sva tri jezika. Redosled rada: alati i radni tok, upgrade zavisnosti, prevod, pregled engleskih i srpskih tekstova, font, ruski prevod, 3D, kontakt forma, SEO i metadata, pa pristupačnost i sitni bagovi.

### Thursday, 05.11.2026. | 13:26 — Odluke pre starta

Vlasnik je kroz više krugova odlučio o svim otvorenim pitanjima, pa feature fajlovi nemaju ništa za potvrdu na startu. Sajt se pri prvom ulasku otvara na engleskom, izbor jezika se pamti, a link sa parametrom jezika odmah otvara taj jezik. Izbor jezika je tekstualna oznaka trenutnog jezika koja na klik otvara panel sa preostala dva jezika, a na mobilnom su sve tri oznake jedna ispod druge. Naslov taba prati jezik. Ruski prevodi Claude Code bez pregleda, a imena ljudi i firmi ostaju latinicom. Engleske i srpske tekstove Claude Code samo pregleda, sekciju po sekciju, prijavljuje samo greške i menja ih tek posle vlasnikovog odobrenja. Opisi slika koji danas postoje samo na engleskom ostaju samo na engleskom. Lopte se probaju u jednom canvas-u i na mobilnom, gde se na dodir same vrte dok traje skrol, a na svim uređajima na dodir prevlačenje preko 3D scena se isključuje da bi skrol radio. Svako poređenje pre i posle radi vlasnik svojim okom, bez alata za screenshot-ove. Skriveno dugme ostaje tačno kako jeste, uz ruski prevod, a kredit za 3D modele je vizuelno sakriven u HTML-u. Forma dobija honeypot, ograničenje dužine polja, zaštitu od automatizovanih browser-a i razmak od 30 sekundi između slanja, bez novog polja u mejlu, a mejlovi i dalje stižu vlasniku. Slika za deljenje linka je hero pozadina sa znakom logoa, bez teksta, uz nove ikonice, robots i sitemap, a ključne reči ostaju. Zastavice i stari fajlovi ikonica se brišu, 3D se učitava posle teksta, a na kraju plana verzija projekta prelazi na 2.0.0.

### Monday, 14.12.2026. | 19:30 — Alati i radni tok

Postavljen je radni tok: iz glavne grane je jednom napravljena razvojna grana i poslata na GitHub, a rad na ovom koraku išao je na posebnoj grani iz nje, dok produkciona grana nije dirana. Projektna dokumentacija, uputstva za rad i šablon za pull request ušli su u prvi commit. Node 24 na računaru vlasnika zadovoljava minimum, pa je u projekat upisana najniža podržana verzija Node-a, koju će koristiti i Vercel. Dodat je primer env fajla sa tri postojeće EmailJS varijable bez vrednosti, svi lokalni env fajlovi i Vercel folder su isključeni iz git-a, a provereno je da nijedan env fajl nikad nije bio commit-ovan. Uveden je Prettier sa pravilima za editor i automatskim formatiranjem pri čuvanju u VS Code-u, uz Peacock boje koje su ostale iste, a README je na kraju dobio uputstvo za razvoj na engleskom. Vlasnik je odobrio i jedno pravilo van plana: git sada svuda čuva LF krajeve linija, jer bi na Windows-u provera formatiranja inače padala posle svakog prebacivanja grane. Ceo projekat je zatim formatiran u posebnom commit-u, bez ijedne druge izmene. Provereno je da je svih 55 komentara u kodu ostalo identično, provera formatiranja i production build prolaze, a vlasnik je uporedio lokalnu verziju sa uzilight.com i sve izgleda isto. Prijavljeni propusti u zavisnostima ostaju za sledeći korak, upgrade zavisnosti.

### Tuesday, 15.12.2026. | 23:15 — Upgrade zavisnosti

Sve zavisnosti su prešle na aktuelne verzije, u pet koraka sa posebnim commit-om za svaki, a vlasnik je posle svakog koraka uporedio lokalnu verziju sa uzilight.com. Prvo su podignuti Vite na verziju 8 i Tailwind alati, uz Tailwind koji je ostao na verziji 3. Zatim su, po odluci vlasnika, koraci zamenili mesta: pre React-a 19 morali su da odu paketi koji ga blokiraju. Biblioteka za animacije prešla je na aktuelnu verziju, timeline, EmailJS i ostali paketi na nove glavne verzije, a router je uklonjen jer je služio samo za klik na logo, koji sada vraća na vrh bez ponovnog učitavanja. Stari paket za nagib kartica zamenjen je sopstvenim rešenjem sa istom matematikom i istim vrednostima, jer bi gotova zamena dodala nagib pri skrolu prstom i kašnjenje kartice za mišem. Potom su došli React 19 i ceo 3D paket, uz sitno usklađivanje senki bez promene izgleda. Lint je prešao na ESLint 10 po uzoru na zvanični Vite šablon i sada prolazi bez ijedne prijave. Spoljni linkovi su dobili bezbednosni atribut, a jedna nova prijava u 3D kodu je privremeno utišana i čeka feature 3D, kao i greška loader-a koja se pojavila sa React-om 19 i vidljivo ništa ne kvari. Na kraju je uveden Vitest sa prvih jedanaest testova, za deljenje dugih opisa i za matematiku nagiba, a uputstvo za razvoj je dopunjeno novim komandama. Provera propusta sada ne prijavljuje ništa, ni u produkcionim ni u razvojnim paketima, umesto ranijih 30. Vlasnik je proverio sve širine ekrana, 3D scene, nagib kartica, linkove, mobilni meni i slanje kontakt forme, i sve radi isto kao ranije.
