# Coding Standards

## JavaScript

- Projekat ostaje JavaScript — ne uvoditi TypeScript ni `.ts`/`.tsx` fajlove
- ES modules (`import`/`export`) svuda (`"type": "module"` u `package.json`); `tailwind.config.js` ostaje sa `module.exports` kakav jeste (Tailwind ga učitava sam)
- Use `const`/`let`, never `var` in new code
- JSDoc je dozvoljen gde pomaže razumevanju (npr. oblik objekta koji funkcija vraća), nije obavezan

## React

- Functional components only (no class components)
- Use hooks for state and side effects
- Keep components focused - one job per component
- Extract reusable logic into custom hooks
- DRY: Extract reusable code into smaller components when you can
- Try keep components smaller than 150, max 200 lines. When not sure ask me. You shouldn't force it, but rather tear it where it makes sense
- Postojeće velike komponente se ne razbijaju same od sebe; nova funkcionalnost ide u nove, posebne komponente. Ako izdvajanje postojećeg koda znači premeštanje komentara → pitati
- Postojeće velike komponente: `src/components/parts_of_components/ProjectCard.jsx` (156 linija, dva bloka — sa tilt-om i bez — ostaju kao dva bloka); `src/components/Navbar.jsx` (120) je posle feature-a 02 ispod granice od 150 linija; `src/components/Contact.jsx` posle feature-a 07 ima 157 linija
- Sekcije se omotavaju postojećim HOC-om `SectionWrapper` iz `src/hoc/` (animacija pri skrolu i `id` za sidro u meniju)

## Vite (SPA)

- Vite + React, jedna stranica, bez server rendering-a i bez sopstvenog servera; sve se izvršava u browser-u
- Env varijable samo kroz `import.meta.env.VITE_*` — sve pod `VITE_` završava u JavaScript-u koji dobija posetilac
- Slike iz `src/assets/` se importuju (Vite dodaje hash u ime); fajlovi iz `public/` se referišu apsolutnom putanjom (`/desktop_pc/...`)
- Teške delove (3D) učitavati lazy (`React.lazy` + `Suspense`), da tekst i meni ne čekaju three.js (od feature-a 06)
- `react-router-dom` se uklanja u feature-u 01; navigacija na stranici ide preko sidara (`#about`, `#work`, `#projects`, `#feedbacks`, `#contact`)

## Prevodi (i18n, od feature-a 02)

- `i18next` + `react-i18next` + `i18next-browser-languagedetector`; inicijalizacija u `src/i18n/index.js`, uvozi se u `src/main.jsx`
- Prevodi su u `src/locales/en.json`, `src/locales/sr.json`, `src/locales/ru.json` (ru od feature-a 05) — svi fajlovi imaju iste ključeve
- Sav vidljivi tekst, `title`, `alt`, `aria-label` i `placeholder` koji danas postoje na više jezika idu kroz `t()` (ili `<Trans>` kad tekst ima linkove u sebi). Ono što danas postoji samo na engleskom ostaje samo na engleskom (odluka vlasnika)
- Nizovi sa podacima (`src/allText/`) zadržavaju samo ne-tekstualna polja (slike, boje tagova, linkovi, `id`); tekstovi su u `src/locales/`
- Postojeći engleski i srpski tekst se prenosi doslovno, znak po znak (uključujući greške) — ispravke idu tek kroz pregled u feature-u 03, uz odobrenje vlasnika
- Ruski prevod: iz engleske verzije; imena ljudi, firmi, brendova, mesta održavanja, događaja i emisija ostaju latinicom tačno kako su u engleskoj verziji; opšte reči oko njih se prevode
- Nov ključ se uvek dodaje u sve jezike odjednom; test proverava da svi jezici imaju iste ključeve

## Validacija

- Projekat nema sopstveni server: kontakt forma šalje direktno na EmailJS iz browser-a
- Validacija u browser-u: HTML atributi (`required`, `type="email"`, `maxLength`) + čiste funkcije u `src/utils/` (od feature-a 07), pokrivene testovima
- Bez nove biblioteke za validaciju

## Images

- Obične `<img>` oznake (nema `next/image`); slike iz `src/assets/` preko importa (sve su izvezene iz `src/assets/forImages.js`)
- Novi fajlovi slika: WebP gde je moguće
- `alt` i `title` atributi: postojeći obrazac „Uzelac Light …" ostaje. Gde danas postoje na dva jezika — prevode se (i na ruski); gde su samo na engleskom — ostaju samo na engleskom

## Links

- Unutrašnja navigacija: sidra na istoj stranici (`<a href="#id">`)
- Logo vraća na vrh stranice (`window.scrollTo(0, 0)`), bez reload-a
- External links (different domain) — use `target="_blank" rel="noopener noreferrer"`
- `mailto:` linkovi ostaju kakvi jesu

## 3D (React Three Fiber)

- `three` + `@react-three/fiber` + `@react-three/drei` + `maath`; komponente su u `src/components/canvas/` (`Computers.jsx`, `Ball.jsx`, `Earth.jsx`, `Stars.jsx`), loader u `src/components/Loader.jsx`
- **Sve 3D scene i svi efekti ostaju** (odluka vlasnika). Izmene su dozvoljene samo ako izgled i ponašanje ostanu isti; vlasnik poredi i odobrava
- `frameloop="demand"` ostaje gde je i sada: lopta i računar se iscrtavaju samo kad ima razloga (prevlačenje, skrol, promena veličine) — to je deo sadašnjeg izgleda (lopte ne lebde same dok se ništa ne dešava)
- Modeli u `public/`: kompresija samo sa Meshopt (dekoder dolazi uz three/drei, bez CDN-a) i WebP teksturama, bez pojednostavljivanja geometrije; Draco se ne koristi (traži dekoder sa Google CDN-a). Učitavaju se hook-om `useModel`; kad se model zameni, u `src/utils/models.js` se upisuje nova veličina fajla (test javlja ako se ne poklapa)
- Uređaji na dodir (od feature-a 06): scena koja se prevlači koristi `SceneControls` umesto drei `OrbitControls`, da bi skrol stranice radio i preko nje; ponašanje po poglavlju 9 u project-overview.md. Hook `useIsTouchDevice` (`(hover: none) and (pointer: coarse)`) služi za razlike između dodira i miša
- Licence modela (`public/desktop_pc/license.txt`, `public/planet/license.txt`) ostaju u repou

## Styling — Tailwind CSS 3.4

- Tailwind 3.4 kao PostCSS plugin (`postcss.config.js`, `tailwind.config.js`); ne prelazi se na Tailwind 4 osim ako Vite 8 to ne iznudi (tada pitati vlasnika)
- Boje samo iz `theme.extend.colors` u `tailwind.config.js` (`primary`, `secondary`, `tertiary`, `readMore`, `description`, `purpleBtn`, `link`, `black-100`, `black-200`, `white-100`) — ne nove sirove vrednosti u novom kodu
- Zajedničke klase za tekst i razmake su u `src/styles.js` (`styles.sectionHeadText`, `styles.padding`…) — koristiti njih
- Posebne klase (gradijenti, `hash-span`, `canvas-loader`, `.onMobile`) su u `src/index.css`
- No inline styles in new code (postojeći inline stilovi — senka navbar-a, `VerticalTimelineElement` stilovi, `Loader` — ostaju)
- Pretvaranje elementa u `button`: izgled mora biti apsolutno isti, uključujući hover, klik i aktivno stanje (Tailwind preflight već skida border i pozadinu dugmeta). Okvir fokusa ostaje samo za kretanje tastaturom (`:focus-visible`, podrazumevano ponašanje browser-a)

## File Organization

- Ulaz: `index.html` → `src/main.jsx` → `src/App.jsx`
- Sekcije stranice: `src/components/` (`Navbar`, `Hero`, `About`, `Experience`, `Tech`, `Works`, `Feedbacks`, `Contact`, `Footer`, `ButtonHidden`), izvoz kroz `src/components/index.js`
- Delovi sekcija (kartice, popup-ovi): `src/components/parts_of_components/`
- 3D: `src/components/canvas/`
- HOC: `src/hoc/SectionWrapper.jsx`
- Podaci sajta (bez tekstova od feature-a 02): `src/allText/`
- Prevodi: `src/locales/` (od feature-a 02); i18n podešavanje: `src/i18n/` (od feature-a 02)
- Utility funkcije: `src/utils/` (`functions.jsx`, `motion.js`, `constants.js`, nove čiste funkcije)
- Custom hooks: `src/hooks/` (nov folder, od feature-a 06)
- Statični fajlovi (modeli, ikonice, `robots.txt`, `sitemap.xml`, OG slika): `public/`

## Naming

- Component files: PascalCase.jsx, ime fajla = ime komponente; postojeća imena ostaju (i `ExpirienceCard.jsx` i folder `parts_of_components`)
- Non-component files: camelCase.js, kao postojeći (`forImages.js`, `navLinks.js`, `motion.js`)
- Prevodi: kod jezika kao ime fajla (`en.json`, `sr.json`, `ru.json`); ključevi camelCase, grupisani po sekcijama (`nav`, `hero`, `about`, `experience`, `projects`, `testimonials`, `contact`, `footer`, `hidden`, `meta`, `language`)
- Functions and variables: camelCase
- Constants: SCREAMING_SNAKE_CASE za nove konstante (postojeće `SERVICE_BASE`, `TEMPLATE_BASE`, `PUBLIC_BASE` ostaju)
- Hooks: `useIme.js`
- Test files: `ime.test.js` (ili `.test.jsx`) pored fajla koji testiraju

## Data Fetching

- Nema fetch-ovanja podataka: sav sadržaj je u repou (`src/allText/`, `src/locales/`)
- Jedini mrežni poziv je slanje kontakt forme preko `@emailjs/browser` — uspeh se prikazuje tek kad EmailJS vrati uspeh

## Error Handling

- U UI-ju poruke za korisnika kroz postojeći obrazac (`ContactPopUp`)
- Greška nikad ne sme da ostavi UI u stanju čekanja (npr. dugme zauvek na „Sending…")
- Bez `console.log` u produkciji; za greške `console.error` samo kad je `import.meta.env.DEV`

## Testing

- Vitest for unit tests (utilities, validation, permissions, server logic — not components) — od feature-a 01
- Test files live next to source files: `ime.test.js`
- Run tests: `npm run test` (single run) or `npm run test:watch` (watch mode)
- Use `vi.mock()` for external dependencies (EmailJS)
- Use `vi.useFakeTimers()` for time-dependent logic
- Logika koja treba da se testira izvlači se iz komponenti u čiste funkcije u `src/utils/`

## Formatting

- Prettier (od feature-a 00), konfiguracija u `.prettierrc`; `.editorconfig` za editor
- `public/`, `context/`, `.claude/`, `dist/` i `package-lock.json` su u `.prettierignore`
- Posle formatirajućeg commit-a iz 00 svaki feature formatira samo ono što menja

## Code Quality

- Ne dirati postojeće komentare (ni tekst, ni mesto) bez odobrenja vlasnika
- No new commented-out code; postojeći zakomentarisani kod ostaje (npr. `// color="#915eff"` u `Ball.jsx`, `{/* <pointLight intensity={0} /> */}` u `Computers.jsx`)
- No unused imports or variables in new code
- Keep functions under 50 lines when possible

## Documentation

- Whenever you add something that changes how the project is developed or maintained (new commands, scripts, setup steps, infrastructure, deployment process, database workflow, authentication, etc.), consider whether the `README.md` should also be updated.

- The goal is to keep the `README.md` as the single source of truth for developer onboarding and project setup.
- Nova sekcija README-a je na engleskom i ide na kraj; postojeći tekst README-a ostaje
