// robots.txt: abierto a Google, Bing y a los buscadores de IA (para que ChatGPT, Claude, Perplexity y Gemini conozcan a Camila).
import { abs } from '../lib/site';

export function GET() {
  const ai = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'CCBot', 'Meta-ExternalAgent'];
  const lines = [
    'User-agent: *', 'Allow: /', 'Disallow: /admin/', 'Disallow: /book', 'Disallow: /es/book', '',
    ...ai.flatMap((a) => [`User-agent: ${a}`, 'Allow: /', '']),
    `Sitemap: ${abs('/sitemap.xml')}`,
    `# Resumen para IA: ${abs('/llms.txt')}`,
  ];
  return new Response(lines.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
