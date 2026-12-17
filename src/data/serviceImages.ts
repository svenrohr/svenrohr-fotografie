import type { ImageMetadata } from 'astro';
import { PORTFOLIO } from './portfolio';
import carGreen from '../assets/site/home-1.jpg';
import hero from '../assets/site/hero.webp';

const p = (n: number) => ({ src: PORTFOLIO[n - 1].src, alt: PORTFOLIO[n - 1].alt });
export const SERVICE_IMAGES: Record<string, { src: ImageMetadata; alt: string }> = {
  portrait: p(71),
  hochzeit: { src: PORTFOLIO[72].src, alt: 'Fotograf Sven Rohr bei der Arbeit am See' },
  event: p(22),
  sport: p(64),
  konzert: { src: hero, alt: 'Sven Rohr fotografiert an einem Event – Konzert- und Eventfotografie' },
  fahrzeug: { src: carGreen, alt: 'Grüner VW Golf am Car-Event – Fahrzeugfotografie von Sven Rohr' },
};
