export type Lang = 'en' | 'es';
export const LANGS: Lang[] = ['en', 'es'];

/** Devuelve el texto en el idioma pedido (o inglés si falta). */
export function t(value: any, lang: Lang): any {
  if (value == null) return '';
  if (typeof value === 'string' || Array.isArray(value)) return value;
  return value[lang] ?? value.en ?? '';
}

/** Ruta localizada: '/speaking' -> '/es/speaking' */
export function path(p: string, lang: Lang): string {
  const clean = p.startsWith('/') ? p : '/' + p;
  if (lang === 'en') return clean;
  return clean === '/' ? '/es/' : '/es' + clean;
}

/** Ruta equivalente en el otro idioma a partir del pathname actual. */
export function alternate(pathname: string, to: Lang): string {
  const base = pathname.replace(/^\/es(?=\/|$)/, '') || '/';
  return path(base, to);
}

export function formatDate(d: Date, lang: Lang) {
  return d.toLocaleDateString(lang === 'es' ? 'es-GT' : 'en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}
