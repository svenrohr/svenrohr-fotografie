import type { ImageMetadata } from 'astro';
import { PORTFOLIO } from './portfolio';
import carGreen from '../assets/site/home-1.jpg';
import carWheel from '../assets/site/home-2.jpg';
import carSilver from '../assets/site/home-3.jpg';

type Img = { src: ImageMetadata; alt: string };
const p = (...nums: number[]): Img[] => nums.map((n) => ({ src: PORTFOLIO[n - 1].src, alt: PORTFOLIO[n - 1].alt }));

export type Project = {
  slug: string;
  title: string;
  category: string;
  tags: string[];
  description: string;
  cover: Img;
  images: Img[];
};

const raw: Omit<Project, 'cover'>[] = [
  {
    slug: 'rettungsschwimmen',
    tags: ['Sportfotografie', 'Wettkampf', 'Action'],
    title: 'Rettungsschwimmen',
    category: 'Sport',
    description: 'Wettkampftage im Rettungsschwimmen: Startsprünge, Bojen-Transporte und volle Konzentration im Becken. Ich war mittendrin, um Tempo, Teamgeist und die Emotionen der Athletinnen und Athleten festzuhalten.',
    images: [...p(24, 23, 63, 62, 67, 40, 22)],
  },
  {
    slug: 'nachts-an-der-tankstelle',
    tags: ['Fahrzeugfotografie', 'Nachtfotografie'],
    title: 'Nachts an der Tankstelle',
    category: 'Fahrzeuge',
    description: 'Eine Nachtserie im Neonlicht: Die beleuchtete Tankstelle wird zur Bühne für Autos, Kontraste und Stimmung. Lange Belichtungen, klare Linien und das typische Orange der Nacht.',
    images: p(10, 1, 9, 11),
  },
  {
    slug: 'schwimmsport',
    tags: ['Sportfotografie', 'Hallenbad', 'Team'],
    title: 'Schwimmsport',
    category: 'Sport',
    description: 'Kraul, Spritzwasser und Jubel im Ziel: Eine Serie aus dem Hallenbad, die zeigt, wie viel Kraft und Emotion in jedem Rennen steckt – vom Teamfoto bis zum letzten Zug.',
    images: p(68, 69, 64, 65, 66, 60, 61),
  },
  {
    slug: 'business-portraits',
    tags: ['Business-Portrait', 'Mitarbeiterfotos', 'Headshots'],
    title: 'Business Portraits',
    category: 'Portrait',
    description: 'Einheitliche, sympathische Mitarbeiterportraits für ein Unternehmen – auf neutralem Hintergrund, mit natürlichem Lächeln und professionellem Auftritt für Website, LinkedIn und Medien.',
    images: p(53, 48, 49, 54, 55, 57, 50, 51, 52, 56, 58, 59),
  },
  {
    slug: 'car-meet-am-pass',
    tags: ['Fahrzeugfotografie', 'Event', 'Outdoor'],
    title: 'Car Meet am Pass',
    category: 'Fahrzeuge',
    description: 'Tuning-Autos, Passstrassen und Bergkulisse: Unterwegs mit der Car-Community – von der Fahrt über den Pass bis zum Shooting im Grünen.',
    images: [{ src: carSilver, alt: 'Silberner VW Golf im Grünen – Fahrzeugfotografie Sven Rohr' }, ...p(20, 19, 21), { src: carGreen, alt: 'Grüner VW Golf mit offener Motorhaube am Car-Event – Sven Rohr Fotografie' }],
  },
  {
    slug: 'portrait-mit-pferd',
    tags: ['Portrait', 'Outdoor', 'Tierfotografie'],
    title: 'Portrait mit Pferd',
    category: 'Portrait',
    description: 'Ein sommerliches Outdoor-Shooting mit Pferd: Weiches Licht, viel Grün und die besondere Verbindung zwischen Mensch und Tier.',
    images: p(71, 70, 72),
  },
  {
    slug: 'zuerich-von-oben',
    tags: ['Stadtfotografie', 'Architektur'],
    title: 'Zürich von oben',
    category: 'Städte',
    description: 'Die Stadt im Morgenlicht: Blicke über Dächer, Türme und Hochhäuser – Zürich als Mischung aus Altstadt, Moderne und See.',
    images: p(28, 27, 29, 31, 33, 30),
  },
  {
    slug: 'bergseen',
    tags: ['Landschaft', 'Natur', 'Alpen'],
    title: 'Bergseen',
    category: 'Landschaft',
    description: 'Türkisfarbene Seen, klare Luft und Gipfel im Hintergrund. Ich bin oft in den Bergen unterwegs – diese Serie zeigt einige meiner liebsten Orte.',
    images: p(8, 7, 12, 13, 16, 2, 3),
  },
  {
    slug: 'car-details',
    tags: ['Fahrzeugfotografie', 'Detail'],
    title: 'Car Details',
    category: 'Fahrzeuge',
    description: 'Carbon, Emblem, Felge, Öldeckel: Die Details machen ein Auto aus. Nahaufnahmen, die zeigen, mit wie viel Liebe Fahrzeuge gebaut und gepflegt werden.',
    images: [...p(36, 35, 37), { src: carWheel, alt: 'BBS-Felge mit verbreitertem Kotflügel – Autofotografie Sven Rohr' }],
  },
  {
    slug: 'herbst-in-den-bergen',
    tags: ['Landschaft', 'Architektur'],
    title: 'Herbst in den Bergen',
    category: 'Landschaft',
    description: 'Goldene Lärchen, Bergdörfer und Kirchtürme: Eine Herbstreise durch die Alpen, mit Blick für Farben, Architektur und kleine Details.',
    images: p(17, 14, 15, 18, 6),
  },
  {
    slug: 'see-und-alpen',
    tags: ['Landschaft', 'Panorama'],
    title: 'See & Alpen',
    category: 'Landschaft',
    description: 'Wenn die Alpenkette über dem See auftaucht: Panoramen, Laternen vor blauem Himmel und Momente hinter der Kamera.',
    images: p(77, 32, 34, 75, 76, 78, 74, 73),
  },
  {
    slug: 'bern',
    tags: ['Stadtfotografie', 'Architektur'],
    title: 'Bern',
    category: 'Städte',
    description: 'Bundeshaus mit Regenbogen, Altstadtfassaden und Dächer: ein Spaziergang durch die Bundesstadt.',
    images: p(38, 5, 39),
  },
  {
    slug: 'abendstimmung',
    tags: ['Landschaft', 'Natur'],
    title: 'Abendstimmung',
    category: 'Landschaft',
    description: 'Dunst über den Hügeln, Sonnenstrahlen und goldene Felder – die ruhigen Momente kurz vor Sonnenuntergang.',
    images: p(47, 46, 4, 41, 42, 43, 44, 45),
  },
  {
    slug: 'wassertropfen',
    tags: ['Makro', 'Kreativ'],
    title: 'Wassertropfen',
    category: 'Makro',
    description: 'Eine kleine Makro-Studie: In jedem Tropfen spiegelt sich eine eigene Welt.',
    images: p(25, 26),
  },
];

export const PROJECTS: Project[] = raw.map((r) => ({ ...r, cover: r.images[0] }));
