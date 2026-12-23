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
- Leistungsseiten: `src/data/servicePages.ts`
- Portfolio-Bilder: `src/assets/portfolio/` (Kategorie + Alt-Text in `src/data/portfolio.ts`)
- Seiten: `src/pages/`

Jeder Push auf `main` wird automatisch auf GitHub Pages veröffentlicht.

## Eigene Domain (svenrohr-fotografie.ch)

DNS liegt bei Hostpoint. MX-Einträge (E-Mail) nicht verändern.

1. In GitHub: Settings → Pages → Custom domain `www.svenrohr-fotografie.ch` eintragen
2. Bei Hostpoint: CNAME `www` → `svenrohr.github.io`
3. Bei Hostpoint: die vier Squarespace-A-Einträge der Hauptdomain ersetzen durch
   `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
4. In `astro.config.mjs` `OWN_DOMAIN = true` setzen und pushen
5. Sobald das Zertifikat bereit ist: «Enforce HTTPS» aktivieren
6. Erst wenn alles läuft: Squarespace kündigen

## Nach dem Umzug: gefunden werden

1. Google Search Console: Domain bestätigen, `sitemap-index.xml` einreichen
2. Bing Webmaster Tools: dasselbe
3. Google-Unternehmensprofil als Fotograf anlegen und Kundinnen und Kunden um echte Bewertungen bitten
4. Einträge mit identischem Namen und identischer Adresse auf local.ch und search.ch
5. Link zur Website in Instagram- und LinkedIn-Profil
