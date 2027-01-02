# 08 — SEO, metadata, OG slika i ikonice

## Pregled

Faza 2, fajl 3/4. Sređuje `<head>` u `index.html`: prava slika za deljenje linka (danas je to relativna putanja do `.ico` fajla, pa Viber, WhatsApp, Facebook i LinkedIn ne prikazuju sliku), ikonice iz SVG znaka, `robots.txt` i `sitemap.xml`, brisanje nevažećih i duplih tagova i vizuelno sakriven CC-BY kredit za 3D modele. `keywords` ostaje. Izgled sajta se ne menja.

## Zahtevi

- **OG slika** `public/og-image.jpg` (novo), 1200×630:
  - pozadina: `src/assets/herobg.webp` (2880×1566), smanjena i isečena na 1200×630 (`cover`, centar)
  - u sredini vektorski znak „Uzi" iz `src/assets/company/uziLogo-small.svg`, oko trećine širine slike; bez ikakvog teksta (odluka vlasnika)
  - pravi se jednokratno: `npm install --no-save sharp` i privremena skripta koja se ne commit-uje (ili `npx sharp-cli`); commit-uje se samo `og-image.jpg`
  - vlasnik pogleda sliku i odobri pre commit-a
- **Ikonice** iz `src/assets/company/uziLogo-small.svg` (isti znak „Uzi" kao sadašnji `.ico` — provereno):
  - `public/favicon.svg` (novo) — kopija SVG znaka
  - `public/favicon.ico` (novo) — 16, 32 i 48 px (`npx png-to-ico` iz PNG-ova napravljenih istim jednokratnim alatom)
  - `public/apple-touch-icon.png` (novo) — 180×180, pozadina `#27305e` (boja navbar-a, `primary`), znak centriran sa malo prostora oko
- **`index.html` `<head>`**:
  - favicon: tri postojeće linije sa `uzelac light 96 small logo.ico` zamenjuju se sa
    ```html
    <link rel="icon" href="/favicon.ico" sizes="32x32" />
    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
    ```
  - `og:image` i `twitter:image` → `https://uzilight.com/og-image.jpg`; dodati `og:image:width` 1200, `og:image:height` 630, `og:image:type` `image/jpeg`
  - dodati `<meta name="twitter:card" content="summary_large_image">`
  - brišu se nevažeći tagovi: `<meta property="name" …>`, `<meta property="description" …>`, `<meta property="keywords" …>`, `<meta property="url" …>`
  - ostaju: `google-site-verification`, `charset`, `canonical` (`https://uzilight.com/`), `viewport`, `author`, `robots`, `<title>`, `name="description"`, `name="keywords"` (odluka vlasnika), `og:title`, `og:description`, `og:url`, `og:locale`, `og:type`, `og:site_name`, `twitter:title`, `twitter:description`, `twitter:url`, `twitter:creator`
  - tekstovi u meta tagovima su oni odobreni u 03; ovde se ne menjaju, osim `og:site_name`
  - `og:site_name`: danas sadrži ceo naslov stranice („Uzelac Light | Professional service for movies, TV shows and concerts"), a po OG pravilu tu ide samo ime sajta → `Uzelac Light` (uočeno u pregledu tekstova, 03, 18.12.2026., odluka vlasnika)
- **`public/robots.txt`** (novo):
  ```
  User-agent: *
  Allow: /

  Sitemap: https://uzilight.com/sitemap.xml
  ```
- **`public/sitemap.xml`** (novo): jedan URL, `https://uzilight.com/`, sa `<lastmod>` datumom ovog feature-a.
- **CC-BY kredit** (odluka vlasnika: u HTML-u, vizuelno sakriven): statički u `index.html`, u `<body>` posle `<div id="root"></div>`, element sa klasom `sr-only`; tekst doslovno iz oba fajla licence, na engleskom, bez linkova (URL-ovi kao običan tekst, da se nevidljivi linkovi ne bi našli u Tab redosledu):
  - `This work is based on "Gaming Desktop PC" (https://sketchfab.com/3d-models/gaming-desktop-pc-d1d8282c9916438091f11aeb28787b66) by Yolala1232 (https://sketchfab.com/Yolala1232) licensed under CC-BY-4.0 (http://creativecommons.org/licenses/by/4.0/)`
  - `This work is based on "Stylized planet" (https://sketchfab.com/3d-models/stylized-planet-789725db86f547fc9163b00f302c3e70) by cmzw (https://sketchfab.com/cmzw) licensed under CC-BY-4.0 (http://creativecommons.org/licenses/by/4.0/)`
  - u `tailwind.config.js` `content` dodati `./index.html`, da Tailwind generiše `sr-only`
- **Brisanje** (odluka vlasnika): `public/uzelac light 96 small logo.ico`, `public/uzelac light 96 small logo.png`, `public/uziLogo.png`, `public/uziLogo-small.svg` (poslednja dva ništa ne koristi — kopije fajlova iz `src/assets/`).

## Napomene

- Audit (05.11.2026.): `og:image` je bio `/uzelac light 96 small logo.ico` (relativno, `.ico`, 96 px); favicon linkovan tri puta; `.ico` ima 188 KB; nevažeći `property=` tagovi; nema `robots.txt`, `sitemap.xml` ni `twitter:card`; kredit za modele postoji samo u `license.txt` fajlovima.
- Google ne koristi `keywords` za rangiranje; ostaje jer je to odluka vlasnika.
- Sajt ima jedan URL, pa nema `hreflang`; OG tekstovi su na engleskom.
- Kompresija modela iz 06 je tehnička promena formata, pa CC-BY kredit ne mora da navodi izmenu.

## Odluke vlasnika (05.11.2026.)

1. OG slika: pozadina iz hero-a, vektorski znak „Uzi", bez teksta
2. apple-touch-icon sa pozadinom `#27305e`
3. `keywords` ostaje; `robots.txt` i `sitemap.xml` se dodaju
4. CC-BY kredit vizuelno sakriven, u HTML-u
5. Stari favicon fajlovi i dve neiskorišćene kopije iz `public/` se brišu

## Testiranje

1. View source (`npm run build` + `npm run preview`): favicon linkovi, apsolutni `og:image`, `twitter:card`, nema `property="name|description|keywords|url"`, kredit je u HTML-u
2. Tab u browser-u prikazuje novu ikonicu; `/robots.txt`, `/sitemap.xml`, `/og-image.jpg` se otvaraju
3. Kredit se ne vidi na stranici i nije u Tab redosledu
4. Posle deploy-a (kad vlasnik merge-uje u `master`): Claude Code vodi vlasnika klik po klik da proveri link u Facebook Sharing Debugger-u ili LinkedIn Post Inspector-u i da prijavi `https://uzilight.com/sitemap.xml` u Google Search Console (proveriti aktuelni UI u dokumentaciji)
5. `npm run lint`, `npm run test`, `npm run build` prolaze

## Reference

- @context/project-overview.md (poglavlje 11)
- @context/features/03-pregled-en-i-sr-tekstova-done.md
- @context/features/06-3d-done.md
- https://ogp.me · https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview
