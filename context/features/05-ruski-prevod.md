# 05 — Ruski prevod

## Pregled

Faza 1, fajl 4/4. Dodaje se treći jezik: `src/locales/ru.json` sa svim ključevima, ruski u izboru jezika (desktop panel i mobilni meni) i `?lang=ru`. Prevodi Claude Code iz engleske verzije odobrene u feature-u 03, bez pregleda vlasnika. Izgled se ne menja.

## Zahtevi

- **`src/locales/ru.json`** (novo): isti ključevi kao `en.json`, sve vrednosti na ruskom (ćirilica), prirodan i profesionalan ton kakav je u engleskoj verziji.
- **Imena** (odluka vlasnika): imena ljudi, firmi, brendova, mesta održavanja, događaja i emisija ostaju latinicom, tačno kako su u engleskoj verziji, a opšte reči oko njih se prevode na ruski. Primeri:
  - ljudi: Martin Gabco, Radomir Papović, Srdjan Gojković, Jennifer Lopez, Zdravko Čolić, Dragana Mirković…
  - firme i brendovi: SoundRay, SkyMusic, KVANT, Uzelac Light, RTS, Sava Promenada
  - nazivi projekata i mesta: „Belgrade Tower", „White Sensation Belgrade", „Expo Dubai", „Belgrade Arena", „Music Awards Ceremony", „Radio Mileva", „Serbian Broadcasting Corporation", Belgrade Waterfront
  - primer opšte reči oko imena: „Concerts Belgrade Arena" → ruska reč za koncerte + „Belgrade Arena"; „TV series Radio Mileva" → ruska reč za seriju + „Radio Mileva"
  - imena gradova i država u opisima (Beograd, Srbija, Dubai) se pišu na ruskom
  - u footer-u ime vlasnika ostaje kao u engleskoj verziji („Miroslav Jovic")
- **Datumi iskustva**: meseci na ruskom; „Present" se prevodi odgovarajućim ruskim izrazom (npr. „по настоящее время").
- **Tagovi projekata**: na ruskom.
- **`meta.title`**: ruski prevod engleskog naslova.
- **`language`**: `change` = „Сменить язык"; nazivi „English", „Srpski", „Русский" (isti u svim jezicima — dodati `ru` naziv i u `en.json` i `sr.json`).
- **Skriveni popup** (`hidden.*`): prevesti naslov, tekst i dugme.
- **i18n**: `supportedLngs: ['en', 'sr', 'ru']`; `?lang=ru` radi i pamti se; `<html lang="ru">` kad je ruski.
- **Izbor jezika**: desktop panel prikazuje dva preostala jezika (npr. za EN: SR i RU, za SR: EN i RU); mobilni meni prikazuje „EN", „SR", „RU" jedan ispod drugog.
- **Tekstovi koji su samo na engleskom** (alt/title opisi bez prevoda) ostaju samo na engleskom i za ruski.

## Napomene

- Font sa ćirilicom je uveden u 04; ovde se proverava da se ćirilica stvarno prikazuje Montserrat-om, a ne fallback fontom.
- Ruski tekst je često duži od engleskog — za svako mesto gde raspored pukne (dugmad, meni, kartice usluga) važi isto pravilo kao u 04: tačno gde, predlog najmanje korekcije, odobrenje vlasnika.
- Ovaj feature ne menja engleski ni srpski tekst.

## Odluke vlasnika (05.11.2026.)

1. Ruski prevodi Claude Code, bez pregleda vlasnika
2. Imena ljudi i firmi ostaju latinicom
3. Skriveni popup dobija ruski tekst

## Testiranje

1. Vitest: test parnosti ključeva iz 02 proširen na `ru.json` — `en`, `sr` i `ru` imaju isti skup ključeva i iste dužine nizova; nijedna vrednost nije prazna
2. `?lang=ru` → ceo sajt na ruskom, `<html lang="ru">`, naslov taba ruski; refresh → i dalje ruski
3. Desktop panel i mobilni meni prikazuju tačne preostale jezike za svaki od tri jezika
4. DevTools → Computed `font-family` na ruskom naslovu: Montserrat
5. Vlasnik prođe sajt na ruskom na 375, 768 i 1440 px; imena ljudi i firmi su latinicom
6. `npm run lint`, `npm run test`, `npm run build` prolaze

## Reference

- @context/project-overview.md (poglavlje 8)
- @context/features/02-i18n-done.md
- @context/features/04-font-montserrat-done.md
