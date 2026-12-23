# 03 — Pregled engleskih i srpskih tekstova

## Pregled

Faza 1, fajl 2/4. Claude Code pregleda sve engleske i srpske tekstove (posle feature-a 02 su u `src/locales/en.json` i `src/locales/sr.json`) i naslov i description u `index.html`, i prijavljuje samo greške. Ništa se ne menja bez vlasnikovog odobrenja. Ovaj feature ide pre ruskog prevoda (05), jer se ruski prevodi iz odobrene engleske verzije.

## Zahtevi

- **Šta se prijavljuje — samo greške**: tipfeleri, gramatika (rod, padež, slaganje), jekavski oblici u srpskom, engleske reči u srpskom tekstu i obrnuto, pomešani meseci u datumima, pogrešni tagovi, dupli razmaci, ponovljene reči. Stilske primedbe (nespretne formulacije, izbor reči) se NE prijavljuju.
- **Kako se predaje — sekciju po sekciju**, ovim redom:
  1. Hero
  2. Meni (nazivi linkova, oznake jezika)
  3. About (uvod i kartice usluga)
  4. Experience
  5. Projects
  6. Testimonials
  7. Kontakt (labele, placeholder-i, dugme, poruke u popup-u, `title` atributi)
  8. Footer
  9. Skriveni popup
  10. `index.html` — `<title>`, `description` (sva mesta gde se ponavlja: `name="description"`, `og:description`, `twitter:description`) i `og:title`/`twitter:title`/`og:site_name`; description danas ima 228 znakova, a Google u rezultatima prikazuje oko 155–160 — predložiti skraćen tekst
- **Format jedne sekcije**: numerisan spisak, za svaku stavku — jezik (EN/SR), ključ prevoda, sadašnji tekst, predlog, razlog u jednoj rečenici. Vlasnik odgovara npr. „1 ok, 2 ne, 3 ovako: …".
- **Primena**: posle odgovora za sekciju Claude Code upiše samo odobrene izmene, pa prelazi na sledeću sekciju. Neodobreno ostaje kako jeste. Sekcija bez grešaka se samo kratko javi („Hero — bez grešaka") i ide dalje.
- **Polazna lista iz audita** (nije konačna — Claude Code prolazi sav tekst sam):
  - EN: „Somthing went wrong. Please, try again." (kontakt); „Novembar 2014", „Jun 2021", „Jul 2021" u datumima iskustva; „knows everything, knows everything and understands everything" (Radio Mileva)
  - SR: „March 2010", „December 2014" u datumima; „kako bi se očuvala integritet opreme"; „audio, light i laser sistema"; „beogradksu"; „koncetima"; „projeku"; „vizualnog identiteta"; „nezamjenjiv"; dupli razmak u „pažnja prema  svim"; tag „lighting" kod RTS projekta
- **Upis u `index.html`**: odobreni title i description idu na sva mesta gde se ti tekstovi ponavljaju (zajedno sa `meta.title` u `en.json`, da naslov taba i `<title>` ostanu isti).

## Napomene

- Audit (05.11.2026.): tekstovi su pisani ručno u dve verzije koje su se razišle; uočene greške su u polaznoj listi.
- Ključevi prevoda se ne menjaju; menja se samo vrednost.
- Ovaj feature ne prevodi na ruski (05) i ne menja kod komponenti.

## Odluke vlasnika (05.11.2026.)

1. Prijavljuju se samo greške, bez stilskih predloga
2. Pregled ide sekciju po sekciju; izmene se upisuju tek posle odobrenja
3. Naslov i description iz `index.html` ulaze u pregled
4. Engleski i srpski se nikad ne menjaju bez odobrenja vlasnika

## Testiranje

1. Vitest: test iz 02 (isti ključevi u `en.json` i `sr.json`) i dalje prolazi
2. Vlasnik prođe sajt na oba jezika i vidi samo odobrene izmene
3. View source: `<title>` i sva tri description-a su odobreni tekstovi, i međusobno isti
4. `npm run lint`, `npm run test`, `npm run build` prolaze

## Reference

- @context/project-overview.md (poglavlja 8, 11)
- @context/features/02-i18n-done.md
