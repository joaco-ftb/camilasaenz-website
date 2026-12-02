// Función de Vercel: crea el cobro en Recurrente para la sesión y el horario que eligió la persona.
// Solo necesita una variable de entorno en Vercel:  RECURRENTE_SECRET_KEY  (sk_live_... o sk_test_... para pruebas).
// El precio se lee de src/content/packages.json (lo que Camila edita en el panel), nunca del navegador.
import fs from 'node:fs';
import path from 'node:path';

const API = 'https://app.recurrente.com/api/checkouts';

function packages() {
  const file = path.join(process.cwd(), 'src/content/packages.json');
  return JSON.parse(fs.readFileSync(file, 'utf8')).items;
}

export default async function handler(req, res) {
  const key = process.env.RECURRENTE_SECRET_KEY;
  if (req.method === 'GET') return res.status(200).json({ enabled: !!key, test: !!key && key.startsWith('sk_test') });
  if (req.method !== 'POST') return res.status(405).json({ error: 'method' });
  if (!key) return res.status(503).json({ error: 'not_configured' });

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
    const { pkg, start, when, lang } = body;
    const item = packages().find((p) => p.id === pkg);
    const date = new Date(start);
    if (!item || isNaN(date.getTime()) || date.getTime() < Date.now()) return res.status(400).json({ error: 'invalid' });

    const origin = `https://${req.headers['x-forwarded-host'] || req.headers.host}`;
    const es = lang === 'es';
    const label = `${es ? item.name.es : item.name.en} · ${String(when || date.toISOString()).slice(0, 80)}`;
    const r = await fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-SECRET-KEY': key },
      body: JSON.stringify({
        items: [{ name: label, amount_in_cents: Math.round(Number(item.price) * 100), currency: 'USD', quantity: 1 }],
        success_url: `${origin}${es ? '/es' : ''}/book?pkg=${encodeURIComponent(item.id)}&t=${encodeURIComponent(date.toISOString())}`,
        cancel_url: `${origin}${es ? '/es' : ''}/pick-my-brain`,
        metadata: { package: item.id, start: date.toISOString(), when: String(when || '').slice(0, 120), lang: es ? 'es' : 'en' },
      }),
    });
    const data = await r.json().catch(() => ({}));
    if (!r.ok || !data.checkout_url) return res.status(502).json({ error: 'recurrente', detail: data });
    return res.status(200).json({ url: data.checkout_url });
  } catch (err) {
    return res.status(500).json({ error: 'server' });
  }
}
