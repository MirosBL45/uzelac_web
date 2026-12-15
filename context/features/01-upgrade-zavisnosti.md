# 01 — Upgrade zavisnosti

## Pregled

Faza 0, fajl 2/2. Sve zavisnosti prelaze na aktuelne verzije: Vite 8, React 19, React Three Fiber 9 + drei 10 + three, framer-motion 14, `@emailjs/browser` 5, `react-vertical-timeline-component` 4, ESLint 10 sa flat config-om. `react-tilt` (podržava samo React 18) menja se sa `react-parallax-tilt`, a `react-router-dom` izlazi. Uvodi se Vitest. Izgled i ponašanje sajta ostaju potpuno isti — ovo je samo zamena „ispod haube". Sav kod od feature-a 02 piše se za ove verzije.

## Zahtevi

- **Redosled** (posle svakog koraka `npm run build` i `npm run dev`, pa vlasnik uporedi sa uzilight.com; poseban commit po koraku):
  1. Vite 8 + `@vitejs/plugin-react` 6 + `tailwindcss` 3.4.19 + `postcss` + `autoprefixer` (Tailwind ostaje 3 — radi kao PostCSS plugin; ako Vite 8 sa njim ne radi, stati i pitati vlasnika pre bilo kakvog prelaska na Tailwind 4)
  2. `react` i `react-dom` 19 (u opsegu koji traži `@react-three/fiber`: `>=19 <19.4`), `@react-three/fiber` 9, `@react-three/drei` 10, `three` (aktuelni), `maath` (aktuelni). Import u `src/components/canvas/Stars.jsx` (`maath/random/dist/maath-random.esm`) uskladiti sa novom verzijom paketa (npr. `maath/random`)
  3. `framer-motion` 14 (paket i import `from 'framer-motion'` ostaju), `react-vertical-timeline-component` 4, `@emailjs/browser` 5, zamena tilt-a, uklanjanje router-a
  4. ESLint 10 flat config
  5. Vitest i prvi testovi
- **Tilt** — `react-tilt` se uklanja, uvodi se `react-parallax-tilt` sa vrednostima koje daju potpuno isti efekat kao danas:
  - `src/components/parts_of_components/ProjectCard.jsx` (blok „tilting for bigger screens"): danas `options={{ max: 45, scale: 1, speed: 450 }}` + podrazumevano `perspective 1000`, `easing cubic-bezier(.03,.98,.52,.99)`, `reset true`
  - `src/components/parts_of_components/ServiceCard.jsx`: `Tilt` danas radi sa podrazumevanim vrednostima react-tilt-a — `max 35`, `scale 1.1`, `speed 1000`, `perspective 1000`, isti easing, `reset true` (prop `options` je stavljen na unutrašnji `div` i ne utiče na tilt; taj neispravan prop se sklanja sa `div`-a, a tilt dobija navedene podrazumevane vrednosti — vidljivo ponašanje se ne menja)
  - `react-parallax-tilt` ne sme da doda ništa čega danas nema (glare, gyroscope, nagib na dodir prstom). Ako se na telefonu ili desktop-u ponaša drugačije od sadašnjeg i to ne može da se podesi props-ima, napisati mali sopstveni hook koji ponavlja matematiku react-tilt-a (vanilla-tilt: `max`, `perspective`, `scale`, `speed`, `easing`, `reset`) — bez nove biblioteke. Pre toga pitati vlasnika.
- **Router** — `react-router-dom` se uklanja:
  - `src/App.jsx`: `<BrowserRouter>` omotač se uklanja, sadržaj ostaje isti
  - `src/components/Navbar.jsx`: `<Link to={'/'}>` za logo postaje `<a href="/">` sa istim klasama; `onClick` radi `e.preventDefault()`, `setActive('')` i `window.scrollTo(0, 0)` — kao danas, bez reload-a
- **EmailJS 5** — samo promena API-ja, bez promene ponašanja (ponašanje forme menja feature 07): poziv u `src/components/Contact.jsx` prelazi na oblik `emailjs.sendForm(SERVICE_BASE, TEMPLATE_BASE, formRef.current, { publicKey: PUBLIC_BASE })`. Proveriti README paketa za instaliranu verziju.
- **Timeline 4**: proveriti changelog i putanju CSS-a (`react-vertical-timeline-component/style.min.css`, importuje se u `Experience.jsx` i `ExpirienceCard.jsx`). Ako izgled timeline-a nije isti i ne može da se vrati, ostaje 3.6.0 (nema ograničenje za React verziju) — reći vlasniku.
- **ESLint 10**:
  - `.eslintrc.cjs` se briše (ESLint 10 ne podržava stari format), nov je `eslint.config.js` (novo)
  - konfiguracija po uzoru na aktuelni zvanični Vite React šablon (`create-vite`, template `react`): `@eslint/js`, `globals`, `eslint-plugin-react-hooks` 7, `eslint-plugin-react-refresh` 0.5. `eslint-plugin-react` se ne uvodi — njegova poslednja verzija (7.37.5) podržava ESLint najviše do 9.7, a njegove prijave (`prop-types`, R3F props kao `no-unknown-property`) su ionako bile lažne ili nepotrebne za React 19
  - `ignores`: `dist`, `public`, `context`, `.claude`; za `*.config.js` uključiti Node `globals` (zbog `module.exports` u `tailwind.config.js`)
  - skripta `"lint": "eslint ."`
  - popraviti sve preostale stvarne prijave bez promene ponašanja (npr. `target="_blank"` linkovi dobijaju `rel="noopener noreferrer"` — `ProjectCard.jsx` ×2, `Footer.jsx` ×4; `"` u `FeedbackCard.jsx` ostaje isti znak na ekranu). Postojeće komentare ne dirati; ako prijava pada na zakomentarisan kod — ostaviti i pitati
- **Vitest**: `vitest` kao devDependency; skripte `"test": "vitest run"` i `"test:watch": "vitest"`; `vitest.config.js` (novo) koji preko `mergeConfig` koristi `vite.config.js` (zbog JSX transformacije iz `@vitejs/plugin-react`) i `test: { environment: 'node' }`. Prvi test: `src/utils/functions.test.jsx` (novo) za postojeću `splitContent` (kratak tekst bez prelamanja; tekst preko 300 znakova dobija dva `<br>` između delova; poslednja rečenica bez dodate „. ") — bez menjanja same funkcije.
- **`@types/react`, `@types/react-dom`**: na 19 (koristi ih samo editor za IntelliSense).
- **README** (sekcija „Development"): dopuniti `npm run lint`, `npm run test`, `npm run test:watch`.
- **Rezultat**: `npm audit --omit=dev` bez nalaza (ako nešto ostane bez ispravke, prijaviti vlasniku sa nazivom paketa i razlogom).

## Napomene

- Audit (05.11.2026.): `npm audit` je prijavio 30 nalaza (1 low, 10 moderate, 19 high), od toga 10 u produkcionim paketima (`react-router-dom`, `@react-three/drei` i njihove zavisnosti); Vite 4 je van podrške; `react-tilt` 1.0.2 (poslednje izdanje 2023.) dozvoljava samo React `^18.2.0`; `npm run lint` pada sa 99 problema (85 errors, 14 warnings), uglavnom `prop-types` i lažne prijave za R3F props.
- `react-router-dom` je služio samo za klik na logo; ponašanje se ne menja.
- Svaka vizuelna razlika posle upgrade-a se prijavljuje vlasniku sa tačnim opisom gde da pogleda; ako ne može da se otkloni, ta biblioteka ostaje na staroj verziji gde je to moguće sa React-om 19 (odluka vlasnika).
- Vite 8 menja CommonJS interop i ukida `build.rollupOptions.output.manualChunks` — projekat ih ne koristi, ali proveriti upozorenja u build-u.
- Ovaj feature NE uvodi prevode (02), font (04), izmene 3D-a (06) ni nove zaštite forme (07).
- Postojeći komentari u `Navbar.jsx`, `ProjectCard.jsx`, `Computers.jsx` i `Ball.jsx` ostaju na mestu.

## Odluke vlasnika (05.11.2026.)

1. Sve zavisnosti na aktuelne verzije (opcija „sve na aktuelno")
2. `react-router-dom` izlazi
3. Tailwind ostaje 3, osim ako mora 4
4. Pravilo vizuelne jednakosti: svaka razlika se prijavljuje; ako ne može da se otkloni, biblioteka ostaje na staroj verziji
5. ESLint 10 sa flat config-om

## Testiranje

1. Vitest: `splitContent` (kratak tekst, tekst preko 300 znakova, poslednja rečenica)
2. Vlasnik uporedi lokalno (`npm run dev`) sa uzilight.com na 375, 768 i 1440 px: hero sa 3D računarom (i slika na mobilnom), kartice usluga i projekata — nagib i brzina vraćanja na hover, timeline, 13 lopti (okretanje prevlačenjem), planeta, zvezde, animacije sekcija pri skrolu, mobilni meni, klik na logo vraća na vrh bez reload-a
3. Slanje kontakt forme i dalje radi (mejl stiže vlasniku)
4. `npm ls react-router-dom react-tilt` ne pokazuje ništa; `npm audit --omit=dev` bez nalaza
5. `npm run lint`, `npm run test`, `npm run build` prolaze

## Reference

- @context/project-overview.md (poglavlja 3, 9, 10)
- @context/coding-standards.md (Vite, 3D, Testing)
- @context/features/00-alati-i-radni-tok-done.md
- https://vite.dev/guide/migration · https://r3f.docs.pmnd.rs (v9 migration) · drei v10 changelog · README `react-parallax-tilt` · README `@emailjs/browser` · https://eslint.org/docs/latest/use/configure/ (proveriti aktuelne verzije)
