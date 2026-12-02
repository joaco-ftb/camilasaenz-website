import settings from '../content/settings.json';

/**
 * URL pública del sitio.
 * 1) SITE_URL (si se define a mano)
 * 2) En Vercel: el dominio de producción (camilasaenz.com cuando esté conectado, o el .vercel.app)
 * 3) settings.siteUrl
 */
export function siteUrl(): string {
  const env = import.meta.env;
  const fromEnv = env.SITE_URL || process.env.SITE_URL;
  if (fromEnv) return fromEnv.replace(/\/$/, '');
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`.replace(/\/$/, '');
  return settings.siteUrl.replace(/\/$/, '');
}

export const abs = (p: string) => new URL(p, siteUrl() + '/').href;
