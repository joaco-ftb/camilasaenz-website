// Función de Vercel: devuelve los últimos episodios completos de The Outliers Podcast (sin shorts).
// El sitio la consulta al cargar, así los episodios nuevos aparecen solos sin volver a publicar.
// Vercel guarda la respuesta 6 horas en caché.
const CHANNEL = 'UC7Fr6Pq1YA31BnB9uO5SxQA';

async function isShort(id) {
  try {
    const r = await fetch(`https://www.youtube.com/shorts/${id}`, { method: 'HEAD', redirect: 'manual' });
    return r.status === 200;
  } catch {
    return false;
  }
}

export default async function handler(req, res) {
  try {
    const xml = await (await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL}`)).text();
    const entries = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map((m) => {
      const e = m[1];
      return {
        id: (e.match(/<yt:videoId>(.*?)<\/yt:videoId>/) || [])[1] || '',
        title: ((e.match(/<title>(.*?)<\/title>/) || [])[1] || '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'"),
        date: (e.match(/<published>(.*?)<\/published>/) || [])[1] || '',
      };
    }).filter((e) => e.id && !/#shorts?\b/i.test(e.title));
    const checks = await Promise.all(entries.map((e) => isShort(e.id)));
    const episodes = entries.filter((_, i) => !checks[i]).slice(0, 9);
    res.setHeader('Cache-Control', 's-maxage=21600, stale-while-revalidate=86400');
    res.status(200).json({ episodes });
  } catch (err) {
    res.status(500).json({ episodes: [] });
  }
}
