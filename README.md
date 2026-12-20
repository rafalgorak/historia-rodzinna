# Kronika Rodzinna (`historia-rodzinna`)

Prywatne repozytorium robocze ze stroną rodzinną i interaktywnym drzewem genealogicznym:
**Baranowie, Górakowie, Wytrykowscy, Zakrzewscy, Kobrzakowie, Rybakowie, Mirkowie, Więckowie, Fryniowie i Sitkowie**.

*Stan danych: 20 grudnia 2026 r. Strona zawiera wyłącznie przodków historycznych (bez szczegółowych danych osób żyjących).*

## Zawartość witryny
- **`index.html`** — strona główna z 5 widokami:
  1. **Kronika** — wprowadzenie, 4 główne gałęzie i oś czasu od ok. 1795 r.
  2. **Drzewo rodzinne** — interaktywne drzewo z połączeniami SVG, wyszukiwarką, filtrami (`Linie główne`, `Groby`, `Zagadki [?]`) i panelem źródeł.
  3. **Opowieści gałęzi** — 4 zredagowane rozdziały narracyjne dla rodziny i dzieci.
  4. **Archiwum skanów** — 14 odczytanych skanów metrykalnych z powiększanym podglądem (lightbox) oraz 2 opracowania PDF.
  5. **Mogiły i kwerendy** — potwierdzone groby, tropy cmentarne i kolejka archiwów/USC.
- **`css/style.css`** — czysty CSS w ciepłym, archiwalno-redakcyjnym stylu.
- **`js/data.js`** — wszystkie zweryfikowane dane źródłowe (`[dok]`, `[rodz]`, `[?]`) w jednym pliku (łatwa edycja i rozbudowa).
- **`js/app.js`** — logika nawigacji, drzewa SVG, wyszukiwania i galerii.
- **`assets/skany/`, `assets/thumbs/`, `assets/dokumenty/`** — skany metryk, miniatury i dokumenty PDF.

## Jak opublikować stronę (gdy będzie gotowa)
1. **Darmowy GitHub Pages (publiczny link):** w ustawieniach repozytorium (`Settings → General → Danger Zone`) zmień widoczność na *Public*, a następnie w `Settings → Pages` wybierz `Deploy from a branch → main → / (root)`. Strona pojawi się pod adresem `https://rafalgorak.github.io/historia-rodzinna/`.
2. **Prywatny podgląd / strona z hasłem (bez upubliczniania repo):** podłącz to prywatne repozytorium do darmowego **Cloudflare Pages** lub **Netlify** (automatyczny deploy po każdym commicie).
3. **Podgląd lokalny na komputerze:** pobierz repozytorium i otwórz `index.html` w dowolnej przeglądarce (lub uruchom `python3 -m http.server 8000`).
