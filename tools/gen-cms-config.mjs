// Genera public/admin/config.yml (el panel de edición) a partir de los JSON de src/content.
// Si agregás un campo nuevo a un JSON, corré:  npm run cms
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const C = (f) => JSON.parse(fs.readFileSync(path.join(ROOT, 'src/content', f), 'utf8'));
// En Vercel se detecta solo el repositorio de GitHub conectado (VERCEL_GIT_REPO_OWNER / VERCEL_GIT_REPO_SLUG).
const REPO = process.env.CMS_REPO
  || (process.env.VERCEL_GIT_REPO_OWNER && process.env.VERCEL_GIT_REPO_SLUG ? `${process.env.VERCEL_GIT_REPO_OWNER}/${process.env.VERCEL_GIT_REPO_SLUG}` : 'TU-USUARIO-DE-GITHUB/camilasaenz-website');

const LABELS = {
  en: 'English', es: 'Español', recurrenteUrl: 'Link de pago de Recurrente', calendlyUrl: 'Link de Calendly',
  price: 'Precio (USD)', featured: 'Destacada', id: 'ID (sin espacios, no cambiar)', anchor: 'Ancla (opcional)',
  formEndpoint: 'Servicio de formularios (URL)', newsletterEndpoint: 'Servicio de newsletter (URL)',
};
const human = (k) => LABELS[k] || k.replace(/([A-Z])/g, ' $1').replace(/^./, (c) => c.toUpperCase());
const isBi = (v) => v && typeof v === 'object' && !Array.isArray(v) && Object.keys(v).sort().join() === 'en,es';

function field(name, v) {
  const f = { name, label: human(name) };
  if (isBi(v)) {
    const inner = Array.isArray(v.en)
      ? { widget: 'list', field: { name: 'item', label: 'Item', widget: 'text' } }
      : { widget: (v.en || '').length > 90 ? 'text' : 'string' };
    return { ...f, widget: 'object', collapsed: false, fields: [{ name: 'en', label: 'English', ...inner }, { name: 'es', label: 'Español', ...inner }] };
  }
  if (typeof v === 'number') return { ...f, widget: 'number', value_type: Number.isInteger(v) ? 'int' : 'float' };
  if (typeof v === 'boolean') return { ...f, widget: 'boolean', required: false };
  if (typeof v === 'string') return { ...f, widget: v.length > 90 ? 'text' : 'string', required: false };
  if (Array.isArray(v)) {
    if (v.length === 0) return { ...f, widget: 'list', required: false, fields: [{ name: 'quote', label: 'Quote', widget: 'object', fields: [{ name: 'en', label: 'English', widget: 'text' }, { name: 'es', label: 'Español', widget: 'text' }] }, { name: 'name', label: 'Name', widget: 'string' }, { name: 'role', label: 'Role', widget: 'string' }] };
    if (typeof v[0] === 'string') return { ...f, widget: 'list', field: { name: 'item', label: 'Item', widget: 'string' } };
    const keys = {}; v.forEach((o) => Object.entries(o).forEach(([k, val]) => { if (!(k in keys)) keys[k] = val; }));
    return { ...f, widget: 'list', collapsed: true, fields: Object.entries(keys).map(([k, val]) => field(k, val)) };
  }
  if (v && typeof v === 'object') return { ...f, widget: 'object', collapsed: true, fields: Object.entries(v).map(([k, val]) => field(k, val)) };
  return { ...f, widget: 'string', required: false };
}

const files = [
  ['packages', 'Sesiones y precios (Pick my brain)', 'packages.json'],
  ['speaking', 'Charlas (Speaking)', 'speaking.json'],
  ['home', 'Página de inicio', 'home.json'],
  ['media', 'Podcast y prensa', 'media.json'],
  ['about', 'Sobre mí', 'about.json'],
  ['settings', 'Ajustes generales (correo, redes, links)', 'settings.json'],
  ['ui', 'Textos del menú y botones', 'ui.json'],
];

const config = {
  backend: { name: 'github', repo: REPO, branch: 'main' },
  media_folder: 'public/uploads',
  public_folder: '/uploads',
  locale: 'es',
  collections: [
    {
      name: 'journal', label: 'Blog (Journal)', label_singular: 'Post', folder: 'src/content/journal', create: true,
      slug: '{{slug}}', extension: 'md', format: 'frontmatter', sortable_fields: ['date', 'title'],
      fields: [
        { name: 'title', label: 'Título', widget: 'string' },
        { name: 'date', label: 'Fecha', widget: 'datetime', format: 'YYYY-MM-DD', time_format: false, date_format: 'YYYY-MM-DD' },
        { name: 'lang', label: 'Idioma del post', widget: 'select', options: ['en', 'es'], default: 'en' },
        { name: 'excerpt', label: 'Resumen corto', widget: 'text', required: false },
        { name: 'draft', label: 'Borrador (no publicar)', widget: 'boolean', default: false, required: false },
        { name: 'body', label: 'Texto', widget: 'markdown' },
      ],
    },
    {
      name: 'pages', label: 'Páginas y ajustes', delete: false,
      files: files.map(([name, label, file]) => ({ name, label, file: `src/content/${file}`, format: 'json', fields: Object.entries(C(file)).map(([k, v]) => field(k, v)) })),
    },
  ],
};

// YAML mínimo (sin dependencias)
function yaml(v, ind = 0) {
  const pad = '  '.repeat(ind);
  if (Array.isArray(v)) return v.map((x) => (x && typeof x === 'object') ? `${pad}-\n${yaml(x, ind + 1)}` : `${pad}- ${JSON.stringify(x)}`).join('\n');
  return Object.entries(v).map(([k, x]) => {
    if (x && typeof x === 'object') return `${pad}${k}:\n${yaml(x, ind + 1)}`;
    return `${pad}${k}: ${JSON.stringify(x)}`;
  }).join('\n');
}
fs.writeFileSync(path.join(ROOT, 'public/admin/config.yml'), '# Generado por tools/gen-cms-config.mjs — no editar a mano\n' + yaml(config) + '\n');
console.log('config.yml listo');
