# 00 — Alati i radni tok

## Pregled

Faza 0, fajl 1/2. Postavlja radni tok iz camera-motion i jovic-dev na uzelac_web: `develop` branch, context fajlovi i skills, Prettier sa jednim commit-om koji formatira ceo projekat, `engines`, `.env.example` i osnovna higijena repoa. Ponašanje i izgled sajta se ne menjaju. Vitest i ESLint ne ulaze ovde, nego u feature 01 (aktuelni Vitest traži Vite ≥6.4, a projekat je još na Vite 4).

## Zahtevi

- **Branch-evi**: iz `master`-a napraviti `develop` i push-ovati ga; zatim iz `develop`-a napraviti `feature/alati-i-radni-tok`. Ovo je jedini put da se `develop` pravi iz `master`-a — posle toga `master` se ne dira.
- **Context fajlovi i skills**: `CLAUDE.md`, `AGENTS.md`, `context/`, `.claude/skills/`, `.github/PULL_REQUEST_TEMPLATE.md` — vlasnik ih je ubacio u repo pre starta (još nisu commit-ovani). Idu u prvi commit ovog feature-a, bez izmena; ako nešto u njima ne odgovara stanju repoa → pitati, ne ispravljati.
- **Node**: proveriti `node -v` (i `uname -s` za operativni sistem). Minimum je 22.12 (Vite 8 iz feature-a 01 traži `^20.19` ili `>=22.12`). Ako je verzija niža, voditi vlasnika kroz instalaciju aktuelnog LTS-a za njegov sistem (na Linux-u preko `nvm`), korak po korak.
- **`engines`** u `package.json`: `"engines": { "node": ">=22.12.0" }`. Vercel uzima Node verziju iz `engines` (ima prednost nad podešavanjem u Vercel projektu), pa vlasnik u Vercel-u ništa ne menja.
- **`.gitignore`**: postojeći sadržaj ostaje; dodati `.env*` sa izuzetkom `!.env.example` i `.vercel`. Pre toga proveriti `git ls-files | grep -i env` — ako je neki env fajl već commit-ovan, stati i reći vlasniku (u auditu nije nađen).
- **`.env.example`**: tri postojeće varijable, prazne vrednosti, kratak komentar na engleskom:
  ```
  # EmailJS (public by design — used in the browser)
  VITE_REACT_APP_PUBLIC_SERVICE_KEY=
  VITE_REACT_APP_PUBLIC_TEMPLATE_KEY=
  VITE_REACT_APP_PUBLIC_MAIN_PUBLIC_KEY=
  ```
  Imena se ne menjaju (odluka vlasnika). Proveriti kako se lokalni env fajl zove: `ls -a | grep -i env` (ispisuje samo imena fajlova) i to upisati u README.
- **Prettier**: `prettier` kao devDependency; skripte `"format": "prettier --write ."` i `"format:check": "prettier --check ."`.
  - `.prettierrc` (isti kao u camera-motion):
    ```json
    {
      "semi": true,
      "singleQuote": false,
      "jsxSingleQuote": false,
      "tabWidth": 2,
      "useTabs": false,
      "trailingComma": "es5",
      "printWidth": 100,
      "arrowParens": "always",
      "bracketSpacing": true
    }
    ```
  - `.editorconfig` (isti kao u camera-motion):
    ```
    root = true

    [*]
    charset = utf-8
    indent_style = space
    indent_size = 2
    end_of_line = lf
    insert_final_newline = true
    trim_trailing_whitespace = true
    ```
  - `.prettierignore`: `context/`, `.claude/`, `public/`, `dist/`, `package-lock.json`
- **`.vscode/settings.json`**: postojeći `workbench.colorCustomizations` i `peacock.color` ostaju kakvi jesu; dodaju se `"editor.defaultFormatter": "esbenp.prettier-vscode"` i `"editor.formatOnSave": true`. Ako vlasnik nema Prettier ekstenziju u VS Code-u, voditi ga kroz instalaciju klik po klik (Extensions panel, „Prettier - Code formatter").
- **Formatirajući commit**: posle commit-a sa context fajlovima i alatima, posebno: `npm run format`, pa commit `style: format codebase with prettier`. U tom commit-u ne sme biti nikakva druga izmena. Pre commit-a: `git diff --stat`, `npm run build` prolazi, a na uzorku fajlova (`src/components/canvas/Computers.jsx`, `src/components/parts_of_components/ProjectCard.jsx`, `src/index.css`) proveriti da je tekst komentara ostao identičan (Prettier sme da menja samo razmake, prelome i navodnike u kodu).
- **README**: postojeći tekst ostaje netaknut; na kraj se dodaje sekcija na engleskom „Development" — preduslovi (Node ≥22.12), `npm install`, `npm run dev`, `npm run build`, `npm run preview`, `npm run format` / `format:check`, ime lokalnog env fajla i `.env.example`, radni tok sa branch-evima (`develop`, `feature/*`, `fix/*`; `master` je produkcija na Vercel-u).
- **Lint**: ne dirati u ovom feature-u (stara ESLint 8 konfiguracija; nova dolazi u 01).

## Napomene

- Audit (05.11.2026.): repo nema Prettier, `.editorconfig`, testove, CI ni `engines`; `.gitignore` ignoriše samo `.env` i `*.local`; nijedan env fajl nije commit-ovan.
- Formatirajući commit je namerno odvojen, da budući review i `git blame` ostanu čitljivi. Prettier će zameniti jednostruke navodnike dvostrukim u svim JS fajlovima — to je očekivano.
- Redosled commit-ova: (1) context fajlovi, skills i PR template; (2) alati — `.gitignore`, `.env.example`, Prettier konfiguracija, `.vscode/settings.json`, `engines`, README; (3) formatiranje celog projekta. Tačne poruke predložiti vlasniku pre svakog commit-a.
- Ovaj feature ne menja nijednu zavisnost osim dodavanja `prettier` (upgrade je feature 01).

## Odluke vlasnika (05.11.2026.)

1. Radni tok kao u camera-motion i jovic-dev; Prettier sa jednim formatirajućim commit-om
2. `.vscode/settings.json`: Peacock boje ostaju, dodaje se Prettier kao default formatter i `formatOnSave`
3. README: postojeći tekst ostaje, nova sekcija na engleskom na kraju
4. Imena env varijabli ostaju ista

## Testiranje

1. `npm run format:check` prolazi posle formatirajućeg commit-a
2. `npm run build` prolazi; `npm run dev` — sajt lokalno izgleda i radi isto kao uzilight.com (vlasnik uporedi hero, meni, kontakt formu)
3. `git ls-files | grep -i env` pokazuje samo `.env.example`
4. `git log --oneline develop` pokazuje tri commit-a ovog feature-a, a `master` je netaknut

## Reference

- @context/project-overview.md (poglavlja 3, 5, 12, 13)
- @context/coding-standards.md (Formatting)
- @context/ai-interaction.md (Workflow, Branching, Commits)
- https://prettier.io/docs/ (proveriti aktuelnu verziju)
