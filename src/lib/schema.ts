// Datos estructurados (schema.org) para Google y para buscadores de IA.
// Se arman solos a partir de los archivos de contenido: si Camila edita el panel, esto se actualiza.
import settings from '../content/settings.json';
import about from '../content/about.json';
import media from '../content/media.json';
import speaking from '../content/speaking.json';
import { abs } from './site';

export function personSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': abs('/#camila'),
    name: 'Camila Sáenz',
    alternateName: ['Camila Saenz', '蜜菈'],
    url: abs('/'),
    image: abs('/og.jpg'),
    email: `mailto:${settings.email}`,
    jobTitle: 'Entrepreneur, investor, speaker and community builder',
    description: 'Guatemalan entrepreneur, investor and speaker. Founder of TUTEEMI (EdTech, Taiwan) and Outliers (community, Guatemala). PhD in Business Management. Three-time TEDx speaker. Offers 1:1 business sessions for founders, keynotes and solo travel consulting.',
    nationality: { '@type': 'Country', name: 'Guatemala' },
    homeLocation: { '@type': 'Place', name: 'Guatemala City, Guatemala' },
    knowsLanguage: ['es', 'en', 'zh'],
    knowsAbout: ['Entrepreneurship', 'Startups', 'Pitch decks', 'Public speaking', 'Women in leadership', 'Gender equality in executive leadership', 'EdTech', 'Community building', 'Diaspora networks', 'Solo female travel', 'Photography'],
    alumniOf: [
      { '@type': 'CollegeOrUniversity', name: 'National Taipei University of Technology' },
      { '@type': 'CollegeOrUniversity', name: 'Ming Chuan University' },
      { '@type': 'CollegeOrUniversity', name: 'London School of Business and Finance' },
    ],
    founder: settings.companies.map((c) => ({ '@type': 'Organization', name: c.name, url: c.url })),
    sameAs: [
      settings.instagram, settings.linkedin, settings.instagramPhotos, media.outliers.channelUrl,
      ...speaking.talks.map((t) => t.url), ...settings.companies.map((c) => c.url),
    ],
  };
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org', '@type': 'WebSite', '@id': abs('/#website'),
    name: 'Camila Sáenz', url: abs('/'), inLanguage: ['en', 'es'], publisher: { '@id': abs('/#camila') },
  };
}

export function papersSchema() {
  return about.phd.papers.map((p) => ({
    '@context': 'https://schema.org', '@type': 'ScholarlyArticle', headline: p.title, url: p.url,
    datePublished: p.year, isPartOf: { '@type': 'Periodical', name: p.journal },
    author: { '@id': abs('/#camila'), name: 'Camila Sáenz' },
  }));
}

export function talksSchema() {
  return speaking.talks.map((t) => ({
    '@context': 'https://schema.org', '@type': 'VideoObject', name: `${t.title} | ${t.event}`,
    description: `TEDx talk by Camila Sáenz at ${t.event}.`, contentUrl: t.url, embedUrl: t.url,
    thumbnailUrl: t.provider === 'youtube' ? `https://i.ytimg.com/vi/${t.id}/maxresdefault.jpg` : abs('/og.jpg'),
    uploadDate: t.year ? `${t.year}-01-01` : '2022-01-01', creator: { '@id': abs('/#camila') },
  }));
}
