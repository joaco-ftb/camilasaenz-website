// Sitemap para Google/Bing (con versiones en inglés y español enlazadas). Se genera solo.
import { getCollection } from 'astro:content';
import { abs } from '../lib/site';

const PAGES = ['/', '/pick-my-brain', '/speaking', '/podcast', '/journal', '/about', '/phd'];

export async function GET() {
  const posts = await getCollection('journal', (p) => !p.data.draft);
  const today = new Date().toISOString().slice(0, 10);
  const pair = (p: string) => {
    const en = abs(p); const es = abs(p === '/' ? '/es/' : `/es${p}`);
    const alt = `<xhtml:link rel="alternate" hreflang="en" href="${en}"/><xhtml:link rel="alternate" hreflang="es" href="${es}"/><xhtml:link rel="alternate" hreflang="x-default" href="${en}"/>`;
    return `<url><loc>${en}</loc><lastmod>${today}</lastmod>${alt}</url><url><loc>${es}</loc><lastmod>${today}</lastmod>${alt}</url>`;
  };
  const body = [
    ...PAGES.map(pair),
    ...posts.map((p) => `<url><loc>${abs(`/journal/${p.id}`)}</loc><lastmod>${p.data.date.toISOString().slice(0, 10)}</lastmod></url>`),
  ].join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${body}</urlset>`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
