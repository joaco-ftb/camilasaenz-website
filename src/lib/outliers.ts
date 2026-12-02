import media from '../content/media.json';

export interface Episode { id: string; title: string; date?: string }

/** true si el video es un YouTube Short (youtube.com/shorts/ID responde 200; los videos normales redirigen). */
export async function isShort(id: string): Promise<boolean> {
  try {
    const r = await fetch(`https://www.youtube.com/shorts/${id}`, { method: 'HEAD', redirect: 'manual', signal: AbortSignal.timeout(6000) });
    return r.status === 200;
  } catch {
    return false;
  }
}

/** Lee el RSS del canal y devuelve solo episodios completos (nunca shorts). */
export async function fetchOutliersEpisodes(channelId: string, limit = 6): Promise<Episode[]> {
  const res = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`, { signal: AbortSignal.timeout(8000) });
  if (!res.ok) throw new Error('feed');
  const xml = await res.text();
  const entries = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map((m) => {
    const e = m[1];
    const id = e.match(/<yt:videoId>(.*?)<\/yt:videoId>/)?.[1] ?? '';
    const title = (e.match(/<title>(.*?)<\/title>/)?.[1] ?? '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
    const date = e.match(/<published>(.*?)<\/published>/)?.[1];
    return { id, title, date };
  }).filter((e) => e.id && !/#shorts?\b/i.test(e.title));
  const checks = await Promise.all(entries.map((e) => isShort(e.id)));
  return entries.filter((_, i) => !checks[i]).slice(0, limit);
}

/** Al construir el sitio. Si no hay internet, usa la lista de respaldo de media.json. */
export async function getOutliersEpisodes(limit = 6): Promise<Episode[]> {
  const fallback = media.outliers.fallbackEpisodes.slice(0, limit);
  try {
    const eps = await fetchOutliersEpisodes(media.outliers.channelId, limit);
    return eps.length >= 3 ? eps : fallback;
  } catch {
    return fallback;
  }
}
