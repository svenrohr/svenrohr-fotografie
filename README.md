# Sven Rohr Fotografie – Website

Astro-Website für Sven Rohr Fotografie, gehostet auf GitHub Pages.

## Lokal starten

```sh
npm install
npm run dev
```

Dann http://localhost:4321/svenrohr-fotografie/ öffnen.

## Inhalte bearbeiten

- Texte, Kontakt, Leistungen, FAQ: `src/data/site.ts`
- Portfolio-Bilder: `src/assets/portfolio/` (Kategorie + Alt-Text in `src/data/portfolio.ts`)
- Seiten: `src/pages/`

Jeder Push auf `main` wird automatisch auf GitHub Pages veröffentlicht.

## Eigene Domain (svenrohr-fotografie.ch)

1. In `astro.config.mjs`: `site: 'https://www.svenrohr-fotografie.ch'` und `base: '/'`
2. Datei `public/CNAME` mit Inhalt `www.svenrohr-fotografie.ch` anlegen
3. Beim Domain-Anbieter einen CNAME-Eintrag `www` → `svenrohr.github.io` setzen
4. In GitHub: Settings → Pages → Custom domain eintragen, «Enforce HTTPS» aktivieren
