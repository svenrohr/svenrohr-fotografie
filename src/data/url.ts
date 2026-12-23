const base = import.meta.env.BASE_URL.replace(/\/$/, '');
/** Interner Link inkl. Base-Pfad (GitHub Pages). */
export const url = (path = '/') => `${base}${path.startsWith('/') ? path : '/' + path}`;
/** Vollständige URL inkl. Domain (für strukturierte Daten). */
export const abs = (path = '/') => new URL(path.startsWith('http') ? path : url(path), import.meta.env.SITE).href;
/** Feste IDs, damit alle Seiten auf dieselbe Firma/Person verweisen. */
export const BUSINESS_ID = { '@id': `${abs('/')}#business` };
export const PERSON_ID = { '@id': `${abs('/')}#person` };
/** Vollständige URL für gebaute Bilder (`img.src` enthält den Base-Pfad bereits). */
export const absAsset = (src: string) => new URL(src, import.meta.env.SITE).href;
