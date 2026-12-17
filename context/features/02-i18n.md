# 02 — Prevodi (i18n) i izbor jezika

## Pregled

Faza 1, fajl 1/4. Ručni prevod (`useState('en')` u `App.jsx`, `language` prop kroz sve komponente, `language === 'en' ? … : …` uslovi i duplirani `*SR` nizovi) zamenjuje se sa `react-i18next`. Uvodi se pamćenje jezika, `?lang=` parametar, `<html lang>` i naslov taba po jeziku i nov izbor jezika umesto zastavica. U ovom feature-u postoje samo `en` i `sr`; ruski dolazi u 05. Postojeći engleski i srpski tekst se prenosi doslovno — ispravke su feature 03.

## Zahtevi

- **Paketi**: `i18next`, `react-i18next`, `i18next-browser-languagedetector` (aktuelne verzije).
- **`src/i18n/index.js`** (novo), uvozi se u `src/main.jsx` pre `App`:
  - resursi su uvezeni direktno (bez HTTP backend-a): `src/locales/en.json`, `src/locales/sr.json`
  - `supportedLngs: ['en', 'sr']` (u 05 i `'ru'`), `fallbackLng: 'en'`, `lowerCaseLng: true`, `interpolation: { escapeValue: false }`
  - detektor: `order: ['querystring', 'localStorage']`, `lookupQuerystring: 'lang'`, `lookupLocalStorage: 'uzilight-lang'`, `caches: ['localStorage']` — jezik browser-a se ne čita; bez parametra i bez zapamćenog izbora jezik je engleski
  - nepoznata vrednost u `?lang=` se ignoriše; `?lang=` ostaje u adresi
  - na `languageChanged` (i odmah posle inicijalizacije): `document.documentElement.lang` = kod jezika (`en`, `sr`), `document.title` = `t('meta.title')`
- **Prevodi** — `src/locales/en.json` i `src/locales/sr.json` (novo), isti ključevi, grupisani po sekcijama (`meta`, `language`, `nav`, `hero`, `about`, `services`, `experience`, `projects`, `testimonials`, `contact`, `footer`, `hidden`, `common`):
  - sav tekst koji danas postoji na dva jezika prenosi se doslovno, znak po znak, uključujući greške (npr. „Somthing went wrong", „Novembar 2014", tag „lighting" kod RTS-a na srpskom, „nezamjenjiv") — ispravke idu tek kroz 03
  - izvori: `src/allText/navLinks.js`, `services.js`, `experiences.js`, `projects.js`, `testimonials.js` i komponente `Hero.jsx`, `About.jsx`, `Experience.jsx`, `Works.jsx`, `Feedbacks.jsx`, `FeedbackCard.jsx`, `ProjectCard.jsx`, `Contact.jsx`, `Footer.jsx`, `HiddenPopUp.jsx`, `Navbar.jsx`
  - tagovi projekata se prevode po projektu (ne preko zajedničkog rečnika tagova), da bi se zadržao doslovan sadašnji tekst
  - `meta.title`: `en` = sadašnji `<title>` iz `index.html` („Uzelac Light | Professional service for movies, TV shows and concerts"); `sr` = nov tekst — Claude Code predloži srpski naslov i čeka odobrenje vlasnika pre upisa
  - `language`: `en` „Change language", `sr` „Promeni jezik" (aria-label dugmeta); nazivi „English", „Srpski" (u 05 i „Русский") — svaki naziv je isti u svim jezicima jer je na svom jeziku
  - tekst koji danas postoji samo na engleskom (npr. `alt` „Uzelac Light logo", „Uzelac Light Dance Arena", „Uzelac Light project link", `alt="menu"`, `title` lopti „Uzelac Light {naziv}", tekst „ButtonHidden opacity-0") ostaje u kodu kakav jeste i ne ide u prevode
  - Footer: engleska i srpska verzija se razlikuju u tekstu, `aria-label` i `title` atributima — jedna komponenta sa `<Trans>` i doslovnim tekstovima oba jezika
- **Podaci** — nizovi u `src/allText/` zadržavaju samo ne-tekstualna polja i dobijaju stabilan `id` (npr. projekti `belgradeTower`, `whiteSensation`, `expoDubai`, `belgradeArena`, `musicAwards`, `radioMileva`, `rts`); `*SR` nizovi se brišu kad im tekstovi pređu u `sr.json`. `technologies.js` ostaje kakav jeste (nazivi su samo na engleskom, u `title`/`alt`).
- **Komponente**: `language` i `setLanguage` props se uklanjaju (`App.jsx`, `SectionWrapper.jsx` i sve sekcije); tekst se čita preko `useTranslation()`. Redosled, klase i struktura JSX-a ostaju isti. Postojeći komentari ostaju na svom mestu.
- **Navbar** (`src/components/Navbar.jsx`):
  - četiri kopije liste (desktop/mobilni × en/sr) postaju dve (desktop i mobilni), sa tekstom iz prevoda; aktivni link se pamti po `link.id` umesto po prevedenom nazivu
  - link „Kontakt" na desktop-u dobija klase engleske verzije na svim jezicima: `bg-purpleBtn rounded-2xl px-5 py-2 hover:bg-readMore transition-colors duration-300` (danas srpski ima `bg-[#915eff]` bez hover-a)
  - zastavice (`<img>` sa `iconSr`/`iconEn` u `<ul>`) se uklanjaju; na njihovo mesto dolazi izbor jezika kao `<li>` (ispravlja i `<img>` direktno u `<ul>`)
- **Izbor jezika — desktop** (nova komponenta, npr. `src/components/parts_of_components/LanguageSwitcher.jsx`):
  - `button type="button"` sa tekstom trenutnog koda velikim slovima („EN" / „SR"), bez strelice i bez ikakve druge oznake; klase kao linkovi menija: `text-link hover:text-white text-[18px] font-medium cursor-pointer`; `aria-label` iz `language.change`, `aria-expanded`, `aria-haspopup="true"`
  - klik otvara panel ispod dugmeta: `absolute`, `bg-primary`, `rounded-xl`, `py-2`, senka ista kao navbar (`rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.05) 0px 4px 6px -2px`), centriran ispod dugmeta, iznad ostatka stranice (`z-20` ili više, kao navbar)
  - u panelu su preostali jezici jedan ispod drugog (bez trenutnog), kao `button` sa klasama `block w-full px-5 py-2 text-link hover:text-white text-[18px] font-medium`, atributom `lang` i `aria-label` = pun naziv („English" / „Srpski")
  - izbor jezika: `i18n.changeLanguage(kod)` i zatvaranje panela; panel se zatvara i klikom van njega i na Escape; Tab i Enter rade
  - dugmad izgledaju apsolutno isto kao tekst linka, bez border-a i pozadine na hover-u i kliku; okvir fokusa samo pri kretanju tastaturom
- **Izbor jezika — mobilni** (hamburger meni u `Navbar.jsx`): na dnu liste, gde je bila zastavica, sve oznake jedna ispod druge („EN", „SR"); aktivna `text-white`, ostale `text-secondary` sa `hover:text-white`, `text-[18px] font-medium`; klik menja jezik i zatvara meni (`setToggle(false)`), kao danas klik na zastavicu.
- **Brisanje** (odluka vlasnika): `src/assets/flags/iconEn.png` i `src/assets/flags/iconSr.png` i njihovi izvozi iz `src/assets/forImages.js`.
- **`.onMobile`, `ButtonHidden.jsx`**: ne menjaju se (osim uklanjanja `language` prop-a koji `ButtonHidden` prosleđuje u `HiddenPopUp`).

## Napomene

- Audit (05.11.2026.): mobilni meni postavlja `setLanguage('srb')` (`Navbar.jsx`, oko linije 154), pa `<html lang>` dobija nevažeći kod; desktop postavlja `'sr'`. Jezik se ne pamti posle refresh-a. Zbog dupliranja su se razišli hover na „Kontakt", meseci u datumima i tag RTS-a.
- `react-i18next` je izabran jer projekat ostaje Vite SPA (next-intl radi samo u Next.js-u) — odluka vlasnika.
- Ruski se ne prikazuje u izboru jezika dok ne postoji kompletan `ru.json` (feature 05), da na `develop`-u ne bi bilo polupraznog jezika.
- `title` tooltip na zastavicama („Prevedi na srpski" / „Translation into English") nestaje zajedno sa zastavicama.
- Ovaj feature NE ispravlja tekstove (03), ne menja font (04) i ne dodaje ruski (05).
- Ako prenos u prevode traži premeštanje koda uz koji stoji komentar (npr. `{/* list of links on page */}` u `Navbar.jsx`) → komentar ostaje iznad odgovarajućeg bloka; ako to nije moguće, pitati.

## Odluke vlasnika (05.11.2026.)

1. Ostaje Vite; prevod preko `react-i18next`; jedan URL
2. Pri prvom ulasku engleski; izbor se pamti; `?lang=sr` (i `?lang=en`, od 05 `?lang=ru`) odmah otvara taj jezik
3. Desktop: samo oznaka trenutnog jezika, bez strelice; na klik panel sa preostala dva jezika jedan ispod drugog; zatvaranje posle izbora, klikom van i na Escape
4. Panel u boji navbar-a, sa istom senkom i zaobljenim ivicama, stavke u stilu linkova, bele na hover
5. Mobilni: sve oznake jedna ispod druge, aktivna bela, ostale `text-secondary`; posle izbora meni se zatvara
6. Naslov taba prati jezik; srpski naslov odobrava vlasnik
7. `aria-label`: „Change language" / „Promeni jezik"; stavke „English", „Srpski"
8. Tekstovi koji su danas samo na engleskom ostaju samo na engleskom
9. „Kontakt" dobija hover na svim jezicima
10. Zastavice se brišu

## Testiranje

1. Vitest: `src/locales/locales.test.js` (novo) — `en.json` i `sr.json` imaju isti skup ključeva (rekurzivno, uključujući dužine nizova); nijedna vrednost nije prazan string
2. Prazan `localStorage`, `http://localhost:5173/` → engleski; izbor SR → sve sekcije na srpskom, `<html lang="sr">`, naslov taba srpski; refresh → i dalje srpski
3. `?lang=en` posle zapamćenog SR → engleski i to se pamti; `?lang=xx` → ništa se ne menja
4. Svaki tekst se poredi sa uzilight.com u oba jezika: isti tekst, isti raspored (vlasnik prolazi sekciju po sekciju)
5. Desktop panel: otvara se na klik, zatvara posle izbora, klikom van i na Escape; Tab do „EN", Enter otvara, Tab do stavke, Enter menja jezik; bez border-a na hover-u i kliku
6. Mobilni (375 px): oznake na dnu menija, aktivna bela, klik menja jezik i zatvara meni
7. „Kontakt" ima hover na oba jezika
8. `npm run lint`, `npm run test`, `npm run build` prolaze

## Reference

- @context/project-overview.md (poglavlja 6, 7, 8)
- @context/coding-standards.md (Prevodi, Naming)
- @context/features/01-upgrade-zavisnosti-done.md
- https://react.i18next.com · https://github.com/i18next/i18next-browser-languageDetector (proveriti aktuelne verzije)
