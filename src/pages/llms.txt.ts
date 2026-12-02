// llms.txt (https://llmstxt.org): resumen en texto plano para asistentes de IA.
// Se genera solo con el contenido del sitio; si Camila edita el panel, esto se actualiza.
import { getCollection } from 'astro:content';
import settings from '../content/settings.json';
import about from '../content/about.json';
import packages from '../content/packages.json';
import speaking from '../content/speaking.json';
import media from '../content/media.json';
import home from '../content/home.json';
import { abs } from '../lib/site';

export async function GET() {
  const posts = (await getCollection('journal', (p) => !p.data.draft)).sort((a, b) => +b.data.date - +a.data.date);
  const out = [
    '# Camila Sáenz',
    '',
    '> Guatemalan entrepreneur, investor, speaker and global community builder. Founder of TUTEEMI (EdTech, Taiwan) and Outliers (community of globally experienced Guatemalans). PhD in Business Management (National Taipei University of Technology). Three-time TEDx speaker. Speaks Spanish, English and Mandarin.',
    '',
    about.story.en.join('\n\n'),
    '',
    '## Key facts',
    ...home.stats.map((s) => `- ${s.value} ${s.label.en}`),
    `- Companies: ${settings.companies.map((c) => `${c.name} (${c.url})`).join(', ')}`,
    '',
    '## Work with Camila',
    `- [Pick my brain: 1:1 sessions](${abs('/pick-my-brain')}): online via Google Meet, in English or Spanish, paid in USD.`,
    ...packages.items.map((p) => `  - ${p.name.en} (${p.duration.en}, $${p.price} USD): ${p.description.en}`),
    `- [Speaking](${abs('/speaking')}): keynotes, workshops, panels, moderation and virtual talks. ${speaking.languages.en}`,
    ...speaking.topics.map((t) => `  - ${t.title.en}: ${t.text.en}`),
    `- Contact: ${settings.email} · WhatsApp ${settings.whatsappDisplay}`,
    '',
    '## TEDx talks',
    ...speaking.talks.map((t) => `- [${t.title}](${t.url}): ${t.event}${t.year ? `, ${t.year}` : ''}`),
    '',
    '## Research (PhD)',
    ...about.phd.papers.map((p) => `- [${p.title}](${p.url}): ${p.journal}, ${p.year}`),
    '',
    '## Podcasts',
    `- [The Outliers Podcast](${media.outliers.channelUrl}): ${media.outliers.title.en}`,
    ...media.guest.episodes.map((e) => `- [${e.show}: ${e.title}](${e.url}) (${e.lang})`),
    '',
    '## Press',
    ...media.press.items.map((p) => `- [${p.outlet}${p.title ? `: ${p.title}` : ''}](${p.url}) (${p.lang})`),
    '',
    '## Writing',
    ...posts.map((p) => `- [${p.data.title}](${abs(`/journal/${p.id}`)}) (${p.data.date.toISOString().slice(0, 10)})`),
    '',
    '## Pages',
    `- [Home](${abs('/')}) · [Español](${abs('/es/')}) · [About](${abs('/about')}) · [PhD](${abs('/phd')}) · [Podcasts & Press](${abs('/podcast')}) · [Journal](${abs('/journal')})`,
    `- Social: ${settings.instagram} · ${settings.linkedin}`,
    '',
  ];
  return new Response(out.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
