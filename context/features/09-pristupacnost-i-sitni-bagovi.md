# 09 — Pristupačnost, sitni bagovi i završna provera

## Pregled

Faza 2, fajl 4/4. Poslednji feature plana: popravke pristupačnosti koje se ne vide (klikabilni elementi postaju pravi `button`, `<main>`, Escape na popup-u), sitni bagovi iz audita, verzija 2.0.0 i zbirna provera celog plana. Izgled se ne menja ni za piksel; skriveno dugme ostaje tačno kako jeste.

## Zahtevi

- **`button` umesto klikabilnog elementa** — samo ako izgleda apsolutno isto kao do sada, uključujući hover, klik (aktivno stanje) i odsustvo border-a; okvir fokusa samo pri kretanju tastaturom (`:focus-visible`). Ako za neki element ne može da se postigne isti izgled → taj element ostaje kakav jeste i to se javi vlasniku:
  - `src/components/Navbar.jsx` — `div` sa `onClick` koji otvara/zatvara mobilni meni (`inline-block p-4 cursor-pointer`) → `button type="button"` sa istim klasama; `img alt="menu"` unutra ostaje
  - `src/components/parts_of_components/FeedbackCard.jsx` — „Read more" (`<a onClick>` bez `href`) → `button type="button"` sa istim klasama
  - `src/components/parts_of_components/ProjectCard.jsx` — „Read more" u oba bloka (sa tilt-om i bez) → isto; komentari u fajlu ostaju na mestu
  - „Show less" (`<a href="#…" onClick>`) je pravi link i ostaje `<a>`
- **`<main>`**: `src/components/About.jsx` — korenski `<main>` postaje `<div>` (komentar `{/* text of Overview and Introduction */}` ostaje unutra); u `src/App.jsx` nov `<main>` obuhvata `About`, `Experience`, `Tech`, `Works` i `Feedbacks`. Hero i Kontakt dele omotače sa navbar-om i footer-om (`bg-hero-pattern` i `relative z-0` sa zvezdama), pa ostaju van `<main>` — njihovo premeštanje bi promenilo raspored.
- **Kontakt popup** (`src/components/parts_of_components/ContactPopUp.jsx`): zatvara se i na Escape (isto kao klik na „OK").
- **Prazan `id`**: `src/hoc/SectionWrapper.jsx` renderuje `id` na `span.hash-span` samo kad postoji (`Tech` i `Footer` danas dobijaju `id=""`).
- **Naslov kontakt sekcije**: `src/components/Contact.jsx` — `h3` sa `styles.sectionHeadText` → `h2` sa istim klasama (kao u ostalim sekcijama).
- **Dupli import CSS-a**: `react-vertical-timeline-component/style.min.css` se uvozi i u `Experience.jsx` i u `ExpirienceCard.jsx` — ostaje samo u `Experience.jsx`.
- **Ne dira se** (odluke vlasnika): `src/components/ButtonHidden.jsx` i `HiddenPopUp.jsx` (ostaju tačno kako jesu, uključujući tekst „ButtonHidden opacity-0" i klasu `sm:bottom-[200]`); bez `prefers-reduced-motion`.
- **Verzija**: `package.json` `"version": "2.0.0"` (oznaka da je ovo prerađena verzija; nema uticaja na build ni deploy).
- **README**: proveriti da sekcija „Development" odgovara stanju posle celog plana (komande, Node, env, prevodi u `src/locales/`, test na telefonu sa `--host`).

## Napomene

- Audit (05.11.2026.): klikabilni `div`, `img` i `a` bez `href` ne rade tastaturom; `<main>` je bio samo u About sekciji; prazni `id=""`; kontakt naslov je `h3`, ostali `h2`.
- Tailwind preflight već skida border i pozadinu dugmeta, pa razlika obično nastaje samo kod `display`, `text-align` i `line-height` — proveriti svako dugme.
- `<img>` direktno u `<ul>` je rešen u 02 (izbor jezika je `<li>`); `useEffect` bez zavisnosti u `Tech.jsx` je rešen u 06.

## Odluke vlasnika (05.11.2026.)

1. `button` samo ako izgleda apsolutno isto, uključujući hover i klik, bez border-a
2. Okvir fokusa ostaje samo za tastaturu
3. Kontakt popup se zatvara i na Escape; `<main>` za sadržaj
4. Skriveno dugme ostaje tačno kako jeste; bez `prefers-reduced-motion`
5. Verzija 2.0.0 na kraju plana

## Testiranje

1. Vlasnik uporedi sa uzilight.com: hamburger dugme, „Read more" na projektima i preporukama — isti izgled, hover i klik
2. Tab kroz stranicu: meni, izbor jezika, „Read more", forma, dugme „Send" — svaki dobija okvir fokusa samo pri Tab-u; Enter/Space radi
3. Kontakt popup se zatvara na Escape
4. DevTools → Elements: nema `id=""`; postoji jedan `<main>`
5. `npm run lint`, `npm run test`, `npm run build` prolaze

## DoD plana (zbirna provera)

- [ ] `develop` postoji; `master` nije diran ni u jednom feature-u
- [ ] `npm run format:check`, `npm run lint`, `npm run test`, `npm run build` prolaze
- [ ] `npm audit --omit=dev` bez nalaza (ili prijavljen razlog za ono što je ostalo)
- [ ] Vite 8, React 19, R3F 9, drei 10; nema `react-router-dom` ni `react-tilt`
- [ ] Sav 3D i svi efekti rade na desktop-u kao na staroj verziji: računar, 13 lopti, planeta, zvezde, tilt kartica, timeline, animacije sekcija
- [ ] Na uređajima na dodir skrol radi preko svih 3D scena; potez levo-desno okreće loptu, planetu i računar; brz potez zavrti loptu i ona stane sa sličicom napred
- [ ] Tri jezika; `?lang=en|sr|ru`; izbor se pamti; `<html lang>` i naslov taba prate jezik
- [ ] `en.json`, `sr.json`, `ru.json` imaju iste ključeve (test)
- [ ] EN i SR tekstovi menjani samo uz odobrenje vlasnika
- [ ] Montserrat na sva tri jezika, bez zahteva ka Google Fonts
- [ ] Kontakt forma: uspeh, greška, honeypot, 30 s razmak, `maxLength`, nikad večito „Sending…"
- [ ] `og-image.jpg`, ikonice, `robots.txt`, `sitemap.xml`; nevažeći meta tagovi obrisani; `keywords` ostao
- [ ] CC-BY kredit u HTML-u, vizuelno sakriven
- [ ] Obrisane zastavice, stari favicon fajlovi i neiskorišćene kopije; kompresovani modeli umesto starih (ako je vlasnik odobrio)
- [ ] Postojeći komentari u kodu netaknuti
- [ ] README sekcija „Development" ažurna
- [ ] `package.json` verzija 2.0.0
- [ ] History u `current-feature.md` ima unos za svaki feature

## Reference

- @context/project-overview.md (poglavlja 4, 6, 9)
- @context/coding-standards.md (Styling, React)
- @context/features/02-i18n.md
- @context/features/06-3d.md
