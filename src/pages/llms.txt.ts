import type { APIRoute } from 'astro';
import { SITE, FAQ } from '../data/site';
import { SERVICE_PAGES } from '../data/servicePages';
import { PROJECTS } from '../data/projects';

export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const u = (p: string) => new URL(`${base}${p}`, site).href;
  const body = `# ${SITE.name}

> ${SITE.person} ist Fotograf aus ${SITE.city} im Kanton ${SITE.region} (Schweiz). Er fotografiert seit ${SITE.since} Portraits und Business-Headshots, Hochzeiten, Events und Firmenanlässe, Sportanlässe (u. a. Rettungsschwimmer-Wettkämpfe), Konzerte/Bands und Fahrzeuge – in der Region ${SITE.areas.slice(0, 7).join(', ')} und in der ganzen Schweiz.

Einsatzgebiet: Brugg, Lenzburg, Baden, Aarau und Umgebung; Hochzeiten, Events und Projekte in der ganzen Schweiz. Sprache: Deutsch.

## Kontakt
- E-Mail: ${SITE.email}
- Adresse: ${SITE.street}, ${SITE.zip} ${SITE.city}, Schweiz
- Instagram: ${SITE.instagram}
- LinkedIn: ${SITE.linkedin}
- Anfrage/Buchung: ${u('/kontakt/')}

## Leistungen
${SERVICE_PAGES.map((s) => `- [${s.title}](${u(s.href)}): ${s.intro} Dazu gehören: ${s.points.join(', ')}.`).join('\n')}

## Seiten
- [Startseite](${u('/')})
- [Portfolio](${u('/portfolio/')}): Sport, Business-Portraits, Fahrzeuge, Landschaft, Städte
- [Leistungen](${u('/leistungen/')})
- [Über mich](${u('/uber-mich/')})
- [FAQ](${u('/faq/')})
- [Kontakt](${u('/kontakt/')})

## Projekte (Portfolio)
${PROJECTS.map((p) => `- [${p.title}](${u('/portfolio/' + p.slug + '/')}) – ${p.category}: ${p.description}`).join('\n')}

## Häufige Fragen
${FAQ.map((f) => `### ${f.q}\n${f.a}`).join('\n\n')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
