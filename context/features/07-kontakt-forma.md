# 07 — Kontakt forma

## Pregled

Faza 2, fajl 2/4. Popravlja bagove forme iz audita i dodaje besplatnu zaštitu od spama u kodu. EmailJS ostaje, imena env varijabli i polja forme ostaju, template se ne menja, a mejlovi i dalje stižu vlasniku repoa. Izgled forme se ne menja.

## Zahtevi

- **Slanje** (`src/components/Contact.jsx`, `handleSubmit`):
  - `emailjs.sendForm(SERVICE_BASE, TEMPLATE_BASE, formRef.current, { publicKey: PUBLIC_BASE, blockHeadless: true, limitRate: { id: 'contact-form', throttle: 30000 } })` — proveriti tačna imena opcija u README-u instalirane verzije `@emailjs/browser` 5
  - poziv je u `try`/`catch`: ako `sendForm` baci grešku odmah (npr. fali env varijabla, pa EmailJS baca „The public key is required"), prikazuje se postojeća poruka o grešci i `loading` se vraća na `false` — dugme nikad ne ostaje na „Sending…"
  - uspeh → postojeća poruka o uspehu, forma se prazni (`formRef.current.reset()`)
  - greška (uključujući 451 za headless browser i 429 za `limitRate`) → postojeća poruka o grešci; forma se NE prazni, unos ostaje
  - `e.target.reset()` koji se danas poziva odmah posle slanja (i kod greške) se uklanja
  - `console.log(error)` → `if (import.meta.env.DEV) console.error(error)`
- **Dugme**: `disabled={loading}` dok traje slanje; izgled ostaje isti (tekst „Sending…" / prevod kao danas); ako browser dugmetu u `disabled` stanju menja izgled, vratiti isti izgled klasama.
- **Ograničenja dužine** (HTML `maxLength`): `user_name` 100, `subject` 150, `message` 3000. `user_email` ostaje `type="email"` bez dodatnog limita. `required` ostaje na svim poljima.
- **Honeypot**: skriveno `input` polje bez `name` atributa (da ga `sendForm` ne pošalje EmailJS-u), čita se preko `ref`-a; vizuelno van ekrana (ne `display: none`), `tabIndex={-1}`, `autoComplete="off"`, `aria-hidden="true"`. Ako je popunjeno → prikazuje se postojeća poruka o uspehu, forma se prazni, a ništa se ne šalje.
- **Logika** kao čiste funkcije u `src/utils/contactForm.js` (novo; npr. `isHoneypotFilled(value)`, konstante `CONTACT_LIMITS = { name: 100, subject: 150, message: 3000 }`, `CONTACT_THROTTLE_MS = 30000`), sa testovima; `Contact.jsx` ih koristi.
- **Poruke**: koriste se postojeći tekstovi iz `contact.*` u prevodima (uspeh i greška); nema novih tekstova.
- **Vercel env**: voditi vlasnika klik po klik da u Vercel projektu (Settings → Environment Variables — proveriti aktuelni UI u Vercel dokumentaciji) proveri da su sve tri `VITE_REACT_APP_PUBLIC_*` varijable postavljene za Production i za Preview (imena se ne lepe sa vrednostima u chat). Bez Preview vrednosti forma na Preview deployment-u prikazuje grešku — to je očekivano ponašanje posle ovog feature-a, ne bag.

## Napomene

- Audit (05.11.2026.): kad fali env varijabla, `sendForm` sinhrono baca grešku i dugme zauvek stoji na „Sending…"; `e.target.reset()` briše poruku i kad slanje ne uspe; nema zaštite od dvostrukog slanja; `console.log` u produkciji; nema zaštite od spama. EmailJS free plan: 200 zahteva mesečno, allowlist domena tek na plaćenim planovima.
- `limitRate` pamti vreme poslednjeg slanja u `localStorage` browser-a posetioca; drugo slanje u roku od 30 s dobija postojeću poruku o grešci.
- Polja forme (`user_name`, `user_email`, `subject`, `message`) su deo EmailJS template-a — ne preimenovati.
- Escape za zatvaranje popup-a je u feature-u 09.
- Ovaj feature ne menja tekstove poruka (ispravka „Somthing" je u 03).

## Odluke vlasnika (05.11.2026.)

1. Honeypot
2. `blockHeadless` i `limitRate` sa 30 s, uz postojeću poruku o grešci
3. Ime do 100, naslov do 150, poruka do 3000 znakova
4. Dugme `disabled` dok se šalje; forma se prazni samo posle uspeha; greška nikad ne ostavlja „Sending…"
5. Bez skrivenog polja `language`; template se ne menja
6. Mejlovi stižu vlasniku; imena env varijabli ostaju ista

## Testiranje

1. Vitest: `src/utils/contactForm.js` — honeypot (prazno, razmaci, popunjeno), konstante limita; `vi.mock('@emailjs/browser')` ako se testira i funkcija koja poziva slanje
2. Uspešno slanje: mejl stiže vlasniku sa svim poljima; forma se isprazni; poruka o uspehu
3. Drugo slanje odmah posle → poruka o grešci, unos ostaje; posle 30 s ponovo radi
4. Privremeno preimenovana env varijabla u lokalnom env fajlu (pa vraćena) → poruka o grešci, dugme se vraća na „Send"
5. Brz dvoklik na „Send" → jedno slanje
6. Popunjen honeypot (iz DevTools konzole) → poruka o uspehu, mejl NE stiže
7. U polje imena ne može da se upiše više od 100 znakova (isto za naslov i poruku)
8. Izgled forme isti kao na uzilight.com (vlasnik uporedi)
9. `npm run lint`, `npm run test`, `npm run build` prolaze

## Reference

- @context/project-overview.md (poglavlja 10, 12)
- @context/coding-standards.md (Validacija, Error Handling)
- @context/features/01-upgrade-zavisnosti.md
- README `@emailjs/browser` (opcije `blockHeadless`, `limitRate`) · https://www.emailjs.com/docs/ · Vercel dokumentacija za Environment Variables (proveriti aktuelni UI)
