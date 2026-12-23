import { SERVICES } from './site';

/** Inhalte der Leistungs-Unterseiten. `path` = Suchbegriff in der URL. */
const details: Record<string, { path: string; role: string; metaTitle: string; description: string; intro: string; points: string[]; projects: string[]; faq: { q: string; a: string }[] }> = {
  portrait: {
    path: 'portraitfotografie',
    role: 'Portraitfotograf',
    metaTitle: 'Portraitfotograf Aargau – Business & Outdoor',
    description: 'Portraitfotograf im Aargau: Business-Portraits, Mitarbeiterfotos, Bewerbungsfotos und Outdoor-Shootings mit Sven Rohr – in Brugg, Lenzburg, Baden und Aarau.',
    intro: 'Sven Rohr ist Portraitfotograf aus Scherz bei Brugg. Er fotografiert Business-Portraits und Mitarbeiterfotos für Unternehmen sowie persönliche Portraits und Paarshootings in der Natur.',
    points: ['Business-Portraits und Headshots für Website und LinkedIn', 'Einheitliche Mitarbeiterfotos für ganze Teams', 'Bewerbungsfotos', 'Paarshootings', 'Outdoor-Portraits, auch mit Pferd'],
    projects: ['business-portraits', 'portrait-mit-pferd'],
    faq: [
      { q: 'Fotografierst du Mitarbeiterportraits für Firmen im Aargau?', a: 'Ja. In meinem Portfolio findest du eine Serie mit einheitlichen Business-Portraits auf neutralem Hintergrund. Schreib mir, wie viele Personen fotografiert werden sollen und wo.' },
      { q: 'Sind Portraits auch draussen möglich?', a: 'Ja, sehr gerne. Ich bin oft in der Natur und in den Bergen unterwegs, und Outdoor-Portraits gehören zu meinen liebsten Shootings.' },
    ],
  },
  hochzeit: {
    path: 'hochzeitsfotografie',
    role: 'Hochzeitsfotograf',
    metaTitle: 'Hochzeitsfotograf Aargau – ehrliche Reportage',
    description: 'Hochzeitsfotograf im Aargau: Sven Rohr begleitet eure Trauung, das Paarshooting und das Fest – in Brugg, Lenzburg, Baden, Aarau und der ganzen Schweiz.',
    intro: 'Sven Rohr begleitet Hochzeiten im Kanton Aargau und in der ganzen Schweiz als Fotograf. Im Mittelpunkt stehen echte Momente statt gestellter Szenen.',
    points: ['Vorbereitungen', 'Trauung und Gratulationen', 'Paarshooting', 'Gruppen- und Familienfotos', 'Apéro und Fest'],
    projects: ['portrait-mit-pferd', 'bergseen'],
    faq: [
      { q: 'Hast du Erfahrung mit Hochzeiten?', a: 'Ja, ich habe bereits Hochzeiten fotografisch begleitet. Im Online-Portfolio findest du derzeit andere Arbeiten – frag mich bei Interesse einfach direkt nach Hochzeitsbildern.' },
      { q: 'Kommst du für unsere Hochzeit auch ausserhalb des Aargaus?', a: 'Ja, für Hochzeiten bin ich in der ganzen Schweiz unterwegs. Schreib mir Datum und Ort, dann kläre ich die Verfügbarkeit.' },
    ],
  },
  event: {
    path: 'eventfotografie',
    role: 'Eventfotograf',
    metaTitle: 'Eventfotograf Aargau – Firmen & Vereine',
    description: 'Eventfotograf im Aargau für Firmenanlässe, Berufsmessen, Vereinsanlässe und Feiern. Sven Rohr fotografiert in Brugg, Lenzburg, Baden, Aarau und Umgebung.',
    intro: 'Sven Rohr fotografiert Firmenanlässe, Berufsmessen, Vereinsanlässe und private Feiern im Kanton Aargau und in der ganzen Schweiz.',
    points: ['Firmenanlässe', 'Berufsmessen', 'Vereinsanlässe', 'Private Feiern', 'Gruppen- und Teamfotos'],
    projects: ['car-meet-am-pass', 'rettungsschwimmen'],
    faq: [
      { q: 'Welche Events hast du bereits fotografiert?', a: 'Unter anderem Berufsmessen, Rettungsschwimmer-Wettkämpfe, Auto-Treffen, Hochzeiten und Auftritte einer Band.' },
      { q: 'Wofür kann ich die Eventfotos verwenden?', a: 'Eventfotos eignen sich zum Beispiel für Website, Social Media und Medienmitteilungen. Sag mir bei der Anfrage, was du brauchst.' },
    ],
  },
  sport: {
    path: 'sportfotografie',
    role: 'Sportfotograf',
    metaTitle: 'Sportfotograf Aargau – Wettkampf & Verein',
    description: 'Sportfotograf im Aargau: Sven Rohr fotografiert Wettkämpfe, Schwimmsport, Rettungsschwimmen und Vereinsanlässe – mit Blick für Tempo und Emotion.',
    intro: 'Sven Rohr ist Sportfotograf aus dem Aargau mit Erfahrung bei Schwimm- und Rettungsschwimmer-Wettkämpfen – im Hallenbad und im Freibad.',
    points: ['Wettkämpfe und Turniere', 'Schwimmsport und Rettungsschwimmen', 'Teamfotos für Vereine', 'Actionbilder von Athletinnen und Athleten', 'Siegerehrungen und Emotionen'],
    projects: ['rettungsschwimmen', 'schwimmsport'],
    faq: [
      { q: 'Welche Sportarten fotografierst du?', a: 'In meinem Portfolio siehst du vor allem Schwimmsport und Rettungsschwimmen. Anfragen für andere Sportarten sind ebenfalls willkommen.' },
      { q: 'Machst du auch Teamfotos für Vereine?', a: 'Ja. Teamfotos lassen sich gut mit der Begleitung eines Wettkampfs oder Vereinsanlasses verbinden.' },
    ],
  },
  konzert: {
    path: 'konzertfotografie',
    role: 'Konzertfotograf',
    metaTitle: 'Konzertfotograf Aargau – Bands & Live',
    description: 'Konzertfotograf im Aargau: Live-Auftritte, Bandfotos und Promo-Shootings mit Sven Rohr – für Musikerinnen, Musiker und Bands in der ganzen Schweiz.',
    intro: 'Sven Rohr fotografiert Konzerte und Bands im Aargau und in der ganzen Schweiz. Eine Band begleitet er regelmässig an Auftritten und Veranstaltungen.',
    points: ['Live-Auftritte', 'Bandfotos und Promo-Shootings', 'Backstage-Momente', 'Bilder für Social Media'],
    projects: ['nachts-an-der-tankstelle', 'car-meet-am-pass'],
    faq: [
      { q: 'Hast du Erfahrung mit Bands?', a: 'Ja, ich fotografiere regelmässig für eine Band und begleite deren Auftritte und Veranstaltungen.' },
      { q: 'Machst du auch Promo-Bilder ausserhalb von Konzerten?', a: 'Ja, Promo-Shootings sind auch unabhängig von einem Auftritt möglich – zum Beispiel an einer Location, die zu eurer Musik passt.' },
    ],
  },
  fahrzeug: {
    path: 'fahrzeugfotografie',
    role: 'Autofotograf',
    metaTitle: 'Autofotograf Aargau – Fahrzeugfotografie',
    description: 'Autofotograf im Aargau: Fahrzeugfotografie von Sven Rohr – Tuning-Autos, Detailaufnahmen, Nachtaufnahmen und Car Meets für Private, Clubs und Händler.',
    intro: 'Sven Rohr fotografiert Autos und Fahrzeuge im Aargau und in der ganzen Schweiz: auf Passstrassen, bei Nacht an der Tankstelle und an Auto-Treffen.',
    points: ['Einzelshootings an passender Location', 'Nachtaufnahmen', 'Detailaufnahmen von Felgen, Motor und Emblem', 'Car Meets und Club-Ausfahrten', 'Verkaufsbilder'],
    projects: ['car-meet-am-pass', 'nachts-an-der-tankstelle', 'car-details'],
    faq: [
      { q: 'Wo finden Auto-Shootings statt?', a: 'Dort, wo es zum Fahrzeug passt. Im Portfolio siehst du zum Beispiel Passstrassen, eine Tankstelle bei Nacht und Aufnahmen im Grünen.' },
      { q: 'Fotografierst du auch Car Meets?', a: 'Ja, Auto-Treffen und gemeinsame Ausfahrten fotografiere ich gerne – vom Gesamtbild bis zum Detail.' },
    ],
  },
};

export const SERVICE_PAGES = SERVICES.map((s) => ({ ...s, ...details[s.slug], href: `/leistungen/${details[s.slug].path}/` }));
