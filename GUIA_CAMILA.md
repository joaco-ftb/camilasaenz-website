# Tu website: guía rápida

Hola Cami. Esta es la versión corta. La guía completa, paso a paso, está en **`HANDOFF_IA.md`**: pégala en tu chat de IA y te va guiando.

## Lo único que tienes que hacer tú
1. **Publicar el sitio en tu cuenta:** abre el botón que te mandó Joaquín → entra con GitHub (puedes crear la cuenta con tu Google) → **Deploy**. Listo en 2 minutos.
2. **Comprar `camilasaenz.com` en GoDaddy y conectarlo a Vercel:** se agregan 2 registros en el DNS de GoDaddy (tu IA te dice cuáles, en 10 minutos).
3. **Recurrente (para cobrar):** crea la cuenta (a nombre de Outliers), copia tu llave secreta y pégala en Vercel como `RECURRENTE_SECRET_KEY`. Desde ese momento el sitio cobra solo, con la sesión y el horario incluidos. No necesitas crear links de pago.
4. **Tus horarios y precios:** entra a `/admin` con tu token de GitHub y ajústalos (los precios actuales son de ejemplo).
5. **Google:** registra el sitio en Google Search Console y envía `sitemap.xml` (para salir en Google).

Tu IA te explica cada paso con detalle.

## Cómo editar después
- **Textos, precios, horarios, posts, podcasts, prensa:** `tusitio.com/admin`. Cada texto tiene una casilla en inglés y otra en español. Le das a *Save* y en 1–2 minutos está publicado.
- **Fotos:** en tu repositorio de GitHub, carpeta `src/assets/img/`. Sube la nueva con el **mismo nombre** (por ejemplo `portrait.jpg` es tu foto principal y `photo-*.jpg` son las de tus viajes).
- **Cambios más grandes:** pídeselos a tu IA con este repositorio y el documento `HANDOFF_IA.md`.

## Cómo funcionan las reservas
La persona elige sesión → día y hora en tu calendario → acepta la política de 24 horas → paga con Recurrente → ve su confirmación y te escribe por WhatsApp. Recurrente te avisa de cada pago, y en el detalle del cobro ves la sesión y el horario. Tú le mandas el link de Google Meet.
Mientras Recurrente no esté conectado, el botón dice "Pedir por WhatsApp" y te llega el mensaje con la sesión, el día y la hora ya escritos.

## Cosas que se actualizan solas
- Los episodios nuevos de **The Outliers Podcast** (nunca los shorts).
- El **SEO**: el sitemap, el resumen para IAs (`llms.txt`) y los datos para Google se actualizan cada vez que editas algo.
