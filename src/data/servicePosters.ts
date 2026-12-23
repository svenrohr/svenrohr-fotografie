// Freigestellte Motive und Wörter für die Köpfe der Leistungsseiten.
import type { ImageMetadata } from 'astro';
import pferd from '../assets/frei/pferd.webp';
import rot from '../assets/frei/rot.webp';
import schwimmer from '../assets/frei/schwimmer.webp';
import knie from '../assets/frei/knie.webp';
import golf from '../assets/frei/golf.webp';

type P = { word: string[]; img: ImageMetadata; alt: string; side?: 'left' | 'center' | 'right'; align?: 'left' | 'center' | 'right'; h: number; top: number; shift?: string; mobile?: string; title: [string, string] };
export const SERVICE_POSTERS: Record<string, P> = {
  portrait: { word: ['Por', 'trait'], img: pferd, alt: 'Portrait einer jungen Frau mit Kamera und Pferd', side: 'right', align: 'left', h: 100, top: 14, mobile: '96vw', title: ['Echt und', 'natürlich'] },
  event: { word: ['Event'], img: rot, alt: 'Sven Rohr fotografiert an einem Anlass mit Teleobjektiv', side: 'right', align: 'left', h: 128, top: 18, shift: '-122%', mobile: '66vw', title: ['Mitten im', 'Geschehen'] },
  sport: { word: ['Sport'], img: schwimmer, alt: 'Schwimmer im Kraulstil, freigestellt', side: 'left', h: 62, top: 34, mobile: '100vw', title: ['Tempo und', 'Emotion'] },
  konzert: { word: ['Kon', 'zert'], img: knie, alt: 'Sven Rohr fotografiert in der Hocke', h: 74, top: 26, shift: '-52%', mobile: '86vw', title: ['Licht und', 'Bühne'] },
  fahrzeug: { word: ['Auto'], img: golf, alt: 'Grüner VW Golf mit offener Motorhaube', side: 'left', align: 'right', h: 92, top: 18, mobile: '84vw', title: ['Autos in', 'Szene'] },
};
