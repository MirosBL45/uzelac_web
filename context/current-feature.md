# Current Feature: 01 — Upgrade zavisnosti

## Status

<!-- Not Started|In Progress|Completed -->

In Progress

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
15. Testiranje: Vitest za `splitContent`; vlasnik poredi na 375, 768 i 1440 px — hero sa 3D računarom (slika na mobilnom), kartice usluga i projekata (nagib i brzina vraćanja na hover), timeline, 13 lopti (okretanje prevlačenjem), planeta, zvezde, animacije sekcija pri skrolu, mobilni meni, klik na logo vraća na vrh bez reload-a; slanje kontakt forme radi (mejl stiže vlasniku); `npm ls react-router-dom react-tilt` prazan; `npm audit --omit=dev` bez nalaza; `lint`, `test`, `build` prolaze

## History

<!-- Keep this updated. Earliest to latest -->

### Thursday, 05.11.2026. | 10:11 — Audit projekta i plan rada

Pre ijedne izmene urađen je audit celog projekta: pročitan je sav kod, oko 2.600 linija u 44 izvorna fajla, i pregledana istorija od 96 commit-ova. Instalirane su zavisnosti, pokrenute su provera propusta i lista zastarelih paketa, lint i production build, a izgrađena stranica je otvorena u Chrome-u. Projekat je Vite i React jednostrani sajt sa three.js scenama, a ne Next.js, pa se next-intl ne može direktno uvesti. Prevod je bio ručno napravljen preko jednog stanja u glavnoj komponenti, sa uslovima za jezik u svakoj komponenti i dupliranim nizovima tekstova, pa su se engleska i srpska verzija vremenom razišle, mobilni meni je postavljao nevažeći kod jezika, izbor jezika se nije pamtio, a meta podaci su postojali samo na engleskom. Zavisnosti su bile zastarele: Vite 4 je van podrške, provera je prijavila 30 propusta, od toga 10 u produkcionim paketima, a jedan paket za tilt efekat blokira prelazak na React 19. Na desktop-u stranica pravi tačno 16 WebGL konteksta, koliko Chrome otprilike i dozvoljava, model računara ima 17,2 MB, a JavaScript je jedan deo od 1,22 MB. Kontakt forma je ostajala zauvek u stanju slanja kad fali podešavanje, brisala je poruku i kad slanje ne uspe i nije imala zaštitu od spama. Slika za deljenje linka bila je relativna putanja do ikonice, nedostajali su robots i sitemap, font Poppins nema ćirilicu, lint je padao sa 85 grešaka, a kredit za dva 3D modela pod CC-BY licencom nije postojao na sajtu. Dobro su urađeni izdvojeni tekstovi, mobilna verzija bez teškog 3D modela računara, ključevi u env varijablama i Search Console verifikacija.

Vlasnik je odlučio da projekat ostane na Vite-u, sa jednim URL-om, uz prevod preko react-i18next, jer posao dolazi preko preporuka, a ne pretrage, i cilj je pristojan sajt uz što manje komplikovanja. Engleski ostaje podrazumevan jezik, dodaje se ruski, a projekat ostaje na JavaScript-u i Tailwind-u 3. Sve zavisnosti idu na aktuelne verzije. Sav 3D i svi efekti moraju da ostanu, a kompresija je dozvoljena samo ako ništa ne pokvari. Font postaje Montserrat za sva tri jezika. Redosled rada: alati i radni tok, upgrade zavisnosti, prevod, pregled engleskih i srpskih tekstova, font, ruski prevod, 3D, kontakt forma, SEO i metadata, pa pristupačnost i sitni bagovi.

### Thursday, 05.11.2026. | 13:26 — Odluke pre starta

Vlasnik je kroz više krugova odlučio o svim otvorenim pitanjima, pa feature fajlovi nemaju ništa za potvrdu na startu. Sajt se pri prvom ulasku otvara na engleskom, izbor jezika se pamti, a link sa parametrom jezika odmah otvara taj jezik. Izbor jezika je tekstualna oznaka trenutnog jezika koja na klik otvara panel sa preostala dva jezika, a na mobilnom su sve tri oznake jedna ispod druge. Naslov taba prati jezik. Ruski prevodi Claude Code bez pregleda, a imena ljudi i firmi ostaju latinicom. Engleske i srpske tekstove Claude Code samo pregleda, sekciju po sekciju, prijavljuje samo greške i menja ih tek posle vlasnikovog odobrenja. Opisi slika koji danas postoje samo na engleskom ostaju samo na engleskom. Lopte se probaju u jednom canvas-u i na mobilnom, gde se na dodir same vrte dok traje skrol, a na svim uređajima na dodir prevlačenje preko 3D scena se isključuje da bi skrol radio. Svako poređenje pre i posle radi vlasnik svojim okom, bez alata za screenshot-ove. Skriveno dugme ostaje tačno kako jeste, uz ruski prevod, a kredit za 3D modele je vizuelno sakriven u HTML-u. Forma dobija honeypot, ograničenje dužine polja, zaštitu od automatizovanih browser-a i razmak od 30 sekundi između slanja, bez novog polja u mejlu, a mejlovi i dalje stižu vlasniku. Slika za deljenje linka je hero pozadina sa znakom logoa, bez teksta, uz nove ikonice, robots i sitemap, a ključne reči ostaju. Zastavice i stari fajlovi ikonica se brišu, 3D se učitava posle teksta, a na kraju plana verzija projekta prelazi na 2.0.0.

### Monday, 14.12.2026. | 19:30 — Alati i radni tok

Postavljen je radni tok: iz glavne grane je jednom napravljena razvojna grana i poslata na GitHub, a rad na ovom koraku išao je na posebnoj grani iz nje, dok produkciona grana nije dirana. Projektna dokumentacija, uputstva za rad i šablon za pull request ušli su u prvi commit. Node 24 na računaru vlasnika zadovoljava minimum, pa je u projekat upisana najniža podržana verzija Node-a, koju će koristiti i Vercel. Dodat je primer env fajla sa tri postojeće EmailJS varijable bez vrednosti, svi lokalni env fajlovi i Vercel folder su isključeni iz git-a, a provereno je da nijedan env fajl nikad nije bio commit-ovan. Uveden je Prettier sa pravilima za editor i automatskim formatiranjem pri čuvanju u VS Code-u, uz Peacock boje koje su ostale iste, a README je na kraju dobio uputstvo za razvoj na engleskom. Vlasnik je odobrio i jedno pravilo van plana: git sada svuda čuva LF krajeve linija, jer bi na Windows-u provera formatiranja inače padala posle svakog prebacivanja grane. Ceo projekat je zatim formatiran u posebnom commit-u, bez ijedne druge izmene. Provereno je da je svih 55 komentara u kodu ostalo identično, provera formatiranja i production build prolaze, a vlasnik je uporedio lokalnu verziju sa uzilight.com i sve izgleda isto. Prijavljeni propusti u zavisnostima ostaju za sledeći korak, upgrade zavisnosti.
