# Current Feature: 06 — 3D: učitavanje, lopte, dodir i kompresija

## Status

<!-- Not Started|In Progress|Completed -->

In Progress

## Goals

<!-- Goals & requirements -->

1. Grana `feature/3d` iz `develop`-a; `master` netaknut
2. Četiri koraka, svaki u posebnom commit-u; posle svakog vlasnik poredi sa uzilight.com pre prelaska na sledeći
3. **Korak 1 — učitavanje:**
    1. `ComputersCanvas`, `EarthCanvas`, `StarsCanvas` i canvas lopti preko `React.lazy` + `Suspense`; three.js i R3F u posebnom chunk-u; tekst i meni se prikazuju pre 3D-a, bez pomeranja rasporeda kad se 3D učita
    2. Računar: odbrojavanje do 100% vidljivo dok se model ne pojavi, bez praznog prostora
    3. Spinner u `Loader.jsx` radi (`canvas-load` → `canvas-loader`); procenat i njegov stil ostaju
    4. Loader bez drei `Html`, isti položaj, z-index i izgled; greške `Node.removeChild` i „synchronously unmount a root" više se ne javljaju
    5. `preserveDrawingBuffer` uklonjen iz `Ball.jsx`, `Computers.jsx` i `Earth.jsx`, samo ako se ništa vidljivo ne menja
    6. NaN upozorenje iz `Stars.jsx` rešeno bez promene izgleda
    7. `Computers.jsx`: početna vrednost `isMobile` kroz `useState`, bez `setIsMobile` u effect-u i bez `eslint-disable` komentara
    8. Prijavljene veličine glavnog i 3D chunk-a (pre: jedan chunk 1,22 MB, 362 KB gzip)
4. **Korak 2 — lopte u jednom canvas-u (uređaji sa mišem):** svih pet uslova jednakosti važi: isti izgled; prevlačenje okreće samo tu loptu; lopte stoje dok se ništa ne dešava, a pri skrolu pređu u novu poziciju; isti tooltip i kursor; isti raspored iznad 650 px. Ako bilo koji uslov ne može da se ispuni, vraća se 13 canvas-a, na mobilnom ostaju sličice i to se javi vlasniku
5. **Korak 3 — uređaji na dodir** (`(hover: none) and (pointer: coarse)`, hook `src/hooks/useIsTouchDevice.js`):
    1. Skrol stranice radi preko lopti, planete i računara
    2. Lopte se vrte dok traje skrol, svaka oko svoje nasumične ose; nova osa posle pauze od bar 300 ms; staju za oko 2 s; kadar se iscrtava samo dok se vrte
    3. Matematika vrćenja u `src/utils/ballSpin.js`, sa testovima
    4. Do 650 px 3D lopte (`w-28 h-28`) umesto sličica, ako je korak 2 uspeo i ako rade na vlasnikovom telefonu; inače ostaju sličice
    5. Planeta se sama okreće istom brzinom i u istom smeru kao danas, bez okretanja prstom
    6. Računar na tabletima stoji u istom položaju kao danas; komentari u `ComputersCanvas` ostaju
    7. `resize` listener u `Tech.jsx` se više ne skida i ne kači pri svakom render-u
6. **Korak 4 — kompresija modela:** Meshopt + WebP (kvalitet 90) preko `npx @gltf-transform/cli`, bez `simplify`, bez `resize`, bez Draco; `scene.glb` u oba foldera; ako vlasnik vidi razliku: WebP 95, pa samo Meshopt, pa originali. Stari fajlovi se brišu tek posle odobrenja, `license.txt` ostaje; prijavljene veličine pre i posle
7. Tilt kartica, timeline i animacije sekcija se ne diraju
8. Vlasnik proveri desktop (768 i 1440 px) i svoj telefon (`npm run dev -- --host`)
9. `npm run lint`, `npm run test`, `npm run build`, `npm run format:check` prolaze

## Notes

<!-- Any extra notes -->

1. Odluke vlasnika (05.11.2026.): sav 3D i svi efekti ostaju; jedan canvas za lopte samo ako se ništa ne razlikuje; kompresija samo ako ništa ne pokvari; poređenje radi vlasnik svojim okom, bez alata za screenshot-ove
2. Odluke vlasnika (28.12.2026.):
    1. Dok se 3D chunk učitava, samo računar kao fallback ima isti spinner i „0.00%" na istom mestu; ostale scene imaju `null`
    2. Umesto drei `View` pravi se mala sopstvena zamena po istom principu (jedan canvas preko sekcije, svaka lopta u svom isečku), jer `View` iz 10.7.9 ne radi sa takvim canvas-om (stavka 3)
    3. Komentar „// Set the initial value of the `isMobile` state variable" u `Computers.jsx` premešta se uz `useState`
3. drei `View` poredi položaj lopte na ekranu (`top`) sa visinom canvas-a, pa pretpostavlja canvas preko celog ekrana: kad je sekcija niže na ekranu, lopte se ne bi iscrtale. Položaj canvas-a R3F osvežava tek 50 ms posle skrola, pa bi lopte na dodir kasnile za stranicom
4. U jednom canvas-u svaki kadar iscrtava sve lopte, a `Float` se pomera sa svakim kadrom: prevlačenje jedne lopte pomeralo bi i ostale. Zato se `Float` ostalih lopti zadržava dok se jedna prevlači
5. Bez `OrbitControls` kamera mora ručno da se postavi: danas ih `minPolarAngle`/`maxPolarAngle` spuštaju na visinu 0, pa računar i planeta ne bi izgledali isto sa početnim položajima `[20, 3, 5]` i `[-4, 3, 6]`
6. Planeta se okreće po kadru, ne po vremenu (`autoRotateSpeed` 2: krug za 30 s na 60 Hz, brže na ekranima sa više Hz); ovo ostaje kao danas. drei koristi `OrbitControls` iz `three-stdlib`, i on postavlja `touch-action: none`
7. Procenat u loader-u je zajednički za sve 3D fajlove na stranici (drei `useProgress`), ne samo za računar
8. NaN: `Stars.jsx` pravi niz od 5000 brojeva, a 5000 nije deljivo sa 3
9. Kompresija: `useGLTF` sam postavlja Meshopt dekoder; loader podržava `EXT_meshopt_compression`, `EXT_texture_webp` i `KHR_mesh_quantization`, pa izlaz mora da koristi baš njih. Računar ima 53 fajla bez licence (feature fajl navodi 52), planeta 4
10. `src/hooks/` već postoji od 01 (`useTilt.js`)
11. `THREE.Clock` upozorenje dolazi iz `@react-three/fiber` i ne može da se ukloni iz koda projekta
12. U radnom folderu već stoje vlasnikove izmene bez commit-a: feature fajl 05 preimenovan u `05-ruski-prevod-done.md` i dopunjen `06-3d.md`; ulaze u commit ovog feature-a
13. Korak 1, izmereno (28.12.2026.): JS pre 1.575 KB (463 KB gzip) u jednom fajlu; posle glavni 548 KB (188 KB gzip), a 3D odvojeno, najveći fajl 920 KB (243 KB gzip) i još oko 100 KB u manjim. Ako se 3D fajl ne preuzme, prazna ostaje samo ta scena, a ostatak stranice radi
14. Korak 2, izmereno (28.12.2026.): 13 canvas-a i jedan canvas upoređeni po brojevima koje šalju WebGL-u; svih pet uslova jednakosti važi (raspored proveren na 680, 768, 1001, 1100 i 1440 px). Stranica sada ima 4 WebGL konteksta umesto 16
15. Reference: `context/features/06-3d.md`, `context/project-overview.md` (poglavlje 9), `context/coding-standards.md` (3D), `context/features/01-upgrade-zavisnosti-done.md`

## History

<!-- Keep this updated. Earliest to latest -->

### Thursday, 05.11.2026. | 10:11 — Audit projekta i plan rada

Pre ijedne izmene urađen je audit celog projekta: pročitan je sav kod, oko 2.600 linija u 44 izvorna fajla, i pregledana istorija od 96 commit-ova. Instalirane su zavisnosti, pokrenute su provera propusta i lista zastarelih paketa, lint i production build, a izgrađena stranica je otvorena u Chrome-u. Projekat je Vite i React jednostrani sajt sa three.js scenama, a ne Next.js, pa se next-intl ne može direktno uvesti. Prevod je bio ručno napravljen preko jednog stanja u glavnoj komponenti, sa uslovima za jezik u svakoj komponenti i dupliranim nizovima tekstova, pa su se engleska i srpska verzija vremenom razišle, mobilni meni je postavljao nevažeći kod jezika, izbor jezika se nije pamtio, a meta podaci su postojali samo na engleskom. Zavisnosti su bile zastarele: Vite 4 je van podrške, provera je prijavila 30 propusta, od toga 10 u produkcionim paketima, a jedan paket za tilt efekat blokira prelazak na React 19. Na desktop-u stranica pravi tačno 16 WebGL konteksta, koliko Chrome otprilike i dozvoljava, model računara ima 17,2 MB, a JavaScript je jedan deo od 1,22 MB. Kontakt forma je ostajala zauvek u stanju slanja kad fali podešavanje, brisala je poruku i kad slanje ne uspe i nije imala zaštitu od spama. Slika za deljenje linka bila je relativna putanja do ikonice, nedostajali su robots i sitemap, font Poppins nema ćirilicu, lint je padao sa 85 grešaka, a kredit za dva 3D modela pod CC-BY licencom nije postojao na sajtu. Dobro su urađeni izdvojeni tekstovi, mobilna verzija bez teškog 3D modela računara, ključevi u env varijablama i Search Console verifikacija.

Vlasnik je odlučio da projekat ostane na Vite-u, sa jednim URL-om, uz prevod preko react-i18next, jer posao dolazi preko preporuka, a ne pretrage, i cilj je pristojan sajt uz što manje komplikovanja. Engleski ostaje podrazumevan jezik, dodaje se ruski, a projekat ostaje na JavaScript-u i Tailwind-u 3. Sve zavisnosti idu na aktuelne verzije. Sav 3D i svi efekti moraju da ostanu, a kompresija je dozvoljena samo ako ništa ne pokvari. Font postaje Montserrat za sva tri jezika. Redosled rada: alati i radni tok, upgrade zavisnosti, prevod, pregled engleskih i srpskih tekstova, font, ruski prevod, 3D, kontakt forma, SEO i metadata, pa pristupačnost i sitni bagovi.

### Thursday, 05.11.2026. | 13:26 — Odluke pre starta

Vlasnik je kroz više krugova odlučio o svim otvorenim pitanjima, pa feature fajlovi nemaju ništa za potvrdu na startu. Sajt se pri prvom ulasku otvara na engleskom, izbor jezika se pamti, a link sa parametrom jezika odmah otvara taj jezik. Izbor jezika je tekstualna oznaka trenutnog jezika koja na klik otvara panel sa preostala dva jezika, a na mobilnom su sve tri oznake jedna ispod druge. Naslov taba prati jezik. Ruski prevodi Claude Code bez pregleda, a imena ljudi i firmi ostaju latinicom. Engleske i srpske tekstove Claude Code samo pregleda, sekciju po sekciju, prijavljuje samo greške i menja ih tek posle vlasnikovog odobrenja. Opisi slika koji danas postoje samo na engleskom ostaju samo na engleskom. Lopte se probaju u jednom canvas-u i na mobilnom, gde se na dodir same vrte dok traje skrol, a na svim uređajima na dodir prevlačenje preko 3D scena se isključuje da bi skrol radio. Svako poređenje pre i posle radi vlasnik svojim okom, bez alata za screenshot-ove. Skriveno dugme ostaje tačno kako jeste, uz ruski prevod, a kredit za 3D modele je vizuelno sakriven u HTML-u. Forma dobija honeypot, ograničenje dužine polja, zaštitu od automatizovanih browser-a i razmak od 30 sekundi između slanja, bez novog polja u mejlu, a mejlovi i dalje stižu vlasniku. Slika za deljenje linka je hero pozadina sa znakom logoa, bez teksta, uz nove ikonice, robots i sitemap, a ključne reči ostaju. Zastavice i stari fajlovi ikonica se brišu, 3D se učitava posle teksta, a na kraju plana verzija projekta prelazi na 2.0.0.

### Monday, 14.12.2026. | 19:30 — Alati i radni tok

Postavljen je radni tok: iz glavne grane je jednom napravljena razvojna grana i poslata na GitHub, a rad na ovom koraku išao je na posebnoj grani iz nje, dok produkciona grana nije dirana. Projektna dokumentacija, uputstva za rad i šablon za pull request ušli su u prvi commit. Node 24 na računaru vlasnika zadovoljava minimum, pa je u projekat upisana najniža podržana verzija Node-a, koju će koristiti i Vercel. Dodat je primer env fajla sa tri postojeće EmailJS varijable bez vrednosti, svi lokalni env fajlovi i Vercel folder su isključeni iz git-a, a provereno je da nijedan env fajl nikad nije bio commit-ovan. Uveden je Prettier sa pravilima za editor i automatskim formatiranjem pri čuvanju u VS Code-u, uz Peacock boje koje su ostale iste, a README je na kraju dobio uputstvo za razvoj na engleskom. Vlasnik je odobrio i jedno pravilo van plana: git sada svuda čuva LF krajeve linija, jer bi na Windows-u provera formatiranja inače padala posle svakog prebacivanja grane. Ceo projekat je zatim formatiran u posebnom commit-u, bez ijedne druge izmene. Provereno je da je svih 55 komentara u kodu ostalo identično, provera formatiranja i production build prolaze, a vlasnik je uporedio lokalnu verziju sa uzilight.com i sve izgleda isto. Prijavljeni propusti u zavisnostima ostaju za sledeći korak, upgrade zavisnosti.

### Tuesday, 15.12.2026. | 23:15 — Upgrade zavisnosti

Sve zavisnosti su prešle na aktuelne verzije, u pet koraka sa posebnim commit-om za svaki, a vlasnik je posle svakog koraka uporedio lokalnu verziju sa uzilight.com. Prvo su podignuti Vite na verziju 8 i Tailwind alati, uz Tailwind koji je ostao na verziji 3. Zatim su, po odluci vlasnika, koraci zamenili mesta: pre React-a 19 morali su da odu paketi koji ga blokiraju. Biblioteka za animacije prešla je na aktuelnu verziju, timeline, EmailJS i ostali paketi na nove glavne verzije, a router je uklonjen jer je služio samo za klik na logo, koji sada vraća na vrh bez ponovnog učitavanja. Stari paket za nagib kartica zamenjen je sopstvenim rešenjem sa istom matematikom i istim vrednostima, jer bi gotova zamena dodala nagib pri skrolu prstom i kašnjenje kartice za mišem. Potom su došli React 19 i ceo 3D paket, uz sitno usklađivanje senki bez promene izgleda. Lint je prešao na ESLint 10 po uzoru na zvanični Vite šablon i sada prolazi bez ijedne prijave. Spoljni linkovi su dobili bezbednosni atribut, a jedna nova prijava u 3D kodu je privremeno utišana i čeka feature 3D, kao i greška loader-a koja se pojavila sa React-om 19 i vidljivo ništa ne kvari. Na kraju je uveden Vitest sa prvih jedanaest testova, za deljenje dugih opisa i za matematiku nagiba, a uputstvo za razvoj je dopunjeno novim komandama. Provera propusta sada ne prijavljuje ništa, ni u produkcionim ni u razvojnim paketima, umesto ranijih 30. Vlasnik je proverio sve širine ekrana, 3D scene, nagib kartica, linkove, mobilni meni i slanje kontakt forme, i sve radi isto kao ranije.

### Thursday, 17.12.2026. | 21:27 — Prevodi i izbor jezika

Ručni prevod, koji je išao kroz jedno stanje u glavnoj komponenti, uslove za jezik u svakoj sekciji i duplirane nizove tekstova, zamenjen je bibliotekom za prevode, uz engleski i srpski u posebnim fajlovima sa istim ključevima. Svi postojeći tekstovi preneti su doslovno, znak po znak, zajedno sa greškama, jer njihove ispravke čekaju pregled tekstova. Prenos je urađen skriptom koja tekst čita iz postojećeg koda, a druga skripta je potvrdila da je svaka vrednost ista kao ranije; tom prilikom je otkriveno da je jedno slovo u footer-u zapisano kao dva znaka, što je preneto tako i ostaje za pregled tekstova. Podaci sajta sada sadrže samo slike, linkove, boje i oznake, a svi tekstovi su u prevodima. Sajt se pri prvom ulasku otvara na engleskom, izbor jezika se pamti, parametar jezika u adresi odmah otvara taj jezik, a nepoznata vrednost se ignoriše; jezik stranice i naslov taba prate izbor, a srpski naslov je odabrao vlasnik. Zastavice su zamenjene oznakom trenutnog jezika koja na desktop-u otvara mali panel sa drugim jezikom, koji se zatvara posle izbora, klikom van, na Escape i kad fokus izađe iz njega, a na mobilnom su oznake jezika na dnu menija. Meni je sa dve umesto četiri kopije liste, „Kontakt" sada ima hover i na srpskom, a mobilni meni više ne postavlja nevažeći kod jezika. Po odluci vlasnika desktop meni se prikazuje tek od 900 px, jer je sa izborom jezika postao preširok, a između 900 i 960 px razmak između linkova je manji. Zastavice su obrisane, kontrola nije našla neiskorišćen kod iz ovog koraka, a dodati su testovi koji proveravaju da oba jezika imaju iste ključeve i da nijedan tekst nije prazan. Lint, testovi, build i provera formatiranja prolaze, provera propusta ne prijavljuje ništa, a vlasnik je uporedio sve sekcije na oba jezika sa uzilight.com i proverio meni na svim granicama širine.

### Friday, 18.12.2026. | 11:10 — Pregled engleskih i srpskih tekstova

Svi engleski i srpski tekstovi sajta, zajedno sa naslovom i opisom stranice, pregledani su sekciju po sekciju, od hero-a do skrivenog popup-a, i prijavljene su samo greške, bez stilskih predloga. Vlasnik je za svaku stavku odlučio pojedinačno, a upisane su samo odobrene izmene. U engleskom su ispravljeni srpski oblici meseci, tipfeler u poruci o grešci, ponovljena reč u opisu serije, srpski navodnici, nekoliko pogrešno upotrebljenih reči i gramatičkih propusta, a footer je dobio tačku na kraju. U srpskom su ispravljeni engleski meseci i reči ostale u tekstu, rod i padež, jekavski oblici, tipfeleri, dupli razmak, pogrešan tag i pogrešni navodnici. Po odluci vlasnika naslovi, labele i dugmad na srpskom imaju veliko slovo samo na prvoj reči, a prezime se ne menja po padežima. Usput je otkriveno da je slovo „ć" na devet mesta zapisano kao dva znaka, a ne samo na jednom kako je bilo poznato, pa je svuda zamenjeno pravim slovom, bez vidljive promene. Opis stranice za pretragu i deljenje skraćen je sa 228 na 153 znaka i upisan svuda gde se ponavlja, a naslov je ostao isti. Pregled je otkrio i da kartica Kule Beograd na srpskom pre otvaranja prikazuje samo „Ovog 31.", jer se prva rečenica sekla na tački posle broja; po odluci vlasnika to je popravljeno odmah, uz nove testove, i provereno je da se nijedna druga kartica nije promenila. Nepravilno ime sajta u podacima za deljenje linka zapisano je za korak SEO i metadata. Lint, testovi, build i provera formatiranja prolaze, a vlasnik je pregledao sve izmene na oba jezika.

### Wednesday, 23.12.2026. | 23:50 — Font Montserrat

Ceo sajt je prešao sa fonta Poppins, koji nema ćirilicu, na Montserrat za sva tri jezika. Font se više ne učitava sa Google-a pri svakom otvaranju stranice, nego iz samog projekta, kao jedan varijabilni font koji pokriva sve debljine slova u upotrebi, pa učitavanje fonta više ne blokira prvi prikaz. Browser preuzima samo delove fonta za pisma koja su stvarno na stranici, a ćirilica je spremna za ruski prevod. Uvezen je samo uspravni stil, jer se kurziv nigde ne koristi. Pošto je Montserrat malo širi, širine svih osetljivih tekstova izmerene su jednokratnim alatom van projekta i upoređene sa starim fontom: na tri ciljne širine ekrana ništa ne prelazi u nov red i ništa ne izlazi iz okvira, meni i kartice usluga staju, a prelom u hero-u se pomera samo u nekoliko uskih pojaseva širine. Zato korekcije rasporeda nisu bile potrebne. Tekstovi i boje nisu menjani. Lint, testovi, build i provera formatiranja prolaze, a vlasnik je proverio da se font učitava lokalno i da sajt na oba jezika i svim širinama izgleda dobro.

### Sunday, 27.12.2026. | 23:06 — Ruski prevod

Sajt je dobio treći jezik, ruski. Svi tekstovi su prevedeni iz engleske verzije, uključujući naslov taba, datume, tagove i skriveni popup, a imena ljudi, firmi, mesta održavanja, događaja i emisija ostala su latinicom. Ruski je u izboru jezika na desktop-u i u mobilnom meniju, link sa parametrom jezika ga odmah otvara, izbor se pamti, a jezik stranice i naslov taba ga prate. Pre prevoda su, po odluci vlasnika i kao odstupanje od plana, naduvani izrazi u srpskom i engleskom zamenjeni jednostavnijim: u hero podnaslovu, uvodu, karticama usluga, jednoj stavci iskustva, opisu projekata i opisu jedne serije. Svaka zamena je prvo predložena, a upisane su samo odobrene; tri predložene izmene je vlasnik odbio, a preporuke nisu dirane jer su izjave drugih ljudi. Širine ruskih tekstova izmerene su alatom van projekta: meni, kartice usluga i naslovi staju, a jedan naslov u iskustvu bio je preširok za mali telefon, pa je uz odobrenje vlasnika zamenjen kraćim izrazom koji može da se prelomi. Test koji poredi ključeve sada pokriva sva tri jezika. Vlasnik je usput prijavio spam koji stiže preko kontakt forme na produkciji, pa su obrazac tih poruka i predlozi zaštite zapisani za korak kontakt forma i čekaju njegovu potvrdu. Lint, testovi, build i provera formatiranja prolaze, a vlasnik je pregledao sajt i potvrdio da je sve u redu.
