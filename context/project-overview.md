# uzelac_web — prezentacioni sajt Uzelac Light (uzilight.com)

Ovaj dokument je centralni izvor istine za arhitekturu, konvencije i pravila projekta. Feature fajlovi u `context/features/` referišu poglavlja odavde umesto da ih ponavljaju. Za IZGLED je izvor istine postojeći sajt (uzilight.com, grana `master`): ništa se vizuelno ne menja ako to feature fajl izričito ne traži, a sav 3D i svi efekti ostaju.

## 1. O projektu i cilj

Jednostrani prezentacioni sajt za Uzelca — majstora za svetlo, laser i vizuelne efekte na koncertima, festivalima, TV i filmskim produkcijama (mala firma u kojoj je on glavni, sa saradnicima). Sekcije: hero, uvod sa uslugama, radno iskustvo, ikonice opreme, projekti, preporuke, kontakt forma.

Posao u tom svetu dolazi skoro isključivo preko preporuka kolega, ne preko pretrage. Sajt služi da onaj ko dobije preporuku otvori stranicu, vidi radove i, ako mu je lakše, prebaci na srpski ili ruski. Zato je cilj sređivanja: pristojan, uredan i brz sajt, uz što manje komplikovanja. SEO nije prioritet, ali je bitno kako link izgleda kad se podeli u porukama (Viber, WhatsApp).

Vlasnik (Miroslav, frontend developer) je sajt napravio ručno od jula 2023. do septembra 2024, kao realan rad za svoj programerski portfolio, uz Uzelčevu saglasnost. Od novembra 2026. se sređuje feature po feature, po planu iz poglavlja 14.

## 2. Vlasnik i kontekst

- Vlasnik repoa i razvoja: Miroslav Jović (MirosBL45); sajt je za Uzelca (Uzelac Light)
- Domen: uzilight.com (Vercel, povezan domen)
- Jezici sajta: engleski (podrazumevan), srpski latinica, ruski (od feature-a 05)
- Kontakt forma šalje mejlove vlasniku repoa (on je primalac u EmailJS template-u)
- Google Search Console verifikacija postoji (`google-site-verification` u `index.html`) i ostaje
- Footer sadrži vlasnikov potpis i linkove (miroslavjovic.com, email, GitHub) — ostaju
- Repo je javan na GitHub-u (MirosBL45/uzelac_web)

## 3. Tehnologije

| Sloj | Izbor |
|---|---|
| Build alat | Vite 4.5.1 → Vite 8 (feature 01) |
| UI | React 18.2.0 → React 19 (01; `@react-three/fiber` 9 traži `>=19 <19.4`) |
| Jezik | JavaScript (ostaje, bez TypeScript-a) |
| Stilovi | Tailwind CSS 3.4.1 → 3.4.19 (01), PostCSS + autoprefixer; `src/index.css`, `src/styles.js` |
| 3D | three 0.155.0, @react-three/fiber 8.15.13, @react-three/drei 9.93.0, maath 0.7.0 → three 0.187, fiber 9, drei 10, maath 0.10 (01) |
| Animacije i efekti | framer-motion 10.18.0 → 14 (01); react-tilt 1.0.2 → react-parallax-tilt sa istim vrednostima (01); react-vertical-timeline-component 3.6.0 → 4 (01, rezervno ostaje 3.6) |
| Routing | react-router-dom 6.21.2 → uklanja se (01) |
| Email | @emailjs/browser 3.12.1 → 5 (01; zaštite u 07) |
| Prevodi | — → i18next, react-i18next, i18next-browser-languagedetector (02) |
| Font | Poppins preko Google Fonts `@import` → Montserrat Variable preko `@fontsource-variable/montserrat` (04) |
| Lint | ESLint 8.56 (`.eslintrc.cjs`) → ESLint 10 flat config (01) |
| Testovi | Vitest (od feature-a 01 — aktuelni Vitest traži Vite ≥6.4) |
| Format | Prettier + `.editorconfig` (od feature-a 00) |
| Deploy | Vercel: `master` = Production, ostale grane = Preview |
| Package manager | npm; Node `>=22.12.0` u `engines` (od 00; Vite 8 traži `^20.19` ili `>=22.12`, a Vercel prati `engines`) |

Pre implementacije svakog sloja proveriti aktuelnu dokumentaciju (verzije se menjaju).

## 4. Principi implementacije

1. **Feature po feature** — ne gradi se ništa što nije eksplicitno traženo u toj sesiji
2. Postojeći izgled je izvor istine; vizuelne izmene samo kad ih feature traži
3. Sav 3D i svi efekti ostaju (računar, planeta, zvezde, 13 lopti, tilt kartice, animacije pri skrolu); izmene samo ako izgled i ponašanje ostanu isti
4. Vizuelnu jednakost proverava vlasnik: Claude Code kaže tačno šta i gde da uporedi (uzilight.com i lokalna verzija, širine 375, 768 i 1440 px); bez Playwright-a
5. Ne dirati postojeće komentare u kodu; ako izmena traži brisanje ili premeštanje koda uz koji stoji komentar → pitati vlasnika
6. Engleski i srpski tekstovi se menjaju samo uz odobrenje vlasnika; ruski piše Claude Code
7. Env vrednosti nikad u kodu; imena postojećih env varijabli se ne menjaju
8. Testovi za svu logiku koja može da se testira (prevodi, kontakt forma, matematika vrćenja lopti, utility funkcije)
9. Jednokratni alati preko `npx` / `npm install --no-save`, ne u `package.json`
10. Posle svakog feature-a `npm run build` mora proći (od 01 i `npm run test` i `npm run lint`)

## 5. Struktura foldera

```
index.html                  # ulaz; sav <head> (title, meta, OG, ikonice)
public/
  desktop_pc/               # 3D model računara (scene.glb, 6,2 MB) + license.txt
  planet/                   # 3D model planete (scene.glb, 0,8 MB) + license.txt
  favicon.ico, favicon.svg, apple-touch-icon.png   # ikonice (od 08)
  og-image.jpg              # slika za deljenje linka, 1200×630 (od 08)
  robots.txt, sitemap.xml   # od 08
src/
  main.jsx, App.jsx         # ulaz i raspored sekcija
  index.css                 # Tailwind direktive, font, gradijenti, loader, .onMobile
  styles.js                 # zajedničke Tailwind klase
  allText/                  # podaci sajta (od 02 bez tekstova): navLinks, services, experiences, technologies, projects, testimonials
  assets/                   # slike; forImages.js izvozi sve; flags/ (briše se u 02)
  components/               # sekcije; canvas/ (3D); parts_of_components/ (kartice, popup-ovi)
  hoc/SectionWrapper.jsx    # omotač sekcije: animacija pri skrolu + id sidra
  utils/                    # functions.jsx (splitContent), motion.js (framer varijante), constants.js (EmailJS env)
  i18n/, locales/           # od feature-a 02
  hooks/                    # od feature-a 06
context/                    # ova dokumentacija
```

## 6. Sekcije stranice

Sajt je jedna stranica (`/`), bez ruta. Redosled u `src/App.jsx`:

| Sekcija | Komponenta | Sidro | Napomena |
|---|---|---|---|
| Meni | `Navbar.jsx` + `LanguageSwitcher.jsx` | — | fiksiran gore; desktop lista od 900 px (od 900 do 960 px razmak 30 px, od 960 px `gap-10`), ispod 900 px mobilni hamburger meni; izbor jezika |
| Hero | `Hero.jsx` + `canvas/Computers.jsx` | — | 3D računar iznad 650 px; ispod 650 px slika `dance_arena.webp` |
| Uvod | `About.jsx` + `ServiceCard.jsx` | `#about` | 4 kartice sa tilt-om |
| Iskustvo | `Experience.jsx` + `ExpirienceCard.jsx` | `#work` | vertikalni timeline |
| Oprema | `Tech.jsx` + `canvas/BallsCanvas.jsx` | — | 13 3D lopti u jednom canvas-u (od 06), i na telefonu; sličice samo do 650 px na uređaju sa mišem |
| Projekti | `Works.jsx` + `ProjectCard.jsx` | `#projects` | 7 kartica; tilt od 550 px (`mdms`) |
| Preporuke | `Feedbacks.jsx` + `FeedbackCard.jsx` | `#feedbacks` | 3 kartice |
| Kontakt | `Contact.jsx` + `canvas/Earth.jsx` | `#contact` | forma (EmailJS) i 3D planeta; zvezde u pozadini (`canvas/Stars.jsx`) |
| Footer | `Footer.jsx` | — | potpis vlasnika |
| Skriveno dugme | `ButtonHidden.jsx` + `HiddenPopUp.jsx` | — | nevidljiva zona dole desno; ostaje tačno kako jeste, samo se prevodi |

Pristup `?lang=en|sr|ru` otvara stranicu na tom jeziku (od 02).

## 7. Podaci i tekstovi u repou

- Do feature-a 02: tekstovi su u `src/allText/` kao parovi nizova (`projects` / `projectsSR` …) i u komponentama kao `language === 'en' ? … : …`
- Od feature-a 02: nizovi u `src/allText/` sadrže samo `id`, slike, boje tagova, linkove i `iconBg`; svi tekstovi su u `src/locales/<jezik>.json`
- Nov projekat ili preporuka = unos u niz u `src/allText/` + tekstovi u sva tri `src/locales/*.json`
- `splitContent` (`src/utils/functions.jsx`) deli dugačke opise u pasuse posle ~300 znakova; prikaz „Read more" pokazuje prvu rečenicu (deo do prve „. ")

## 8. Jezici (i18n)

- Jezici: `en` (podrazumevan), `sr` (latinica), `ru` (od 05)
- Redosled određivanja jezika: `?lang=` u adresi → zapamćen izbor u `localStorage` (ključ `uzilight-lang`) → engleski. Jezik browser-a se ne čita. `?lang=` se pamti kao izbor i ostaje u adresi
- `<html lang>` i naslov taba prate izabrani jezik; meta tagovi u `index.html` (description, OG) ostaju na engleskom — sajt ima jedan URL
- Izbor jezika — desktop: u meniju samo oznaka trenutnog jezika („EN"), bez strelice; klik otvara mali panel ispod (boja `bg-primary`, senka kao navbar, zaobljene ivice) sa preostala dva jezika jedan ispod drugog, u stilu linkova menija (bele na hover). Zatvara se posle izbora, klikom van panela i na Escape; radi i tastaturom
- Izbor jezika — mobilni (hamburger meni): sve tri oznake jedna ispod druge na dnu liste; aktivna je bela, ostale `text-secondary`; posle izbora meni se zatvara
- `aria-label`: dugme „Change language" / „Promeni jezik" / „Сменить язык"; stavke punim imenom na svom jeziku: „English", „Srpski", „Русский"
- Prevodi `alt`/`title`/`aria-label`: što je danas na dva jezika prevodi se i na ruski; što je samo na engleskom ostaje samo na engleskom
- Ruski: prevodi Claude Code iz engleske verzije, bez pregleda vlasnika; imena ljudi, firmi, brendova, mesta održavanja, događaja i emisija ostaju latinicom kako su u engleskoj verziji (Radomir Papović, SkyMusic, KVANT, Belgrade Arena, Radio Mileva…), a opšte reči oko njih se prevode
- Engleski i srpski: postojeći tekst se prenosi doslovno; greške ispravlja feature 03, samo uz odobrenje vlasnika (samo greške, ne stil)
- Font sa ćirilicom: Montserrat Variable za sva tri jezika (od 04)

## 9. 3D i efekti

- **Sve ostaje** (odluka vlasnika): računar u hero-u, planeta i zvezde u kontaktu, 13 lopti, tilt na karticama usluga i projekata, framer-motion animacije sekcija, timeline
- Sadašnje ponašanje lopti (provereno u Chrome-u 05.11.2026): dok se ništa ne dešava lopta stoji; pri skrolu se kadar ponovo iscrta (lopta pređe u novu `Float` poziciju); prevlačenjem mišem se okreće. Isto važi posle svih izmena na uređajima sa mišem
- Tilt vrednosti (ostaju tačno): kartice projekata `max 45, scale 1, speed 450`; kartice usluga rade sa podrazumevanim vrednostima react-tilt-a `max 35, scale 1.1, speed 1000, perspective 1000, easing cubic-bezier(.03,.98,.52,.99)` (njihov `options` je stavljen na `div` i ne utiče na tilt — tako ostaje i posle zamene biblioteke)
- Mobilni (do 650 px): računar ostaje slika; planeta, zvezde i lopte su 3D (lopte od 06)
- Uređaji na dodir (telefoni i tableti, od 06): potez prstom gore-dole skroluje stranicu i preko 3D scena, a lopte i računar tada miruju; potez levo-desno okreće loptu preko koje ide, planetu ili računar (tableti). Brz potez zavrti loptu i ona se za oko 1,5 s zaustavi sa sličicom napred, a posle sporog ostaje kako je okrenuta. Planeta se i dalje sama okreće
- Uređaji sa mišem: sve ostaje kao danas (prevlačenje okreće lopte, računar i planetu)
- Lopte: jedan canvas umesto 13 (od 06), sa sopstvenom zamenom za drei `View` (`BallsCanvas.jsx`, `BallView.jsx`), jer `View` traži canvas preko celog ekrana; stranica ima 4 WebGL konteksta umesto 16
- Modeli su kompresovani (06): Meshopt + WebP teksture, bez pojednostavljivanja geometrije; vlasnik je uporedio i odobrio, a stari fajlovi su u git istoriji
- Lazy učitavanje 3D-a posle teksta (06); loader spinner radi (06)
- CC-BY 4.0 kredit za oba modela je u HTML-u, vizuelno sakriven (od 08)

## 10. Kontakt forma

- `src/components/Contact.jsx`; polja (imena su deo EmailJS template-a i ne menjaju se): `user_name`, `user_email`, `subject`, `message`
- Slanje: `emailjs.sendForm` (`@emailjs/browser` 5 od 01) sa `SERVICE_BASE`, `TEMPLATE_BASE`, `PUBLIC_BASE` iz `src/utils/constants.js`
- Od feature-a 07: dugme `disabled` dok se šalje; forma se prazni samo posle uspeha; svaka greška (i kad fali env) prikazuje postojeću poruku o grešci; honeypot; `maxLength` ime 100, naslov 150, poruka 3000; `blockHeadless` i `limitRate` (30 s); bez `console.log` u produkciji
- Provere pre slanja su u `src/utils/contactForm.js` (07): u prve 3 s od učitavanja stranice, ili kad su i naslov i poruka po jedna reč nasumičnih slova, prikazuje se poruka o grešci, a zahtev se ne šalje. Popunjen honeypot prikazuje poruku o uspehu, a ništa se ne šalje
- Razmak od 30 s važi posle uspešnog slanja; posle neuspelog posetilac može odmah ponovo
- EmailJS se učitava tek pri slanju: pri učitavanju čita `localStorage`, pa bi u browser-u sa blokiranim podacima sajtova cela stranica ostala prazna
- Ove provere rade samo na stranici i ne zaustavljaju bota koji šalje direktno na EmailJS API
- EmailJS free plan: 200 zahteva mesečno, 2 template-a
- Template se ne menja (nema polja `language`)

## 11. SEO i metadata

- `keywords` meta ostaje (odluka vlasnika)
- Od feature-a 08: OG slika 1200×630 (pozadina `herobg.webp`, vektorski znak „Uzi" iz `uziLogo-small.svg`, bez teksta) sa apsolutnim URL-om; `twitter:card` = `summary_large_image`; favicon `.ico` + `.svg` i apple-touch-icon 180×180 (pozadina `#27305e`) iz `src/assets/company/uziLogo-small.svg`; `robots.txt` i `sitemap.xml`; brišu se nevažeći `property="name|description|keywords|url"` i dupli favicon linkovi
- `favicon.svg` i `favicon.ico` su znak „Uzi" u kvadratnom okviru (08); Google u pretrazi prikazuje samo kvadratne ikonice
- `og:site_name` je samo ime sajta, `Uzelac Light` (08)
- Naslov taba prati jezik (od 02); meta description i OG ostaju na engleskom
- `canonical` (`https://uzilight.com/`) i Search Console verifikacija ostaju
- Novi i ispravljeni EN/SR tekstovi (title, description) idu kroz pregled iz 03, uz odobrenje vlasnika

## 12. Env varijable

| Varijabla | Gde | Napomena |
|---|---|---|
| `VITE_REACT_APP_PUBLIC_SERVICE_KEY` | browser | EmailJS service ID |
| `VITE_REACT_APP_PUBLIC_TEMPLATE_KEY` | browser | EmailJS template ID |
| `VITE_REACT_APP_PUBLIC_MAIN_PUBLIC_KEY` | browser | EmailJS public key — javan po dizajnu EmailJS browser SDK-a |

Imena ostaju ista (odluka vlasnika). Lokalno u `.env` ili `.env.local`; na Vercel-u za Production i Preview. `.env.example` sa praznim vrednostima; `.env*` u `.gitignore` (od 00).

## 13. Git i deploy

- `master` = produkcija na Vercel-u (uzilight.com); njime, PR-ovima i merge-ovima upravlja isključivo vlasnik
- `develop` se pravi iz `master`-a u feature-u 00; feature grane (`feature/...`, `fix/...`) idu iz `develop`-a
- Svaka push-ovana grana dobija Vercel Preview deployment
- Commit poruke na engleskom, conventional commits; detalji u ai-interaction.md
- Node verziju na Vercel-u određuje `engines` u `package.json` (ima prednost nad podešavanjem u Vercel-u)
- Verzija u `package.json`: 1.0.1 → 2.0.0 na kraju plana (feature 09)

## 14. Faze i redosled

| Faza | Feature fajlovi | Sadržaj |
|---|---|---|
| 0 — Temelj | 00, 01 | alati i radni tok; upgrade zavisnosti |
| 1 — Jezici | 02, 03, 04, 05 | i18n; pregled EN i SR tekstova; font Montserrat; ruski prevod |
| 2 — Sajt | 06, 07, 08, 09 | 3D; kontakt forma; SEO i metadata; pristupačnost, sitni bagovi i zbirni DoD |

Redosled je obavezan (feature-i se naslanjaju jedni na druge). Sav kod od feature-a 02 piše se za verzije iz feature-a 01. Zbirna provera celog plana je u feature-u 09.
