# Viftefabrikken.no

Statisk nettside (ren HTML/CSS/JS, ingen byggesteg) for Viftefabrikken næringspark, eid av Oroeiendom AS.

## Publisering
- Netlify publiserer automatisk alt som pushes til `main`. Publiseringsmappe: roten av repoet. Ingen build-kommando.
- Domene: www.viftefabrikken.no
- Endringer blir synlige ca. 1 minutt etter push til `main`.

## Struktur
- `index.html` – forside
- `kontor/` (Arealer), `om-naeringsparken/`, `beliggenhet/`, `kontakt/`, `personvern/`, `takk/` (etter skjema), `404.html`
- `assets/css/style.css`, `assets/js/main.js`, `assets/img/`
- `_headers` – sikkerhetsheadere (CSP: kun egne skript, Google Fonts, OpenStreetMap-kart)
- `_redirects` – videresending fra gamle Kvass-adresser

## Viktig
- Kontaktskjemaet på `kontakt/` bruker Netlify Forms (`data-netlify="true"`). Ikke fjern disse attributtene.
- Kontaktperson: Jørgen Haug (jh@oroeiendom.no). Innsendinger fra kontaktskjemaet varsles på e-post via Netlify (Forms → Form notifications), ikke fra repoet. Personvern: Oroeiendom AS (org.nr. 926 109 936).
- Språk: norsk bokmål.
- Felles elementer (meny, bunntekst) ligger kopiert i hver HTML-fil – endringer der må gjøres i alle sidene.
- Repoet er **offentlig** (nødvendig for Netlify gratisplan). Legg aldri passord, nøkler eller personopplysninger utover det som står på nettsiden inn i repoet.
