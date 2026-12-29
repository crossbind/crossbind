# Spanish glossary

How the site speaks Spanish. Every Spanish string follows it, and a new term is added here before a page uses it.
es.react.dev's style guide and glossary (its wiki) are the base for the voice and for terms where the two overlap;
Microsoft's Spanish localization style guides (Spain, Mexico, neutral) set the neutral words and the gender-neutral
wording; the RAE's Ortografía sets numbers, quotation marks and capitals.

## Voice

- One Spanish for every country: words that every Spanish-speaking country uses, never one region's. A phone is
  "teléfono" (not móvil or celular), a computer "equipo" (not ordenador or computadora), a key is pressed with
  "presionar", a clip is a "video"; the plural you is "ustedes", never "vosotros", and the site rarely needs it.
  Spanish-speaking developers on GitHub live 79% in Latin America and 21% in Spain, and 64% in countries that write a
  decimal comma.
- The locale is `es`, the language's own: 1234, 12.345,6, 1,2 MB, 65 %, 30 de noviembre de 2026.
- The reader is "tú", as es.react.dev rules and Microsoft's Spanish guides recommend: "Puedes añadir C++ y Rust
  cuando lo necesites". A button or a link that invites the reader is the tú imperative: Empieza, Lee la guía,
  Pruébalo.
- A control that acts in a tool is the infinitive, as an app's buttons are: Ejecutar, Copiar, Cerrar, Restablecer,
  Iniciar sesión.
- People are named without a gender wherever a natural wording exists, by building the sentence on what they do:
  "quien la usa" (its user), "quienes la prueban" (testers), "quienes contribuyen a crossbind" (contributors), "por tu
  cuenta" (yourself), "quien lo instala" (everyone who installs it), "tu equipo". Where no wording reads naturally, the
  generic masculine. Never a doubled form (los usuarios y las usuarias), nor @, x or -e. A fixed technical compound
  keeps its form: "nombre de usuario", "cuenta de desarrollador".
- Code is never translated, its comments and strings included. Commands, file names, package names, API names and
  config keys stay as they are, and so does the hero's terminal.
- Spanish attaches no suffix to a name or an English term. An English term takes an article by the gender this
  glossary gives it: el worker, el bundle, el binding, el crate, la app, la skill, la caché; a name takes none:
  "crossbind compila…", "con SQLite".
- A placeholder never takes an article or an agreement that depends on its value: word the sentence so the value
  stands alone ("{count} bibliotecas listas para usar", "la biblioteca {name}", never "{name} está lista").
- A sentence with release data in it (a version, a count, the npm tag, a row only a published package brings) is a
  template in the page's source, `fill('…', values)`, and the catalog keys the template: translate the template, keep
  every placeholder, and translate the sentence a stable release shows as well as the beta one.
- Numbers and dates are written the `es` way: a decimal comma (1,2 MB, 1,2 s), a point between thousands from five
  digits up (1234, 12.345), a space before the percent sign (65 %), "30 de noviembre de 2026". A version keeps its
  points: WASI 0.3, 2.0.0-beta.85.
- Quotation marks are angular, «así», with “these” inside them and ‘these’ innermost, as the RAE's Ortografía
  recommends. A question opens with ¿ and an exclamation with ¡.
- A heading or a title capitalizes its first word and names alone: "Inicio rápido", "Hilos y workers".
- A comparison's title writes "crossbind vs. <tool>", with the abbreviation's point. A reason to pick a tool is a whole
  sentence in tú: "Quieres la misma app también en el teléfono." After a tool's name it reads "conviene si …".
- The headline reads "La cadena de herramientas\nmultiplataforma para JavaScript".
- The three claims are "Conserva tu stack", "C++ y Rust sin bindings" and "Publica en tiendas".
- Upper case goes through the page's language (`toLocaleUpperCase(lang)`), and Spanish capitals keep their accents:
  ATRÁS, VERSIÓN.
- A link to a guide page names the page as its Spanish title does: "[Hilos y workers](/guide/threads/)".
- Product UI labels stay as the product shows them in English: Settings › Accounts, "Release apps to testing tracks".
- Privacy, Terms and License are translated for information: each says "Esta traducción es solo informativa; el texto
  vinculante es el original en inglés." (DocumentPage, from the page's `bindingInEnglish`), and its dates and periods
  are translated as written. The MIT License has no official Spanish translation; its copyright line keeps the notice
  and the names as written and says the rest as the footer does: Copyright (c) 2026 Buğra Sarı y quienes contribuyen a
  crossbind.

## Terms

On first use the English stays in parentheses when a reader may know only it: "empaquetador (bundler)". The
parentheses go in the first body sentence of a page that uses the term, never in a heading, a table cell or the
page's description. A term es.react.dev keeps in English stays English: bundle, callback, framework, string.

| English | Spanish |
|---|---|
| About panel (macOS) | panel Acerca de |
| accelerator (a menu item's) | atajo |
| access key (a storage's) | clave de acceso (f) |
| action sheet (Apple) | hoja de acciones |
| addon (Node-API) | complemento: complemento de Node-API |
| advisory (security) | aviso de seguridad |
| agent (coding) | agente de programación; agente |
| ambient module (TypeScript) | módulo ambiental |
| amplification (XML entities) | amplificación: límite de amplificación |
| app | app (f), apps: "la app", "una app de escritorio", as Apple and Google write it |
| app host | host de apps |
| App Review, TestFlight | as Apple names them: "tras App Review", "a través de TestFlight" |
| area of use (a CRS's) | área de uso |
| array | array (m): "un array de JavaScript" |
| as is (a license's) | «tal cual»: "SE PROPORCIONA «TAL CUAL»" |
| attack names (billion laughs, quadratic blowup) | as written: "el ataque billion laughs" |
| attribute (Rust; a GIS feature's; XML) | atributo; (attribute) on first use for Rust |
| Back (Android's) | botón Atrás: "el botón Atrás de Android"; a page takes it: "se encarga del botón Atrás" |
| band (a raster's) | banda |
| bind, bound (a C++ or Rust name) | exponer a JavaScript: "Los miembros public se exponen a JavaScript" |
| binding | binding (m): "los bindings generados" |
| blob | blob (m) |
| bootstrapper (an installer's) | instalador de arranque |
| bounding box | rectángulo envolvente |
| bridge (generated) | puente |
| Bridge library | biblioteca Bridge |
| browser engine, web engine | motor de navegador, motor web |
| bucket (R2's) | bucket (m), buckets |
| budget (an error budget) | margen de error |
| buffer (memory) | búfer; in a title, memoria: "Punteros y memoria" |
| build (verb) | compilar |
| build (noun) | compilación |
| bundle (a bundler's output), bundle id (Apple) | bundle (m), bundle ID: "el paso de bundle" |
| bundler | empaquetador (bundler) |
| CA bundle | paquete de certificados de CA |
| cache | caché (f): "la caché" |
| callback | callback (m) |
| Changelog | Registro de cambios |
| certificate, certificate signing request (CSR) | certificado, solicitud de firma de certificado (CSR) |
| channel (an extension's: `app:part`, opened by the app) | canal (m): "el canal `app:part`" |
| check (one `crossbind doctor` runs); it passes | comprobación; superarse: "si se supera" (VS Code, GitHub Docs) |
| checksum | suma de comprobación |
| chroma subsampling | submuestreo de croma; (chroma subsampling) on first use |
| chunk (PNG) | chunk (m) |
| clean build | compilación desde cero: "tiempo de compilación desde cero" |
| client component (React) | componente de cliente (Client Component) |
| climb, descent (a track's) | desnivel positivo, desnivel negativo |
| commit (a file to the repository) | incluir en el repositorio: "inclúyelo en el repositorio" |
| compile (noun), compiler | compilación, compilador |
| config (a tool's) | configuración: "la configuración de la herramienta" |
| conformal, equal-area (projections) | conforme, equivalente |
| console | consola |
| constructor | constructor |
| consumer (a project that uses a library) | proyecto que la usa: "un proyecto que usa la biblioteca" |
| container | contenedor |
| contour lines | curvas de nivel |
| contribution (to a channel) | contribución |
| coordinate pair | {x}; {y}: a semicolon between the two, as each number takes a decimal comma |
| copyright notice, permission notice | aviso de copyright, aviso de permiso |
| coverage (GEOS, polygons that share borders) | cobertura; (coverage) on first use |
| crate | crate (m) |
| cross-origin isolation | aislamiento entre orígenes |
| data files (assets) | archivos de datos |
| dataset (GDAL) | conjunto de datos |
| decompress | descomprimir |
| deployment target (Apple) | destino de implementación |
| destructor | destructor |
| dev server | servidor de desarrollo |
| device | dispositivo |
| digest (a container image's) | digest (m): "fijada por digest" |
| digest (a hash function's output) | resumen; the function by its name: algoritmo de resumen |
| dictionary (compression) | diccionario |
| Docs | Documentación |
| driver (GDAL) | controlador |
| drops (files dropped on the page) | archivos soltados: the section "Drops" is "Archivos soltados" |
| effect (React) | Efecto, capitalized as es.react.dev writes React's own concepts |
| element (XML) | elemento |
| encoding (text), code page | codificación, página de códigos |
| entitlement (Apple) | entitlement (m) |
| entity (XML) | entidad: entidad externa, entidad de parámetro |
| enum | enum (m): "el enum `GEOSBufCapStyles`" |
| escape hatch | vía de escape |
| exception | excepción |
| executable | ejecutable |
| exit code | código de salida (VS Code) |
| extension | extensión |
| feature (a crate's or a library's optional part) | feature (f): "las features de un crate" |
| feature (a GIS vector record) | objeto espacial, as QGIS names it; never entidad, which is XML's |
| feature (Cargo) | feature (f): "las features de Cargo" |
| file input (HTML) | entrada de archivos |
| fingerprint files | archivos de huella |
| flag (compiler) | flag (m): "los flags del compilador" |
| flat binding ABI | ABI plana de bindings |
| footprint (a raster's) | huella |
| frame (HTML, a page's) | marco: "el marco superior de la página" |
| frame (zstd) | trama |
| framework | framework (m) |
| free (a license's: "free under the MIT license") | gratis y libre, both, as the MIT license grants both: "puedes usarlo gratis y libremente bajo la licencia MIT"; beside "open source", gratuito alone: "gratuito y de código abierto" |
| free (a price: a Free plan, a free Personal Team) | gratuito |
| free (memory) | liberar |
| garbage collector | recolector de basura |
| garbled text | texto corrupto |
| geodesic, rhumb line | geodésica, loxodrómica |
| geotransform (GDAL) | geotransformación |
| global shortcut | atajo de teclado global |
| glue code | código de unión |
| Google sign-in | sesión de Google |
| graph (of extensions) | grafo |
| graticule | retícula |
| grid file (PROJ) | archivo de rejilla |
| Guide | Guía |
| handle (a native object's) | handle (m) |
| handler (a parser's callback) | manejador: manejador de inicio |
| handshake (TLS) | negociación; (handshake) on first use |
| hash | hash (m) |
| header (a file format's: JPEG, gzip, a blob's) | encabezado: "el encabezado JPEG" |
| header (C, C++) | archivo de encabezado, always with "archivo" |
| header (HTTP) | encabezado HTTP; a named one: los encabezados COOP/COEP |
| heading (a direction) | rumbo |
| heap (memory) | heap (m); the stack is pila |
| heartbeat (a runner's) | señal de actividad |
| held event | evento retenido; to hold one: retener |
| hillshade | sombreado |
| hook | hook (m) |
| host (the machine a build runs on) | equipo: "una compilación en el equipo" |
| idempotent | idempotente |
| image (a container's) | imagen: imagen de la cadena de herramientas |
| host (the app's native side) | host (m) |
| host (a server that serves the site) | servidor |
| hot reload | recarga en caliente (hot reload) |
| import (verb) | importar |
| installer | instalador; setup program: programa de instalación |
| intent filter (Android) | filtro de intents |
| issue (GitHub) | issue (m): "abre un issue" |
| issuer ID (App Store Connect) | ID del emisor |
| JavaScript-only (a demo's) | Solo JavaScript |
| keychain | llavero |
| launch (an app's) | apertura: "una apertura posterior"; to launch: abrir, arrancar |
| launcher (a program that starts another) | lanzador |
| layer (GIS) | capa |
| legacy provider (OpenSSL) | legacy provider, as OpenSSL names it |
| lesson, step (the tutorial's) | lección, paso |
| liability, liable | responsabilidad, ser responsable |
| library | biblioteca, never librería |
| link (native code), linker | enlazar, enlazador: "el código se enlaza" |
| listing (a store's) | ficha de la tienda |
| loader (JavaScript) | cargador: cargador de JavaScript |
| location (a device's) | ubicación |
| lockfile | lockfile (m) |
| log (what a program writes) | registro; a log callback: callback de registro |
| Mac | Mac (m): "en un Mac" |
| machine (a computer), VM | equipo: "este equipo"; máquina virtual |
| Machine settings (~/.crossbind/config.json) | ajustes locales |
| macro | macro (f) |
| main export (a package's) | exportación principal |
| main process (a desktop app's) | proceso principal |
| metadata | metadatos |
| mount | montar |
| multithreaded, single-threaded | multihilo, de un solo hilo |
| mutex | mutex (m) |
| namespace (XML) | espacio de nombres |
| native | nativo |
| native view | vista nativa |
| none (a value) | ninguno |
| northing | coordenada norte |
| notarize (Apple) | notarizar |
| notices (the license texts an app carries) | avisos: "los avisos de licencia" |
| optional (`std::optional`) | valor opcional; in a sample's title, optional: "Errores y optional" |
| origin (a page's, a served one) | origen; to serve one: servir un origen |
| out-parameter | parámetro de salida |
| output (a run's) | salida |
| overlay (GEOS: intersection, union, difference) | superposición |
| overload | sobrecarga |
| override point | punto de sobrescritura |
| overrides (crossbind.overrides.js) | sobrescrituras |
| overview (a raster's) | vista general; (overview) on first use |
| Owner, Lens (EXIF) | Titular, Objetivo |
| package | paquete |
| package source | fuente de paquetes |
| packager (an extension's: it makes a form, as a `.dmg` or an MSIX package, from an output) | generador de paquetes; empaquetador is the bundler |
| page thread | hilo de la página |
| page update, update of the page | actualización de la página |
| parse, parser | analizar, analizador |
| part (an app's, `app:part`) | parte (f): "una parte nativa de la app" |
| Personal Team (Apple) | Personal Team, as Apple names it |
| picker (the system's) | selector: "el selector de archivos" |
| pitfalls, Limits, Where to next (sections) | Errores comunes, Límites, Siguientes pasos |
| plain Rust | Rust puro |
| playground | Playground (m), as MDN and TypeScript keep it in Spanish: the page's name and the navbar's label; el playground in a sentence; its address stays /es/playground/ |
| playbook (docs/playbooks) | playbook (m) |
| plugin | plugin (m) |
| pointer | puntero; a Git LFS pointer file: archivo puntero de Git LFS |
| port (a crossbind port) | Not used since ADR-0021 (8 Dec 2026): biblioteca (f), bibliotecas; "bibliotecas de crossbind" where it must be told from another's. The guide page "Prebuilt libraries" is "Bibliotecas precompiladas". |
| post-quantum | poscuántico |
| prebuilt | precompilado; a ready-made library: biblioteca lista para usar |
| predictor (compression) | predictor |
| prerelease | versión preliminar (prerelease) |
| preview (a project's, in the crossbind app) | vista previa |
| private key, public key | clave privada, clave pública |
| probe extension (a test's) | extensión de sondeo |
| production | producción: "en producción" |
| progressive, baseline (JPEG) | progresivo, secuencial (baseline) |
| projection, projected CRS | proyección, CRS proyectado |
| promise | promesa |
| prompt (the line a reader pastes into their agent) | the reader's own words to the agent, in tú as the page is: "Lee las instrucciones de {url} y síguelas para añadir crossbind a este proyecto."; the word itself: prompts (m), Prompts as a label |
| publish (to an app store) | publicar: "Publicar en tiendas de apps"; enviar right after a publicar, as on the hero |
| public (a package's headers or API) | público; public and private stay as C++ keywords for members |
| publisher (a store extension) | publicador; a software publisher, as a signature names it: editor |
| push (notification) | push (m): "un push silencioso" |
| quick action (iOS, Android) | acción rápida |
| raw results (a benchmark's) | resultados sin procesar |
| recipe | receta |
| registry (npm, crates.io, container images) | registro: el registro de npm, un registro de imágenes |
| registry mirror | réplica del registro |
| release (a version) | versión |
| release (putting one out), GitHub release | publicación; release de GitHub |
| release build | compilación de producción |
| release train | tren de versiones |
| relief, shaded relief | relieve, relieve sombreado |
| relink kit | kit de reenlazado |
| repository | repositorio |
| reproject, reprojection | reproyectar, reproyección |
| required reason API (Apple) | las API que exigen un motivo |
| role (an extension's) | rol; to take one: asumir un rol |
| rollout, staged rollout | lanzamiento, lanzamiento por etapas |
| round trip (to the worker) | ida y vuelta |
| route (an extension's URLs) | ruta |
| runner | ejecutor |
| runtime (where code runs: a browser, Node.js) | entorno de ejecución |
| runtime (the layer, run time) | tiempo de ejecución |
| Runtime API (the page) | Runtime API |
| sample (the playground's) | ejemplo; the Samples menu reads Ejemplos |
| sandbox | sandbox (m); App Sandbox as Apple names it |
| SBOM | SBOM (m): "un SBOM" |
| scaffold, scaffolder | generar, generador |
| secret (CI) | secreto |
| second (a run's time) | s, the SI symbol: "Tiempo 1,2 s" |
| self-signed | autofirmado |
| service account | cuenta de servicio |
| shell (a desktop's: open, reveal, trash) | shell (m): "las funciones del shell" |
| shell (a polygon's outer ring) | contorno |
| ship | publicar; incluir for files a package carries |
| sign in, sign out | iniciar sesión, cerrar sesión |
| sign-in (a way to sign in: GitHub, Apple) | método de inicio de sesión |
| Simulator (iOS) | Simulator, as Apple names it: "el iOS Simulator" |
| skill | skill (f): "la skill de crossbind" |
| slice (Rust) | slice (m) |
| sliver (a thin gap or overlap) | astilla |
| slot (a pointer's, a module's) | ranura: ranura del puntero |
| snapshot (a preview's web build) | instantánea |
| spatial index, spatial filter | índice espacial, filtro espacial |
| spec (a Nitro Module's) | spec (f): "una spec de TypeScript" |
| specifier (an import's) | especificador de módulo |
| splash screen | pantalla de arranque |
| stack (memory) | pila |
| staging folder | carpeta de preparación |
| standalone package | paquete independiente |
| start at login | arranque automático al iniciar sesión |
| static export (Next.js) | exportación estática |
| static library (a .a archive) | biblioteca estática |
| status tray (Linux) | bandeja de estado |
| store (a package source's) | almacén |
| store review | revisión de una tienda: "sin pasar por la revisión de una tienda" |
| stream (data) | flujo: "por flujos" |
| streaming compile (wasm) | compilación en streaming (streaming compile) |
| string | string (m) |
| struct (C, C++) | struct (m): "un struct de C"; a class is clase |
| sublicense | sublicenciar |
| submission (a store's) | envío |
| tarball | tarball (m) |
| target | destino |
| team (Apple) | equipo de desarrollo |
| template (C++) | plantilla (template) |
| template (create-crossbind) | plantilla: "Empieza con una plantilla" |
| tenant | inquilino |
| test card (an image) | imagen de prueba |
| tester | quienes prueban la app; as a group, el grupo de prueba |
| third-party | de terceros |
| thread, main thread | hilo, hilo principal |
| tiepoint (GeoTIFF) | punto de enlace |
| tile (an image's, a map's) | tesela |
| token | token (m) |
| tool (a project's: Vite, Rsbuild, webpack…) | herramienta: "la herramienta del proyecto" |
| toolchain | cadena de herramientas |
| tooltip | información sobre herramientas |
| track (Google Play) | segmento, as Google Play names it: segmento de prueba, segmento de producción |
| track (GPS, GPX) | recorrido; a route is ruta, a waypoint punto de paso |
| transliterate | transliterar |
| tray icon | icono en la bandeja |
| Try it (the tutorial's) | Pruébalo |
| Tutorial | Tutorial |
| union (C) | unión (f): "la unión `PJ_COORD`" |
| upload, upload key | subir, subida; clave de subida |
| updater | actualizador |
| upstream | upstream |
| user activity (Apple) | actividad de usuario |
| variadic | variádico: "una función variádica" |
| variant (a library's) | variante |
| vendored (sources) | copias incorporadas |
| viewshed | cuenca visual |
| warning; problem (what a check finds) | advertencia; problema (VS Code) |
| warranty | garantía |
| watch mode | modo watch |
| webview | webview (m) |
| well-formed (XML) | bien formado |
| work directory | directorio de trabajo |
| worker, worker mode | worker (m), modo worker |
| workflow, job (GitHub Actions) | workflow (m), job (m) |
| workspace (npm, pnpm) | workspace (m) |
| workspace root | raíz del workspace |
| wrapper | wrapper (m): "un pequeño wrapper" |

## Release notes

A translated note, releases/crossbind/es/<version>.md, keeps its English block for block: the same headings,
paragraphs, list items and code blocks, and each inline code span and link target as written (test/changelog.test.mjs
checks). A bold lead-in is translated with its sentence. The headings read:

| English | Spanish |
|---|---|
| Highlights | Lo más destacado |
| Breaking changes | Cambios incompatibles |
| Migration notes | Notas de migración |
| Fixes | Correcciones |
| Known limitations | Limitaciones conocidas |
| None. / None known. | Ninguno., Ninguna. by the heading's noun / No se conoce ninguna. |
| What is in it, Upgrading (entries before the notes) | Qué incluye, Actualización |
