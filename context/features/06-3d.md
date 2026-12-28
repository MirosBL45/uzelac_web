# 06 — 3D: učitavanje, lopte, dodir i kompresija

## Pregled

Faza 2, fajl 1/4. Sav 3D ostaje i na uređajima sa mišem izgleda i ponaša se isto kao danas. Menja se: 3D se učitava posle teksta, loader dobija spinner, 13 lopti prelazi u jedan canvas (ako izgled i ponašanje ostanu isti) i tada se prikazuje i na mobilnom, na uređajima na dodir skrol radi preko svih 3D scena (lopte se same vrte dok traje skrol), a modeli se kompresuju. Svaku vidljivu stvar vlasnik poredi i odobrava.

## Zahtevi

- **Redosled** (svaki korak poseban commit; posle svakog vlasnik uporedi sa uzilight.com):
  1. lazy učitavanje, spinner, `preserveDrawingBuffer`, NaN upozorenje
  2. lopte u jednom canvas-u (desktop)
  3. uređaji na dodir + lopte na mobilnom
  4. kompresija modela
- **1. Lazy učitavanje** (odluka vlasnika): `ComputersCanvas`, `EarthCanvas`, `StarsCanvas` i canvas lopti se učitavaju preko `React.lazy` + `Suspense` (fallback `null`; postojeći `CanvasLoader` se pojavljuje kad se deo učita). three.js i R3F idu u poseban chunk. Za `ComputersCanvas` vratiti da ima odbrojavanje do 100% dok se 3D kompijter ne pojavi. Da ne bi bio prazan prostor dok se čeka na prikaz kompijutera. Tekst i meni se prikazuju pre 3D-a; kad se 3D učita, sve izgleda isto. U build izlazu prijaviti veličinu glavnog i 3D chunk-a (danas jedan chunk 1,22 MB, 362 KB gzip).
- **1. Spinner**: u `src/components/Loader.jsx` klasa `canvas-load` → `canvas-loader` (ta klasa postoji u `src/index.css`), da se iznad procenta prikaže spinner kako je i bilo zamišljeno. Procenat i njegov stil ostaju.
- **1. `preserveDrawingBuffer`**: `gl={{ preserveDrawingBuffer: true }}` se uklanja iz `Ball.jsx`, `Computers.jsx` i `Earth.jsx` (nepotreban trošak) — samo ako se ništa vidljivo ne menja.
- **1. NaN upozorenje**: u konzoli se javlja `THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN`. Naći izvor; popraviti samo ako se izgled ne menja; inače prijaviti vlasniku i ostaviti.
- **2. Lopte u jednom canvas-u** (`src/components/Tech.jsx`, `src/components/canvas/Ball.jsx`):
  - jedan `<Canvas>` preko cele sekcije (apsolutno pozicioniran u kontejneru sekcije, ne `fixed` preko ekrana), drei `<View>` za svaku loptu, sa praćenjem `div`-a iste veličine i rasporeda kao danas (`w-28 h-28`, `flex flex-row flex-wrap justify-center gap-10`, `title="Uzelac Light {naziv}"`, `cursor-pointer`)
  - svaki `View` ima svoju scenu sa istim sadržajem kao danas: `ambientLight` 0.25, `directionalLight` na `[0, 0, 0.05]`, `Float` (`speed 1.75`, `rotationIntensity 1`, `floatIntensity 2`), mesh `icosahedronGeometry [1, 1]` `scale 2.75`, `meshStandardMaterial` `#fff8e6` sa `polygonOffset`, `polygonOffsetFactor -5`, `flatShading`, `Decal` sa ikonicom; kamera kao podrazumevana R3F kamera (`fov 75`, `position [0, 0, 5]`); `OrbitControls` sa `enableZoom={false}` za tu loptu
  - `frameloop="demand"` ostaje; kadar se iscrtava pri prevlačenju i pri skrolu/promeni veličine — kao danas
  - **uslovi jednakosti** (svi moraju da važe na uređaju sa mišem): (1) svaka lopta izgleda isto (boja, ikonica, svetlo, veličina); (2) prevlačenje okreće samo tu loptu; (3) dok se ništa ne dešava lopte stoje, a pri skrolu pređu u novu poziciju lebdenja, kao danas; (4) tooltip i kursor isti; (5) raspored i razmaci isti na svim širinama iznad 650 px
  - ako bilo koji uslov ne može da se ispuni → vraća se 13 posebnih canvas-a (sadašnji kod), lopte na mobilnom ostaju sličice, i to se javi vlasniku
- **3. Uređaji na dodir** — novi hook `src/hooks/useIsTouchDevice.js` (novo, nov folder `src/hooks/`): `matchMedia('(hover: none) and (pointer: coarse)')`, prati promenu. Važi za telefone i tablete; uređaji sa mišem ostaju tačno kako jesu.
  - **Lopte na dodir**: bez `OrbitControls` (prevlačenje preko lopti skroluje stranicu). Dok traje skrol i sekcija je na ekranu (`IntersectionObserver`), svaka lopta se vrti oko svoje nasumične ose; pri svakom novom skrolu (posle pauze od bar 300 ms bez skrola) svaka lopta dobija novu nasumičnu osu; posle poslednjeg skrol događaja lopte postepeno usporavaju i staju za oko 2 s. Početne vrednosti: ugaona brzina oko 4 rad/s, eksponencijalno usporavanje — Claude Code ih podešava, a vlasnik odobrava na telefonu. Kadar se iscrtava samo dok se lopte vrte (`invalidate` dok brzina nije praktično nula).
  - matematika vrćenja kao čiste funkcije u `src/utils/ballSpin.js` (novo; nasumična jedinična osa, usporavanje u vremenu, odluka „nova osa ili ista"), sa testovima
  - **Lopte na mobilnom (do 650 px)**: ako je korak 2 uspeo, sličice u `Tech.jsx` se zamenjuju 3D loptama iste veličine kao na desktop-u (`w-28 h-28`), sa ponašanjem na dodir iznad. Ako na vlasnikovom telefonu lopte ne mogu da se prikažu kako treba (ne pojave se, skrol seče, browser ponovo učita stranicu) → za do 650 px ostaju sličice kao danas
  - **Planeta** (`src/components/canvas/Earth.jsx`) na dodir: bez okretanja prstom, skrol preko nje radi; planeta se i dalje sama okreće istom brzinom i u istom smeru kao danas (`autoRotate`, proveriti brzinu u instaliranoj verziji three `OrbitControls`). Canvas ne sme da postavlja `touch-action: none`
  - **Računar** (`src/components/canvas/Computers.jsx`, tableti iznad 650 px) na dodir: bez `OrbitControls`, stoji u istom položaju kao danas; skrol preko hero-a radi. Komentari u `ComputersCanvas` ostaju na mestu
  - `src/components/Tech.jsx`: `useEffect` za `resize` dobija prazan niz zavisnosti (danas se listener skida i kači pri svakom render-u) — ili ga zamenjuje logika iz ovog feature-a
- **4. Kompresija modela** (odluka vlasnika: samo ako ništa ne pokvari):
  - alat: `npx @gltf-transform/cli` (ne u `package.json`); geometrija Meshopt, teksture u WebP (kvalitet 90), BEZ smanjivanja rezolucije tekstura i BEZ pojednostavljivanja geometrije (ne koristiti podrazumevani `optimize` koji radi i `simplify` i `resize`); Draco se ne koristi (dekoder bi se učitavao sa Google CDN-a)
  - izlaz: `public/desktop_pc/scene.glb` i `public/planet/scene.glb` (novo), pored postojećih fajlova; putanje u `Computers.jsx` i `Earth.jsx` (`./desktop_pc/scene.gltf`, `./planet/scene.gltf`) prelaze na `.glb`; proveriti da drei `useGLTF` u instaliranoj verziji sam učitava Meshopt dekoder
  - vlasnik poredi računar (prevlačenjem iz više uglova) i planetu sa uzilight.com; ako vidi razliku → probati blaže (WebP 95, pa samo Meshopt bez konverzije tekstura); ako razlika ostane → ostaju originalni fajlovi
  - tek posle odobrenja brišu se `scene.gltf`, `scene.bin` i `textures/` u oba foldera (odluka vlasnika); `license.txt` u oba foldera ostaje
  - prijaviti veličine pre i posle (danas: računar 17,2 MB u 52 fajla, planeta 3,0 MB)

## Napomene

- Audit (05.11.2026.): na desktop-u stranica pravi 16 WebGL konteksta (računar, 13 lopti, planeta, zvezde) — Chrome drži oko 16 aktivnih, na mobilnom manje; zato lopte na mobilnom mogu samo u jednom canvas-u. `OrbitControls` na dodir preuzima prevlačenje, pa danas skrol ne radi preko planete (svi telefoni i tableti) i preko hero-a (tableti).
- Provereno u Chrome-u (05.11.2026.): lopte stoje dok se ništa ne dešava, a pri skrolu se kadar ponovo iscrta.
- Test na telefonu: `npm run dev -- --host`, telefon u istoj Wi-Fi mreži otvara adresu iz reda „Network" u terminalu; ako se ne otvara, proveriti firewall (na Linux-u `sudo ufw status`) i voditi vlasnika korak po korak. Za brzu proveru ponašanja na dodir na računaru: Chrome DevTools → Toggle device toolbar (simulira dodir).
- Poređenje pre i posle radi vlasnik; Claude Code za svaki korak kaže tačno šta i gde da pogleda.
- Ovaj feature ne menja tilt kartica, timeline ni animacije sekcija (ostaju iz 01).
- Iz feature-a 01 (14.12.2026., odluka vlasnika — rešava se u koraku 1 ovog feature-a, uz spinner): posle prelaska na React 19 / R3F 9 / drei 10.7.9 konzola (i u production build-u) prijavljuje `Uncaught DOMException: Node.removeChild: The node to be removed is not a child of this node` iz drei `Html` (koristi ga `Loader.jsx`), a u dev-u i „Attempted to synchronously unmount a root while React was already rendering". Uzrok: drei `Html` pravi poseban React root i u cleanup-u ga gasi sinhrono (`target.removeChild(el)` + `currentRoot.unmount()`) usred render-a R3F-a; React 19 to ne podnosi. Ispravke nema ni na drei `master`-u. Vidljivo ništa ne kvari (pada samo loader koji tad ionako nestaje). Rešenje: loader bez drei `Html` (npr. sopstvena mala zamena bez posebnog React root-a, isti položaj, z-index i izgled), uz vlasnikovo poređenje na sporoj mreži.
- Uzrok NaN upozorenja (nađen u 01, postoji i na uzilight.com): `Stars.jsx` pravi `new Float32Array(5000)` sa `stride={3}`; 5000 nije deljivo sa 3, pa `BufferAttribute.count` nije ceo broj i poslednja tačka čita nepostojeći element niza.
- Iz feature-a 01: `THREE.Clock: This module has been deprecated` (po jednom za svaki canvas) ispisuje `@react-three/fiber` 9.8.2 iznutra — ne može da se ukloni iz koda projekta; nestaje kad fiber pređe na `THREE.Timer`.
- Iz feature-a 01 (15.12.2026., odluka vlasnika): ESLint 10 (`react-hooks/set-state-in-effect`) prijavljuje `setIsMobile(mediaQuery.matches)` u `useEffect`-u u `Computers.jsx`; privremeno je utišan sa `// eslint-disable-next-line react-hooks/set-state-in-effect`. Pravo rešenje u ovom feature-u: početna vrednost `isMobile` kroz `useState(() => window.matchMedia("(max-width: 500px)").matches)` i brisanje tog `setIsMobile` reda i `eslint-disable` komentara; za komentar „// Set the initial value of the `isMobile` state variable" pitati vlasnika (premešta se uz `useState` ili briše).

## Odluke vlasnika (05.11.2026.)

1. Sav 3D i svi efekti moraju da ostanu; kompresija samo ako ništa ne pokvari, i po cenu MB
2. Lopte u jednom canvas-u samo ako se ništa ne razlikuje; inače 13 canvas-a
3. Lopte i na mobilnom ako uspe jedan canvas; inače sličice
4. Na dodir: lopte se vrte dok traje skrol, svaka u svom nasumičnom pravcu, nov pravac pri svakom novom skrolu, staju za ~2 s
5. Važi za sve uređaje na dodir (i tablete); uređaji sa mišem ostaju kao danas
6. Na dodir: bez prevlačenja preko planete i računara; planeta se i dalje sama okreće, računar stoji
7. 3D se učitava posle teksta; spinner se popravlja
8. Poređenje radi vlasnik svojim okom, bez alata za screenshot-ove

## Testiranje

1. Vitest: `src/utils/ballSpin.js` — osa je jedinične dužine; brzina pada na praktično nulu za ~2 s; nova osa samo posle pauze od 300 ms
2. Desktop (miš), poređenje sa uzilight.com na 768 i 1440 px: hero računar (prevlačenje), 13 lopti (svaka se okreće prevlačenjem, stoje dok se ništa ne dešava), planeta se sama okreće i prevlači, zvezde; loader sa spinnerom pri sporoj mreži (DevTools → Network → Slow 4G)
3. DevTools device toolbar (dodir): skrol preko lopti, planete i hero-a radi; lopte se vrte dok traje skrol i staju za ~2 s
4. Vlasnikov telefon (`--host`): planeta i zvezde rade, skrol preko planete radi, lopte se prikazuju i vrte (ili su sličice, ako test ne prođe)
5. `npm run build`: 3D je u posebnom chunk-u; prijavljene veličine pre i posle
6. Posle kompresije: računar i planeta izgledaju isto (vlasnik odobrio); stari fajlovi obrisani, `license.txt` ostao
7. `npm run lint`, `npm run test`, `npm run build` prolaze

## Reference

- @context/project-overview.md (poglavlje 9)
- @context/coding-standards.md (3D)
- @context/features/01-upgrade-zavisnosti-done.md
- https://drei.docs.pmnd.rs (View, useGLTF, OrbitControls) · https://gltf-transform.dev/cli (proveriti aktuelne verzije)
