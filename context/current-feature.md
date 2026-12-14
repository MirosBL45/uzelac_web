# Current Feature: 00 — Alati i radni tok

## Status

<!-- Not Started|In Progress|Completed -->

Completed

## Goals

<!-- Goals & requirements -->

1. Iz `master`-a napravljen i push-ovan `develop` (jedini put); iz `develop`-a napravljen `feature/alati-i-radni-tok`; `master` netaknut
2. Context fajlovi, skills i PR template (`CLAUDE.md`, `AGENTS.md`, `context/`, `.claude/skills/`, `.github/PULL_REQUEST_TEMPLATE.md`) commit-ovani bez izmena
3. Node ≥ 22.12 proveren (`node -v`, `uname -s`); ako je niži — vlasnik vođen kroz instalaciju LTS-a
4. `"engines": { "node": ">=22.12.0" }` u `package.json`
5. `.gitignore`: postojeći sadržaj ostaje + `.env*`, `!.env.example`, `.vercel` (pre toga provera da nijedan env fajl nije commit-ovan)
6. `.env.example` sa tri postojeće varijable, praznim vrednostima i komentarom na engleskom
7. Prettier kao devDependency, skripte `format` i `format:check`, `.prettierrc`, `.editorconfig`, `.prettierignore` (`context/`, `.claude/`, `public/`, `dist/`, `package-lock.json`)
8. `.vscode/settings.json`: Peacock boje ostaju + `editor.defaultFormatter` (Prettier) i `editor.formatOnSave`
9. README: postojeći tekst netaknut, na kraju nova sekcija „Development" na engleskom (preduslovi, komande, ime lokalnog env fajla, `.env.example`, radni tok sa branch-evima)
10. Poseban commit `style: format codebase with prettier` bez ikakve druge izmene; komentari u kodu ostaju identični
11. `npm run format:check` i `npm run build` prolaze; sajt lokalno izgleda i radi isto kao uzilight.com

## Notes

<!-- Any extra notes -->

1. Ponašanje i izgled sajta se ne menjaju; jedina nova zavisnost je `prettier`
2. Vitest i ESLint ne ulaze ovde (Vitest traži Vite ≥ 6.4) — oba idu u feature 01; lint se ne dira
3. Imena env varijabli se ne menjaju; ime lokalnog env fajla proveriti sa `ls -a | grep -i env` (samo imena)
4. Ako nešto u context fajlovima ne odgovara stanju repoa → pitati, ne ispravljati
5. Redosled commit-ova: (1) context fajlovi, skills i PR template; (2) alati — `.gitignore`, `.env.example`, Prettier konfiguracija, `.vscode/settings.json`, `engines`, README; (3) formatiranje celog projekta. Tačne poruke predložiti vlasniku pre svakog commit-a
6. Pre formatirajućeg commit-a: `git diff --stat`, `npm run build`, provera komentara u `src/components/canvas/Computers.jsx`, `src/components/parts_of_components/ProjectCard.jsx`, `src/index.css`
7. Ako vlasnik nema Prettier ekstenziju u VS Code-u → voditi ga klik po klik (Extensions, „Prettier - Code formatter")
8. Testiranje: `format:check` prolazi; `build` prolazi; `npm run dev` — vlasnik uporedi hero, meni i kontakt formu sa uzilight.com; `git ls-files | grep -i env` pokazuje samo `.env.example`; `git log --oneline develop` pokazuje tri commit-a ovog feature-a

## History

<!-- Keep this updated. Earliest to latest -->

### Thursday, 05.11.2026. | 10:11 — Audit projekta i plan rada

Pre ijedne izmene urađen je audit celog projekta: pročitan je sav kod, oko 2.600 linija u 44 izvorna fajla, i pregledana istorija od 96 commit-ova. Instalirane su zavisnosti, pokrenute su provera propusta i lista zastarelih paketa, lint i production build, a izgrađena stranica je otvorena u Chrome-u. Projekat je Vite i React jednostrani sajt sa three.js scenama, a ne Next.js, pa se next-intl ne može direktno uvesti. Prevod je bio ručno napravljen preko jednog stanja u glavnoj komponenti, sa uslovima za jezik u svakoj komponenti i dupliranim nizovima tekstova, pa su se engleska i srpska verzija vremenom razišle, mobilni meni je postavljao nevažeći kod jezika, izbor jezika se nije pamtio, a meta podaci su postojali samo na engleskom. Zavisnosti su bile zastarele: Vite 4 je van podrške, provera je prijavila 30 propusta, od toga 10 u produkcionim paketima, a jedan paket za tilt efekat blokira prelazak na React 19. Na desktop-u stranica pravi tačno 16 WebGL konteksta, koliko Chrome otprilike i dozvoljava, model računara ima 17,2 MB, a JavaScript je jedan deo od 1,22 MB. Kontakt forma je ostajala zauvek u stanju slanja kad fali podešavanje, brisala je poruku i kad slanje ne uspe i nije imala zaštitu od spama. Slika za deljenje linka bila je relativna putanja do ikonice, nedostajali su robots i sitemap, font Poppins nema ćirilicu, lint je padao sa 85 grešaka, a kredit za dva 3D modela pod CC-BY licencom nije postojao na sajtu. Dobro su urađeni izdvojeni tekstovi, mobilna verzija bez teškog 3D modela računara, ključevi u env varijablama i Search Console verifikacija.

Vlasnik je odlučio da projekat ostane na Vite-u, sa jednim URL-om, uz prevod preko react-i18next, jer posao dolazi preko preporuka, a ne pretrage, i cilj je pristojan sajt uz što manje komplikovanja. Engleski ostaje podrazumevan jezik, dodaje se ruski, a projekat ostaje na JavaScript-u i Tailwind-u 3. Sve zavisnosti idu na aktuelne verzije. Sav 3D i svi efekti moraju da ostanu, a kompresija je dozvoljena samo ako ništa ne pokvari. Font postaje Montserrat za sva tri jezika. Redosled rada: alati i radni tok, upgrade zavisnosti, prevod, pregled engleskih i srpskih tekstova, font, ruski prevod, 3D, kontakt forma, SEO i metadata, pa pristupačnost i sitni bagovi.

### Thursday, 05.11.2026. | 13:26 — Odluke pre starta

Vlasnik je kroz više krugova odlučio o svim otvorenim pitanjima, pa feature fajlovi nemaju ništa za potvrdu na startu. Sajt se pri prvom ulasku otvara na engleskom, izbor jezika se pamti, a link sa parametrom jezika odmah otvara taj jezik. Izbor jezika je tekstualna oznaka trenutnog jezika koja na klik otvara panel sa preostala dva jezika, a na mobilnom su sve tri oznake jedna ispod druge. Naslov taba prati jezik. Ruski prevodi Claude Code bez pregleda, a imena ljudi i firmi ostaju latinicom. Engleske i srpske tekstove Claude Code samo pregleda, sekciju po sekciju, prijavljuje samo greške i menja ih tek posle vlasnikovog odobrenja. Opisi slika koji danas postoje samo na engleskom ostaju samo na engleskom. Lopte se probaju u jednom canvas-u i na mobilnom, gde se na dodir same vrte dok traje skrol, a na svim uređajima na dodir prevlačenje preko 3D scena se isključuje da bi skrol radio. Svako poređenje pre i posle radi vlasnik svojim okom, bez alata za screenshot-ove. Skriveno dugme ostaje tačno kako jeste, uz ruski prevod, a kredit za 3D modele je vizuelno sakriven u HTML-u. Forma dobija honeypot, ograničenje dužine polja, zaštitu od automatizovanih browser-a i razmak od 30 sekundi između slanja, bez novog polja u mejlu, a mejlovi i dalje stižu vlasniku. Slika za deljenje linka je hero pozadina sa znakom logoa, bez teksta, uz nove ikonice, robots i sitemap, a ključne reči ostaju. Zastavice i stari fajlovi ikonica se brišu, 3D se učitava posle teksta, a na kraju plana verzija projekta prelazi na 2.0.0.

### Monday, 14.12.2026. | 19:30 — Alati i radni tok

Postavljen je radni tok: iz glavne grane je jednom napravljena razvojna grana i poslata na GitHub, a rad na ovom koraku išao je na posebnoj grani iz nje, dok produkciona grana nije dirana. Projektna dokumentacija, uputstva za rad i šablon za pull request ušli su u prvi commit. Node 24 na računaru vlasnika zadovoljava minimum, pa je u projekat upisana najniža podržana verzija Node-a, koju će koristiti i Vercel. Dodat je primer env fajla sa tri postojeće EmailJS varijable bez vrednosti, svi lokalni env fajlovi i Vercel folder su isključeni iz git-a, a provereno je da nijedan env fajl nikad nije bio commit-ovan. Uveden je Prettier sa pravilima za editor i automatskim formatiranjem pri čuvanju u VS Code-u, uz Peacock boje koje su ostale iste, a README je na kraju dobio uputstvo za razvoj na engleskom. Vlasnik je odobrio i jedno pravilo van plana: git sada svuda čuva LF krajeve linija, jer bi na Windows-u provera formatiranja inače padala posle svakog prebacivanja grane. Ceo projekat je zatim formatiran u posebnom commit-u, bez ijedne druge izmene. Provereno je da je svih 55 komentara u kodu ostalo identično, provera formatiranja i production build prolaze, a vlasnik je uporedio lokalnu verziju sa uzilight.com i sve izgleda isto. Prijavljeni propusti u zavisnostima ostaju za sledeći korak, upgrade zavisnosti.
