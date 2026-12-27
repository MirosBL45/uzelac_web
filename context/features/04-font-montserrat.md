# 04 — Font Montserrat

## Pregled

Faza 1, fajl 3/4. Poppins nema ćirilicu (samo latinica i devanagari), pa bi ruski pao na sistemski font. Ceo sajt prelazi na Montserrat za sva tri jezika, učitan lokalno iz paketa umesto preko Google Fonts `@import`-a koji blokira prikaz. Ovo je jedina namerna vizuelna promena u ovom feature-u: oblik slova se menja, sve ostalo ostaje.

## Zahtevi

- **Paket**: `@fontsource-variable/montserrat` (varijabilni font, težine 100–900; latinica, latin-ext i ćirilica — browser preuzima samo potrebne podskupove po `unicode-range`). Import u `src/main.jsx` (npr. `import '@fontsource-variable/montserrat';` — proveriti tačnu putanju u README-u paketa).
- **`src/index.css`**:
  - prvi red `@import url("https://fonts.googleapis.com/css2?family=Poppins:wght@100;200;300;400;500;600;700;800;900&display=swap");` se briše
  - u pravilu `* { … }` `font-family: "Poppins", sans-serif;` postaje `font-family: "Montserrat Variable", sans-serif;` (tačno ime porodice proveriti u CSS-u paketa)
  - ostalo u fajlu (gradijenti sa komentarima, loader, `.onMobile`, `.hash-span`) se ne dira
- **Težine u upotrebi** (sve postoje u varijabilnom fontu): `font-medium` (500), `font-semibold` (600), `font-bold` (700), `fontWeight: 800` u `src/components/Loader.jsx`, `font-black` (900, hero naslov i naslovi sekcija).
- **Raspored**: Montserrat je malo širi od Poppins-a. Claude Code prođe sve sekcije na 375, 768 i 1440 px (posebno hero naslov „I am Uzelac" na `lg:text-[80px]`, desktop meni sa pet linkova i izborom jezika na `sm` širini, kartice usluga, dugme „Send") i za svako mesto gde tekst pređe u nov red ili izađe iz okvira:
  - kaže vlasniku tačno gde da pogleda
  - predloži najmanju korekciju (veličina slova ili razmak, Tailwind klasom)
  - upiše je tek posle odobrenja

## Napomene

- Audit (05.11.2026.): font se učitava preko `@import` iz Google Fonts sa 9 težina, što blokira prvi prikaz.
- Lokalni font ne šalje zahtev ka Google-u pri svakom otvaranju stranice.
- Ćirilica se proverava tek kad postoji ruski (05); ovde je dovoljno da je podskup `cyrillic` deo paketa.
- Ovaj feature ne menja tekstove ni boje.

## Odluke vlasnika (05.11.2026.)

1. Montserrat za sva tri jezika
2. Ako raspored negde pukne: Claude Code pokaže gde i predloži najmanju korekciju, vlasnik odobrava

## Testiranje

1. DevTools → Network, filter „Font": nema zahteva ka `fonts.googleapis.com` ni `fonts.gstatic.com`; učitava se lokalni Montserrat
2. DevTools → Elements → Computed → `font-family` na naslovu i na tekstu: Montserrat, ne fallback
3. Vlasnik prođe sajt na 375, 768 i 1440 px na engleskom i srpskom; sve odobrene korekcije su urađene; č, ć, š, ž, đ izgledaju ispravno
4. `npm run lint`, `npm run test`, `npm run build` prolaze

## Reference

- @context/project-overview.md (poglavlja 3, 8)
- @context/features/03-pregled-en-i-sr-tekstova-done.md
- https://fontsource.org/fonts/montserrat (proveriti aktuelnu verziju i način uvoza)
