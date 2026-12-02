# camilasaenz.com

Sitio personal de Camila Sáenz. Hecho con [Astro](https://astro.build), estático, bilingüe (EN por defecto, ES en `/es`).

- **Entrega para la IA de Camila (todo el contexto, paso a paso):** [`HANDOFF_IA.md`](HANDOFF_IA.md)
- **Guía corta para Camila:** [`GUIA_CAMILA.md`](GUIA_CAMILA.md)
- **Contenido editable:** `src/content/*.json` (textos en `{ en, es }`) y `src/content/journal/*.md` (blog). Se edita desde `/admin` (Sveltia CMS, backend GitHub).
- **Fotos:** `src/assets/img` (optimizadas automáticamente). Videos cortos en `public/media`.

## Comandos
```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/
npm run cms      # regenera public/admin/config.yml a partir de los JSON (si agregás campos)
npm run pdfs     # regenera speaker kit, 0→1 starter kit y og.jpg (requiere Playwright)
```

## Publicar (Vercel)
1. Subir este folder como repositorio a la cuenta de GitHub de Camila.
2. En `tools/gen-cms-config.mjs` cambiar `REPO` (o correr `CMS_REPO=usuario/repo npm run cms`).
3. Vercel → *Add New Project* → importar el repo. Framework: Astro. Build: `npm run build`. Output: `dist`.
4. Agregar el dominio `camilasaenz.com` en Vercel.

## Integraciones (todas configurables desde el panel, sin código)
| Qué | Dónde | Campo |
|---|---|---|
| Pagos (Recurrente) | Sesiones y precios → Items | `recurrenteUrl` (redirección post-pago: `/book?pkg=<id>`) |
| Calendario propio | Ajustes generales → Availability | días, horas, anticipación, fechas bloqueadas |
| Mensajes prellenados | Ajustes generales → Messages | WhatsApp y correo |
| Formulario de cotización | Ajustes generales | `formEndpoint` (Web3Forms/Formspree). Sin él, abre el correo prellenado |
| Newsletter / lead magnet | Ajustes generales | `newsletterEndpoint` (Kit, MailerLite…). El PDF se entrega igual |

## Estructura
```
src/
  content/        textos (JSON) y blog (Markdown)
  components/     piezas reutilizables (Hero, Talks, Podcast, etc.)
  views/          páginas completas; src/pages/ solo las monta en EN y ES
  scripts/site.ts interacciones (scroll, cursor, reservas, formularios)
  styles/         sistema de diseño (blanco y negro; rojo solo como "el punto")
tools/            generador del panel y de PDFs
```
