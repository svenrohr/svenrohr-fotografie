const base = import.meta.env.BASE_URL.replace(/\/$/, '');
/** Interner Link inkl. Base-Pfad (GitHub Pages). */
export const url = (path = '/') => `${base}${path.startsWith('/') ? path : '/' + path}`;
