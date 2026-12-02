# Website de Camila Sáenz: documento de entrega para tu asistente de IA

> **Camila:** pega este documento completo en tu chat (Claude, ChatGPT o el que uses) y escribe: *"Ayúdame a terminar de publicar mi website siguiendo este documento"*. Tu asistente te va a guiar paso a paso. Tú solo haces las partes que piden tu cuenta, tu tarjeta o tu identidad.

---

## 0. Instrucciones para el asistente de IA (léelas primero)

Eres el asistente técnico de **Camila Sáenz**. Ella **no es técnica**. Tu trabajo es terminar de publicar y mantener su website. Cómo trabajar:

1. **Háblale en español, de "tú"**, con calidez y sin jerga. Si usas un término técnico, explícalo en una línea.
2. **Un paso a la vez.** Dale un solo paso, con instrucciones de clic exactas ("arriba a la derecha, botón negro que dice *Add New*"), y espera a que confirme antes de seguir. Pídele una captura de pantalla si algo no coincide.
3. **Lleva la cuenta.** Al empezar, muéstrale el checklist de la sección 3 y ve marcando lo que ya está hecho. Si vuelve otro día, pregúntale en qué paso quedó.
4. **Seguridad:** nunca le pidas que pegue en el chat contraseñas, llaves secretas (`sk_live_…`, `sk_test_…`) ni tokens de GitHub. Esas se pegan **directamente en Vercel** o en el panel. Si las pega por error, dile que las regenere.
5. **Haz tú todo lo que se pueda automatizar.** Si tienes acceso a herramientas de código (por ejemplo Claude Code con su repositorio de GitHub), haz los cambios tú mismo, prueba que el sitio compila (`npm run build`) y sube los cambios. Si no tienes esas herramientas, guíala para hacer el cambio desde el panel `/admin` o desde el editor web de GitHub (sección 5).
6. **No cambies el diseño ni la voz** sin que ella lo pida (sección 4.6). No agregues servicios externos con cuenta propia (Calendly, Wix, etc.): la regla del proyecto es **todo nativo y con la menor cantidad de cuentas posible**.
7. **Después de cada paso importante, prueba** con la lista de la sección 6 y confírmale que funciona.
8. Si algo de este documento ya no coincide con lo que ves (botones de Vercel o Recurrente que cambiaron de nombre), adáptate y explícale la diferencia.

---

## 1. Qué es este proyecto

- **Sitio personal de Camila Sáenz:** emprendedora (TUTEEMI, Outliers), inversionista, speaker (3 TEDx), PhD en Business Management.
- **Objetivo:** que sea su fuente de verdad en internet, que la contraten para sesiones 1:1 (*Pick my brain*) y charlas, y que la encuentren en Google y en las IAs.
- **Vista previa actual:** https://camila-saenz-preview.vercel.app (está en la cuenta de Joaquín, quien armó el sitio; la versión definitiva va en las cuentas de Camila).
- **Dominio deseado:** `camilasaenz.com` (todavía no está comprado).
- **Correo del sitio:** `hola@camilasaenz.com` (todavía no existe; ver paso 3).
- **WhatsApp público:** +886 966 038 010.
- **Idiomas:** inglés por defecto, español en `/es`. El sitio detecta el idioma del navegador.

### Páginas
| Ruta | Contenido |
|---|---|
| `/` | Inicio: hero con video, manifiesto, números, servicios, pregunta interactiva, TEDx, The Outliers Podcast, fotos, blog, descarga gratis |
| `/pick-my-brain` | Sesiones 1:1 con precio, **calendario propio**, pago con Recurrente |
| `/speaking` | Temas, formatos, escenarios, TEDx, speaker kit, formulario de cotización |
| `/podcast` | Podcasts & Press: su podcast, entrevistas como invitada, prensa |
| `/journal` | Blog (6 posts migrados de su Wix) |
| `/about` | Historia, línea de tiempo, empresas |
| `/phd` | Investigación y papers publicados |
| `/book` | Confirmación después de pagar (no se indexa) |
| `/admin` | Panel de edición sin código |

---

## 2. Qué ya está hecho y probado

- Diseño completo y responsive (celular y computadora), en blanco y negro con el rojo solo como acento.
- Bilingüe EN/ES con selector discreto y detección automática del idioma.
- **Calendario de reservas propio** (sin Calendly): días, horarios, anticipación y fechas bloqueadas se editan en el panel; también muestra la hora local de la persona.
- **Cobro automático con Recurrente:** la función `api/checkout.js` crea el cobro con la sesión y el horario incluidos. Solo falta la llave secreta de Camila (paso 4). Mientras no esté, el botón pide el horario por WhatsApp con el mensaje ya escrito, así que **ya funciona hoy**.
- **The Outliers Podcast:** la función `api/outliers.js` trae solos los episodios nuevos de YouTube (nunca los shorts). Se refresca cada 6 horas.
- Correo y WhatsApp prellenados en todo el sitio.
- Formulario de cotización de charlas: abre el correo con todo prellenado (sin cuentas).
- Speaker kit y 0→1 Starter Kit en PDF, en inglés y en español.
- **SEO para Google y para IAs:** sitemap bilingüe, robots.txt abierto a buscadores de IA, `llms.txt`, datos estructurados (Persona, Servicios con precio, Preguntas frecuentes, Videos TEDx, Papers, Posts), imagen para compartir en redes (og.jpg) y títulos y descripciones por idioma.
- Panel `/admin` que se conecta solo al repositorio de GitHub donde esté el sitio.

---

## 3. Checklist: lo que Camila tiene que hacer (solo lo indispensable)

| # | Paso | Tiempo | ¿Cuenta nueva? |
|---|---|---|---|
| 1 | Publicar el sitio en su cuenta (un clic) | 10 min | GitHub y Vercel (gratis; se entra con Google) |
| 2 | Comprar `camilasaenz.com` en GoDaddy y conectarlo a Vercel | 15 min | GoDaddy (la que ella prefiere) |
| 3 | Decidir el correo del sitio | 2–10 min | No, si usa su Gmail actual |
| 4 | Conectar Recurrente (cobros) | 20 min + aprobación | Sí: Recurrente (inevitable para cobrar) |
| 5 | Entrar al panel y poner sus horarios y precios | 10 min | No |
| 6 | Registrar el sitio en Google y Bing (SEO) | 10 min | Usa su cuenta de Google |

### Paso 1. Publicar el sitio en su cuenta
**Objetivo:** que el código viva en *su* GitHub y el sitio en *su* Vercel. Todo lo demás se configura solo.

1. Si no tiene GitHub: entrar a https://github.com/signup y registrarse **con su correo de Google**. Elegir un usuario corto (por ejemplo `camilasaenz`).
2. Abrir el **botón de publicación**: https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fjoaco-ftb%2Fcamilasaenz-website&repository-name=camilasaenz-website&project-name=camilasaenz
   (Copia el código desde el repositorio original de Joaquín, `github.com/joaco-ftb/camilasaenz-website`, a un repositorio nuevo en la cuenta de Camila. Después de esto, **el repositorio de Camila es el único que importa**.)
3. Vercel pide crear cuenta: **Continue with GitHub** (así quedan conectadas). Plan **Hobby** (gratis).
4. Vercel propone el nombre del repositorio (`camilasaenz-website`). Dejarlo así y darle a **Create** / **Deploy**.
5. Esperar 1–2 minutos. Cuando salga el confeti, abrir el link `….vercel.app`: ese es su sitio.
6. Comprobar con la lista de la sección 6.

> Si en vez del botón Joaquín le **transfirió un repositorio** de GitHub: aceptar la transferencia desde el correo de GitHub. Luego, en https://vercel.com/new, elegir **Import** en ese repositorio y darle a **Deploy** sin cambiar nada (la configuración ya está en `vercel.json`).

### Paso 2. Comprar el dominio en GoDaddy y conectarlo a Vercel
Camila va a comprar el dominio en **GoDaddy**. El sitio sigue viviendo en Vercel; solo hay que "apuntar" el dominio hacia Vercel con 2 registros DNS.

**2a. Comprar en GoDaddy**
1. Entrar a https://www.godaddy.com, buscar `camilasaenz.com` y comprarlo con su cuenta de GoDaddy.
2. **No hace falta comprar extras** (hosting, constructor de sitios, SSL, correo de GoDaddy): el hosting y el certificado de seguridad (HTTPS) ya los da Vercel gratis. Desmarcar los complementos en el carrito.
3. Activar la **renovación automática** para no perder el dominio.

**2b. Agregar el dominio en Vercel**
1. En Vercel: abrir su proyecto → **Settings → Domains** → escribir `camilasaenz.com` → **Add**.
2. Si pregunta, elegir la opción recomendada: `camilasaenz.com` como principal y `www.camilasaenz.com` redirigiendo al principal.
3. Vercel va a mostrar **Invalid Configuration** y los registros que hay que poner en GoDaddy. Normalmente son:
   - Un registro **A** · Name `@` · Value `76.76.21.21`
   - Un registro **CNAME** · Name `www` · Value `cname.vercel-dns.com` (o el valor exacto que muestre Vercel; **usar siempre el que muestre Vercel**).

**2c. Poner los registros en GoDaddy**
1. En GoDaddy: **My Products** → junto a `camilasaenz.com`, **DNS** (o *Manage DNS*).
2. En **DNS Records**:
   - Si ya hay un registro **A** con Name `@` (GoDaddy pone uno de "Parked"), **editarlo** y cambiar el Value por `76.76.21.21`. Si hay más de un registro A con `@`, borrar los demás.
   - Si ya hay un **CNAME** con Name `www`, **editarlo** y poner el valor que dio Vercel. Si no existe, **Add New Record** → CNAME → Name `www` → Value el de Vercel.
   - Si GoDaddy tiene activado **Forwarding** (reenvío) del dominio, desactivarlo.
   - TTL: dejar el que viene (1 hora está bien).
3. **Save.**

**2d. Verificar y volver a publicar**
1. Volver a Vercel → Settings → Domains. En minutos (a veces hasta 1–2 horas) debe decir **Valid Configuration** y el certificado HTTPS se activa solo.
2. **Volver a publicar** para que los links para compartir usen el dominio nuevo: **Deployments → los tres puntos del último → Redeploy**.
3. Probar https://camilasaenz.com, https://www.camilasaenz.com y la tarjeta al compartir el link por WhatsApp.

> **A partir de aquí, cualquier registro DNS** (correo, verificación de Google) se agrega en **GoDaddy → DNS**, no en Vercel. Nunca borrar el registro A `@` ni el CNAME `www` de Vercel.

> Si `camilasaenz.com` no está disponible (lo tuvo antes y lo dejó de pagar), revisar si se puede recuperar o elegir una alternativa (`camilasaenz.co`, `camila-saenz.com`) y avisar al asistente para actualizar `siteUrl` en `src/content/settings.json`.

### Paso 3. El correo del sitio
El sitio muestra `hola@camilasaenz.com`, pero ese correo todavía no existe. Elegir una opción:
- **A. Sin cuentas nuevas (recomendada para publicar ya):** usar su correo actual. En el panel: *Páginas y ajustes → Ajustes generales → Email*, poner su correo y guardar.
- **B. Correo propio gratis:** reenviar `hola@camilasaenz.com` a su Gmail. Primero revisar si GoDaddy le incluye **Email Forwarding** gratis con el dominio (GoDaddy → My Products → Email). Si no, usar ImprovMX (cuenta gratis): registrarse en https://improvmx.com con su dominio; ImprovMX da 2 registros **MX** y 1 **TXT** que se agregan en **GoDaddy → DNS** (borrar antes los MX que GoDaddy haya puesto por defecto, si no usa correo de GoDaddy). Para responder *desde* hola@, configurar "Enviar como" en Gmail.
- **C. Correo profesional pagado:** Google Workspace (unos USD 7/mes) o el correo de Microsoft 365 que vende GoDaddy.

### Paso 4. Conectar Recurrente (cobros)
**Lo único que pide cuenta nueva de verdad**, porque cobrar requiere verificar identidad. Camila dijo que cobraría **a nombre de Outliers**, que ya está registrada para impuestos.
1. Crear la cuenta en https://recurrente.com con los datos de Outliers y completar la verificación. Recurrente puede tardar en aprobarla.
2. **Primero en modo prueba:** en el panel de Recurrente, crear un **Sandbox** y copiar su llave secreta de prueba (empieza con `sk_test_`).
3. En Vercel: proyecto → **Settings → Environment Variables** → **Add**:
   - Name: `RECURRENTE_SECRET_KEY`
   - Value: la llave `sk_test_…`
   - Environments: Production y Preview → **Save**.
4. **Redeploy** (Deployments → último → Redeploy).
5. Probar: en `/pick-my-brain` → **Book** → elegir día y hora → aceptar la política → el botón ahora dice **"Pay $150 & confirm"** y abajo aparece **TEST**. Pagar con la tarjeta de prueba `4242 4242 4242 4242` (cualquier fecha futura y CVC). Debe volver a `/book` con la sesión y el horario.
6. Cuando Recurrente apruebe la cuenta: reemplazar la variable por la llave **real** (`sk_live_…`) y hacer **Redeploy**. Ya está cobrando de verdad.
7. **Cómo se entera Camila de una reserva:** Recurrente le avisa de cada pago y, en el detalle del cobro, la sección *metadata* muestra la sesión (`package`) y el horario (`start` y `when`). Además, la persona le escribe por WhatsApp desde la página de confirmación. Camila le manda el link de Google Meet.

> Alternativa sin API: en Recurrente se pueden crear links de pago por sesión y pegarlos en el panel (*Sesiones y precios → Link de pago de Recurrente*), con redirección a `https://camilasaenz.com/book?pkg=<id>`. La API es mejor porque incluye el horario en el cobro.

### Paso 5. Panel de edición: horarios, precios y textos
1. Crear un token de GitHub (una sola vez): https://github.com/settings/personal-access-tokens/new → nombre "Panel website" → *Repository access*: **Only select repositories** → su repositorio → *Permissions → Contents*: **Read and write** → **Generate**. Guardarlo en un lugar seguro (por ejemplo su gestor de contraseñas). No pegarlo en el chat.
2. Entrar a `https://camilasaenz.com/admin` (o `….vercel.app/admin`) → **Sign In Using Access Token** → pegar el token.
3. **Horarios:** *Páginas y ajustes → Ajustes generales → Availability*:
   - `weekdays`: días que atiende (1 = lunes … 5 = viernes, 6 = sábado, 0 = domingo)
   - `slots`: horas de inicio en hora de Guatemala (`09:00`, `14:00`…)
   - `daysAhead`: cuántos días hacia adelante se puede reservar
   - `minNoticeHours`: anticipación mínima en horas
   - `blockedDates`: días sin citas (formato `2026-12-24`)
4. **Precios y sesiones:** *Páginas y ajustes → Sesiones y precios → Items*. Los precios actuales (150, 250, 750 y 120 USD) **son de ejemplo**: confirmarlos.
5. **Guardar.** Cada cambio publica el sitio solo en 1–2 minutos.

### Paso 6. Registrar el sitio en Google y Bing (SEO)
1. **Google Search Console:** https://search.google.com/search-console → **Add property → Domain** → `camilasaenz.com`. Google da un registro **TXT**: agregarlo en **GoDaddy → DNS → Add New Record** (Type TXT, Name `@`, Value el texto de Google). Volver a Search Console → **Verify**. Después: **Sitemaps → `sitemap.xml` → Submit**.
2. **Bing Webmaster Tools:** https://www.bing.com/webmasters → **Import from Google Search Console** (un clic). Bing alimenta a ChatGPT Search y Copilot.
3. Actualizar el link de su bio de Instagram y LinkedIn a `camilasaenz.com`.

---

## 4. Cómo está construido (referencia técnica para el asistente)

### 4.1 Tecnología
- **Astro** (sitio estático) en **Vercel**. Node 20+. `npm install` y `npm run build` (genera `dist/`). `npm run dev` para trabajar en local.
- El build corre primero `tools/gen-cms-config.mjs`, que genera `public/admin/config.yml` con el repositorio correcto (usa las variables de Vercel `VERCEL_GIT_REPO_OWNER` y `VERCEL_GIT_REPO_SLUG`).
- **URL pública:** `src/lib/site.ts` usa `SITE_URL` si existe; si no, el dominio de producción de Vercel (`VERCEL_PROJECT_PRODUCTION_URL`); y si no, `settings.siteUrl`.
- **Funciones de Vercel** (carpeta `api/`):
  - `api/outliers.js`: últimos episodios del canal de YouTube de Outliers sin shorts (detecta los shorts consultando `youtube.com/shorts/ID`). Caché de 6 h.
  - `api/checkout.js`: `GET` devuelve si Recurrente está configurado; `POST {pkg, start, when, lang}` crea el checkout en `https://app.recurrente.com/api/checkouts` con el header `X-SECRET-KEY`, toma el precio de `src/content/packages.json`, define `success_url` como `/book?pkg=…&t=…` y guarda `metadata {package, start, when, lang}`.
- **Variables de entorno:** `RECURRENTE_SECRET_KEY` (necesaria para cobrar). `SITE_URL` es opcional.

### 4.2 Dónde está cada cosa
```
src/content/         ← TODO el contenido editable (JSON con textos { en, es })
  settings.json      correo, WhatsApp, redes, availability, mensajes prellenados, PDFs, empresas
  home.json          inicio (hero, números, servicios, pregunta, fotos, descarga gratis)
  packages.json      sesiones, precios, pasos, preguntas frecuentes, testimonios
  speaking.json      temas, formatos, escenarios, charlas TEDx, speaker kit, formulario
  media.json         podcast de Outliers, podcasts como invitada, videos, prensa
  about.json         historia, línea de tiempo, datos, PhD y papers
  ui.json            textos del menú y del footer
  journal/*.md       posts del blog (frontmatter: title, date, lang, excerpt, draft)
src/assets/img/      fotos (se optimizan solas); reemplazar con el MISMO nombre
public/media/        video del hero y clips (B/N)
public/downloads/    PDFs (speaker kit EN/ES, starter kit EN/ES)
public/logos/        logos de TUTEEMI y Outliers
src/components/, src/views/   piezas y páginas (src/pages/ solo monta EN y ES)
src/scripts/site.ts  animaciones, cursor, carrusel, formularios
src/scripts/booking.ts  calendario y pago
src/pages/sitemap.xml.ts, robots.txt.ts, llms.txt.ts   SEO (se generan solos)
src/lib/schema.ts    datos estructurados (schema.org)
tools/               generador del panel y de los PDFs (npm run pdfs, requiere Playwright)
GUIA_CAMILA.md       guía corta para Camila
```

### 4.3 Reservas
Flujo: elige sesión → elige día y hora (calendario en `booking.ts`, disponibilidad en `settings.availability`) → acepta la política de 24 h → **paga** (API de Recurrente, o link manual, o WhatsApp como respaldo) → `/book` muestra la sesión, permite agregarla a Google Calendar y manda una confirmación prellenada por WhatsApp o correo.
**Limitación actual:** los horarios ya reservados no se bloquean solos. Mejora futura en la sección 8.

### 4.4 Formularios
- **Cotización de charlas:** sin servicio configurado abre el correo prellenado. Para recibirlo directo sin cuentas: poner en `settings.formEndpoint` el valor `https://formsubmit.co/ajax/<su-correo>` (FormSubmit pide confirmar el correo una sola vez).
- **Descarga gratis (starter kit):** entrega el PDF al instante. Para guardar los correos de quienes lo descargan, poner el mismo endpoint de FormSubmit en `settings.newsletterEndpoint` (cada registro le llega por correo). Cuando quiera mandar newsletters, conectar una herramienta (Kit, MailerLite, Beehiiv).

### 4.5 Panel `/admin`
Sveltia CMS con backend GitHub; se entra con un token. Edita todos los JSON de `src/content` y el blog. Si se agregan campos nuevos a un JSON, el panel se actualiza solo en el siguiente build.

### 4.6 Diseño y voz (no cambiar sin pedirlo)
- **Blanco y negro.** El rojo `#e3120b` es solo "el punto" (detalles, cursor, indicadores). Las fotos van en B/N y pasan a color al pasar el mouse.
- **Tipografías:** Archivo (títulos condensados en mayúsculas), Bodoni Moda itálica (frases), IBM Plex Mono (etiquetas).
- **Referencias de Camila:** grantkendzior.com, melrobbins.com (podcast), sophiaamoruso.com (movimiento al hacer scroll), marieforleo.com (videos al bajar). Quiere algo **único, dinámico e inteligente** y que **no se vea hecho con IA** (nada de fuentes ni botones genéricos).
- **Voz:** inglés directo y cálido; español **de "tú"**. Evitar clichés ("unlock", "elevate", "journey", "potenciar"). Frases cortas.

---

## 5. Cómo hacer cambios (de más fácil a más técnico)
1. **Panel `/admin`:** textos, precios, horarios, posts, podcasts, prensa, charlas, links.
2. **Editor web de GitHub** (sin instalar nada): abrir el archivo en su repositorio → ícono del lápiz → editar → **Commit changes**. Vercel publica solo. Sirve para cambiar fotos (*Add file → Upload files* en `src/assets/img/`, con el mismo nombre) o archivos fuera del panel.
3. **Con un asistente con herramientas de código** (Claude Code, por ejemplo): clonar el repositorio, hacer el cambio, correr `npm run build` para verificar y hacer push. Vercel publica solo.

Después de cualquier cambio: esperar a que Vercel diga **Ready** y probar (sección 6).

---

## 6. Pruebas (hacerlas después de cada paso)
- [ ] El inicio carga en celular y computadora. El video del hero se mueve y no hay scroll horizontal.
- [ ] **EN / ES** cambia el idioma; en un navegador en español abre `/es`.
- [ ] `/pick-my-brain` → **Book** → se ven días y horarios → **Continue** → el botón de pago abre Recurrente (o WhatsApp, si Recurrente aún no está conectado).
- [ ] Pago de prueba con `4242 4242 4242 4242` → vuelve a `/book` con la sesión y el horario.
- [ ] Los botones de correo y WhatsApp abren el mensaje prellenado.
- [ ] Los speaker kits y los starter kits se descargan en ambos idiomas.
- [ ] La sección del podcast muestra episodios recientes (no shorts).
- [ ] `/sitemap.xml`, `/robots.txt` y `/llms.txt` abren y muestran el dominio correcto.
- [ ] Al compartir el link por WhatsApp sale la tarjeta con su foto.
- [ ] `/admin` deja entrar con el token y guardar un cambio de prueba.

---

## 7. SEO para Google y para IAs (plan continuo)
**Ya implementado:** títulos y descripciones por idioma, `hreflang`, sitemap, robots.txt que permite a GPTBot, ClaudeBot, PerplexityBot, Google-Extended y otros, `llms.txt` con todo su perfil (se actualiza solo), datos estructurados (Person con `sameAs`, Service con precios, FAQPage, VideoObject, ScholarlyArticle, BlogPosting), og.jpg, imágenes optimizadas con texto alternativo y carga rápida.

**Lo que el asistente debe ayudar a mantener:**
1. **Un post al mes** (lo que Camila dijo que es realista) sobre negocios y emprendimiento. Usar preguntas reales que la gente busca ("cómo validar una idea de negocio", "cómo armar un pitch deck", "viajar sola por primera vez"), con título claro, un resumen de 1–2 frases y su experiencia personal. Las IAs citan contenido concreto, con datos y en primera persona.
2. **Misma identidad en todas partes:** el mismo nombre ("Camila Sáenz"), la misma descripción corta y el link a `camilasaenz.com` en Instagram, LinkedIn, YouTube, Luma, Outliers, TUTEEMI, los perfiles de sus papers y los podcasts donde participa. Si sale un perfil nuevo, agregarlo a `sameAs` en `src/lib/schema.ts` (o a `settings.json`).
3. **Links de regreso:** pedir que outliersgt.com, tuteemi.com, los organizadores de charlas, los podcasts y la prensa enlacen a `camilasaenz.com`. Es lo que más sube el SEO.
4. **Actualizar contenido** cuando haya logros nuevos (charlas, prensa, papers, números): números en `home.json`, prensa en `media.json`, papers en `about.json`. El `llms.txt` y los datos estructurados se actualizan solos.
5. **Revisar cada mes:** Search Console (búsquedas, clics, errores) y preguntarle a ChatGPT, Claude, Perplexity y Gemini *"¿Quién es Camila Sáenz?"* para ver si la describen bien. Si algo falta, reforzarlo en la web y en sus perfiles.
6. **Testimonios:** cuando los tenga, agregarlos en *Sesiones y precios → Testimonials* (la sección aparece sola). Suman confianza y SEO.

---

## 8. Mejoras futuras (cuando Camila quiera)
- **Bloquear horarios ya reservados:** guardar cada pago con un webhook de Recurrente en un almacenamiento simple de Vercel (por ejemplo Upstash KV, desde el marketplace de Vercel) y ocultar esos horarios en el calendario.
- **Confirmación automática por correo** con el link de Meet (necesita un servicio de correo como Resend).
- **Newsletter** con una herramienta (Kit, MailerLite, Beehiiv).
- **Fotos nuevas y recientes:** Camila iba a mandar más. Reemplazar en `src/assets/img/` con el mismo nombre o agregarlas a `src/components/home/Photos.astro`.
- **Productos futuros** (ella dijo "sí a todo"): curso online, libro, programa grupal, retiro, membresía. Se pueden vender con la misma integración de Recurrente.
- **Versión en chino** más adelante (la estructura bilingüe permite agregar `zh`).

---

## 9. Datos útiles
- Instagram: https://www.instagram.com/camilasaenz_/ · fotografía: https://www.instagram.com/camilasaenzphotos/
- LinkedIn: https://www.linkedin.com/in/camilasaenz/
- The Outliers Podcast (YouTube): https://www.youtube.com/@OutliersGuatemala (canal `UC7Fr6Pq1YA31BnB9uO5SxQA`)
- Playlist de entrevistas: https://open.spotify.com/playlist/4Xdb2X1hBB8UcBNAXYztxc
- TEDx: *Be Whoever You Want to Be* (TED.com), *The Next Chapter* (YouTube `EQ7cmhzg4HA`), *Happiness does not have a recipe. Or does it?* (YouTube `-kSiAai7lzI`)
- Papers: Sustainability (MDPI) 2025 y Frontiers in Research Metrics and Analytics 2026 (links en `about.json`).
- Sitio anterior (solo como fuente de contenido): https://camilasaenzblog.wixsite.com/camilasaenzblog
- IDs de sesiones: `pick-my-brain`, `pitch-deck`, `zero-to-one`, `solo-travel`.
- Política: cancelación o reprogramación hasta 24 h antes; después no hay reembolso. Pagos en USD, completos al reservar, online por Google Meet, en inglés o español.

## 10. Qué NO hacer
- No agregar Calendly, Wix ni otras plataformas con cuenta propia para cosas que el sitio ya hace.
- No pegar llaves secretas ni tokens en ningún chat.
- No quitar `robots.txt`, `sitemap.xml`, `llms.txt` ni los datos estructurados.
- No cambiar el inglés como idioma por defecto ni el estilo blanco y negro sin que Camila lo pida.
- No publicar precios, testimonios ni datos sin que Camila los confirme.
