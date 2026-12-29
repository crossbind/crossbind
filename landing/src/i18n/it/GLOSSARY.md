# Italian glossary

How the site speaks Italian. Every Italian string follows it, and a new term is added here before a page uses it.
Microsoft's Italian localization style guide (ita-ita) sets the voice, the gender-inclusive wording and, through
Microsoft Terminology, the terms an interface uses; it.react.dev and Astro's Italian docs show how Italian developer
documentation addresses its reader and which developer terms stay English.

## Voice

- The Italian of Italy, which every Italian-speaking reader reads. The locale is `it`: 1234, 12.345,6, 1,2 MB, 65%,
  30 novembre 2026. Switzerland's `it-CH` (12'345.6) is not used.
- The reader is tu, as Microsoft's Italian guide ("Vuoi continuare?", "fai clic su Annulla"), it.react.dev ("Questa
  pagina ti darà…") and Astro's Italian docs ("Fai un tour guidato") address theirs: "Puoi aggiungere C++ e Rust
  quando ti servono."
- A button or a link label is the tu imperative, as Italian interfaces write them (Salva, Annulla, Accedi), whether it
  acts in a tool (Esegui, Copia, Chiudi, Reimposta, Accedi, Esci) or invites the reader (Inizia, Leggi la guida, Prova
  nel Playground). Prose instructs in the imperative and names a control in « »: "Premi di nuovo «Esegui»."
- A heading or a demo title that names an action is the infinitive, as it.react.dev's headings are ("Creare e
  annidare componenti", "Aggiungere stili"): "Installare il pacchetto", "Leggere le codifiche che TextDecoder
  rifiuta". A heading that names a thing is a noun: "Avvio rapido", "Limiti".
- People are named without a gender wherever a natural wording exists, as Microsoft's guide recommends (its strategy 2:
  neutral nouns, relative pronouns, rephrasing): "chi usa l’app" (its users), "le persone che testano l’app" (testers),
  "chi contribuisce a crossbind" (contributors), "l’utente" (the elided article has no gender), "Ti diamo il
  benvenuto" (welcome). Where no wording reads naturally, the generic masculine plural (its strategy 3): "gli
  sviluppatori". Never a doubled form (gli sviluppatori e le sviluppatrici), a slash (utente/i), an asterisk or a
  schwa (sviluppatorə), which Microsoft's guide and the Accademia della Crusca's 2023 opinion advise against. A fixed
  technical compound keeps its form: "nome utente", "account sviluppatore".
- Code is never translated, its comments and strings included. Commands, file names, package names, API names and
  config keys stay as they are, and so does the hero's terminal.
- An English term that stays takes the gender this glossary gives it and no plural ending, as Italian treats a loanword:
  il binding (i binding), il bundler (i bundler), la build (le build), il worker (i worker), l’hook (gli hook), il
  framework (i framework), il file (i file), il crate (i crate), l’app (f, le app: "un’app desktop"). A product or
  library name takes no article: "crossbind compila…", "con SQLite", "in Vite". A name in inline code follows the
  noun that says what it is: il file `crossbind.config.js`, la funzione `initNative`.
- A placeholder never takes an elided article or an articulated preposition, since its value decides the form: word
  the sentence so the value stands alone after a noun, "la libreria {name}", "il pacchetto {name}", never "l’{name}",
  "dell’{name}" or "{name} è pronta". A number may follow di ("più di {count} file"), as digits never elide.
- A sentence with release data in it (a version, a count, the npm tag, a row only a published package brings) is a
  template in the page's source, `fill('…', values)`, and the catalog keys the template: translate the template, keep
  every placeholder, and translate the sentence a stable release shows as well as the beta one.
- Numbers and dates are written the `it` way, as `Intl.NumberFormat('it')` writes them: a decimal comma (1,2 MB,
  1,2 s), a point between thousands from five digits up (1234, 12.345; a year, a port or an EPSG code is never
  grouped), no space before the percent sign (65%), "30 novembre 2026". A version keeps its points: WASI 0.3,
  2.0.0-beta.85. A coordinate pair is "{x}; {y}", as each number takes a decimal comma. A size in pixels is written
  as the demos print it (4032×3024; in prose 1024 × 1024). A ratio is written with volte: "circa 10 volte più lento".
- Quotation marks are « » (caporali) with no space inside, and “ ” inside them, as Italian typography sets them
  (Microsoft's guide accepts the source's marks in software; the site sets « » as Spanish and French do). Emphasis is
  italic, never quotation marks. A dash between clauses is the en dash with a space on each side – as here – and is
  rare: a comma, a colon or parentheses come first.
- The apostrophe is the typographic one, ’, everywhere, as Microsoft's Italian guide writes it ("C’è un problema",
  "l’unità flash"): l’app, un’app, dell’API, c’è, po’. The guide's search reads ' and ’ alike
  (src/guide/search.js), so a reader who types either finds the page.
- A capital E with an accent is È, never E': "È possibile…". Upper case goes through the page's language
  (`toLocaleUpperCase(lang)`), and Italian capitals keep their accents: PERCHÉ, GIÀ, COSÌ.
- A heading or a title capitalizes its first word and names alone: "Avvio rapido", "Thread e worker".
- Where the code joins what it shows, Italian writes as English does: ", " between a list's items and a description's
  parts, "; " where English puts a semicolon, ": " between a label and its value, so it needs no `SEPARATORS` entry.
- A count's noun takes its number by CLDR's Italian rule: 1 takes the singular, 0, 1,5 and every other count the
  plural ("0 righe", "1 riga", "2 righe", "1,5 ore"); CLDR's "many" is for round millions alone and takes the plural
  too, so Italian keeps the two forms and is not in `PLURAL_FORMS`. A loanword has one form: "1 file", "3 file".
- Place names in sample data: the Italian name where Italian has one (Pechino, Mosca, Londra, Parigi, Il Cairo,
  Monaco di Baviera), every other as written (Tokyo, Singapore, Mumbai, New York).
- The headline reads "La toolchain multipiattaforma\nper JavaScript".
- The three claims are "Mantieni il tuo stack", "C++ e Rust senza binding" and "Pubblica sugli store".
- A link to a guide page names the page as its Italian title does: "[Thread e worker](/guide/threads/)".
- Product UI labels stay as the product shows them in English, in « »: «Settings» › «Accounts», «Release apps to
  testing tracks».
- The agent prompt speaks to the agent in tu too, as a request: "Recupera e segui le istruzioni su {url} per
  aggiungere crossbind a questo progetto."
- Privacy, Terms and License are translated for information: each says "Questa traduzione è fornita solo a scopo
  informativo; fa fede il [testo in inglese]({href})." (DocumentPage, from the page's `bindingInEnglish`), and
  its dates and periods are translated as written. The MIT License has no official Italian translation; its copyright
  line keeps the notice and the names as written and says the rest as the footer does.

## Terms

On first use the English stays in parentheses when a reader may know only it: "ricaricamento rapido (hot reload)".
The parentheses go in the first body sentence of a page that uses the term, never in a heading, a table cell or the
page's description. A term Italian developers say in English stays English, as it.react.dev and Microsoft Terminology
keep them: build, bundle, bundler, cache, callback, framework, hook, plugin, runtime, sandbox, thread, worker.

| English | Italian |
|---|---|
| accelerator (a menu item's) | scorciatoia da tastiera (f) |
| access key (a storage's) | chiave di accesso (f) |
| action sheet (iOS) | action sheet (m), invariable: "finestre di dialogo, action sheet" |
| addon (Node-API) | addon (m), invariable: un addon Node-API |
| age rating | classificazione per età (f) |
| agent (coding) | agente di programmazione (m); agente |
| ambient module (TypeScript) | modulo ambient (m) |
| amplification (XML entities) | amplificazione (f): limite di amplificazione |
| app | app (f), invariable: "l’app", "le app", "un’app desktop", as Apple's Italian pages write it |
| app extension (Apple: a widget, a share extension) | estensione di app (f): "le estensioni di app iOS" |
| app extension (crossbind: an extension for apps) | estensione per app (f) |
| App Group (Apple) | App Group (m), invariable: "l’App Group dell’app" |
| App Review, TestFlight | as Apple names them: "dopo App Review", "tramite TestFlight" |
| app signing key (Google Play) | chiave di firma dell’app (f) |
| area of use (a CRS's) | area di utilizzo (f) |
| as is (a license's) | «COSÌ COM’È»: "IL SOFTWARE VIENE FORNITO «COSÌ COM’È»" |
| attack names (billion laughs, quadratic blowup) | as written: "l’attacco billion laughs" |
| attribute (Rust; a GIS feature's; XML) | attributo (m); (attribute) on first use for Rust |
| Back (Android's) | pulsante Indietro (m): "il pulsante Indietro di Android"; a page handles it: "gestisce il pulsante Indietro" |
| balloon (a Windows tray icon's) | fumetto (m): "un fumetto dell’icona nell’area di notifica" |
| band (a raster's) | banda (f) |
| bind, bound (a C++ or Rust name) | esporre a JavaScript: "I membri public vengono esposti a JavaScript" |
| binding | binding (m), invariable: "i binding generati" |
| blob | blob (m), invariable |
| branch (Git) | ramo (m), as Microsoft Terminology names it |
| bridge (generated) | bridge (m), invariable |
| browser engine, web engine | motore di browser (m); a table's label is Motore web |
| bucket (R2's) | bucket (m), invariable |
| budget (an error budget) | margine (m): margine di errore |
| buffer (memory) | buffer (m), invariable |
| build (verb) | compilare, for code and for an app's build: "crossbind compila il C++ per ogni piattaforma"; the hero's "Build and ship" is Crea e pubblica |
| build (noun) | build (f), invariable: "la prima build", "una build di debug" |
| bundle (a bundler's output), bundle id (Apple) | bundle (m), invariable; ID bundle (m), as Apple's Italian pages write it |
| bundler | bundler (m), invariable |
| cache | cache (f), invariable |
| callback | callback (f), invariable: "una callback" |
| certification (a store’s) | certificazione (f) |
| Changelog | Note di rilascio (f, pl): the page, the navbar's item and the links to it |
| certificate, certificate signing request (CSR) | certificato (m), richiesta di firma del certificato (f) (CSR) |
| channel (an extension's: `app:part`, opened by the app) | canale (m): "il canale `app:part`"; a Google Play track is a canale too, on its own pages |
| check (one `crossbind doctor` runs); it passes | controllo (m); superato: "se è superato" (VS Code) |
| checkout (git) | checkout (m), invariable: "su un checkout appena creato" |
| checksum | checksum (m), invariable, as Microsoft Terminology keeps it |
| chroma subsampling | sottocampionamento della crominanza (m); (chroma subsampling) on first use |
| client component (React) | componente client (m) (Client Component) |
| clipboard | appunti (m pl): "legge gli appunti" |
| commit (git) | commit (m), invariable; the verb: eseguire il commit: "esegui il commit del file" |
| compile (noun), compiler | compilazione (f), compilatore (m) |
| config (a tool's) | configurazione (f): "la configurazione dello strumento" |
| conformal, equal-area (projections) | conforme, equivalente |
| console | console (f), invariable |
| constructor | costruttore (m) |
| consumer (a project that uses a library) | progetto che la usa: "un progetto che usa la libreria" |
| container | container (m), invariable, as Docker's users say it |
| contour lines | curve di livello (f) |
| contract (an extension's) | contratto (m) |
| contribution (to a channel) | contributo (m) |
| copyright notice, permission notice | avviso di copyright (m), avviso di autorizzazione (m) |
| coverage (GEOS, polygons that share borders) | copertura (f); (coverage) on first use |
| crate | crate (m), invariable: "il crate", "i crate" |
| cross-origin isolated | isolata tra origini (cross-origin isolated) on first use |
| data files (assets) | file di dati (m) |
| decompress | decomprimere |
| define (C preprocessor) | macro (f): "le macro che una ricetta definisce" |
| descriptor (an extension's) | descrittore (m) |
| destructor | distruttore (m) |
| dev server | server di sviluppo (m) |
| digest (a hash function's output) | digest (m), invariable, as Microsoft Terminology keeps it |
| dictionary (compression) | dizionario (m) |
| Docs | Documentazione (f) |
| draft (a release, a submission) | bozza (f); "in bozza" |
| effect (React) | effetto (m) |
| element (XML) | elemento (m) |
| emit (an event) | emettere: "gli eventi che il C++ dell’app emette" |
| emulator (Android) | emulatore (m) |
| encoding (text), code page | codifica (f); tabella codici (f), as Microsoft Terminology names it |
| entitlement (Apple) | entitlement (m), invariable |
| entity (XML) | entità (f), invariable: entità esterna, entità parametro |
| entry (an extension's native entry point) | punto di ingresso (m) |
| enum | enum (m), invariable: "l’enum `GEOSBufCapStyles`" |
| escape hatch | via d’uscita (f) |
| exception | eccezione (f) |
| executable | eseguibile (m) |
| exit code | codice di uscita (m) (VS Code) |
| extension | estensione (f) |
| feature (a GIS vector record) | elemento (m), as QGIS's Italian names it: "gli elementi del layer" |
| feature (Cargo) | feature (f), invariable: "le feature che dichiari" |
| feature graphic (Google Play) | grafica in primo piano (f) |
| file manager | file manager (m), invariable |
| flag (compiler) | flag (m), invariable: i flag del compilatore |
| fork (Git) | fork (m), invariable; creare un fork: "Crea un fork di `microsoft/winget-pkgs`" |
| form (HTML) | form (m), invariable; never modulo, which is a JavaScript module |
| frame (zstd) | frame (m), invariable |
| framework | framework (m), invariable, as it.react.dev keeps it |
| free (a license's: "free under the MIT license") | gratuito e libero, both, as the MIT license grants both: "utilizzabile gratuitamente e liberamente con licenza MIT" |
| free (a price: a Free plan, a free Personal Team) | gratuito |
| free (memory) | liberare |
| garbage collector | garbage collector (m), as Microsoft Terminology keeps it |
| gate (a preview's access gate) | controllo di accesso (m) |
| geodesic, rhumb line | geodetica (f), lossodromia (f) |
| global shortcut (a keyboard's, system-wide) | scorciatoia globale (f): "scorciatoie globali" |
| glue code | codice di raccordo (m); (glue code) on first use |
| graticule | reticolo (m) |
| Guide | Guida (f) |
| handle (a native object's) | handle (m), invariable |
| handler (a parser's callback) | gestore (m): gestore di inizio elemento |
| handler (a served origin's, a route's) | gestore (m), as a parser's |
| handshake (TLS) | handshake TLS (m) |
| hash | hash (m), invariable: funzione di hash |
| header (a file format's: JPEG, gzip, a blob's) | intestazione (f): "l’intestazione JPEG" |
| header (C, C++) | file di intestazione (m), as Microsoft Terminology names it; a page's first body use "file di intestazione (header)" |
| header (HTTP) | intestazione HTTP (f); named ones: le intestazioni COOP/COEP |
| header-only (library) | header-only, invariable: "le librerie header-only" |
| heap (memory) | heap (m), invariable; the stack is lo stack |
| held event, hold (an event) | evento trattenuto (m); trattenere |
| hillshade | ombreggiatura (f) |
| hook | hook (m), invariable: "gli hook", as it.react.dev keeps it |
| idempotent | idempotente |
| image (a container's) | immagine (f): immagine degli strumenti |
| host (the app's native side) | host (m), invariable |
| host (a server that serves the site) | server (m) |
| hot reload | ricaricamento rapido (m), as Microsoft Terminology names it; (hot reload) on first use |
| import (verb) | importare |
| installer | installer (m), invariable, as Italian developers say it; Microsoft's programma di installazione where a sentence names the setup program |
| isolate (V8) | isolate (m), invariable: "un isolate V8" |
| issue (GitHub) | issue (f), invariable: "apri una issue" |
| keychain | portachiavi (m), as Apple's Italian names its app, Accesso Portachiavi |
| keystore | keystore (m), invariable |
| Latest (GitHub’s release label) | «Latest», GitHub’s own label |
| launch screen | schermata di avvio (f) |
| launcher (a program that starts another) | launcher (m), invariable |
| layer (GIS) | layer (m), invariable, as QGIS's Italian keeps it |
| legacy provider (OpenSSL) | legacy provider (m), as OpenSSL names it |
| lesson, step (the tutorial's) | lezione (f), passaggio (m) |
| liability, liable | responsabilità (f), essere responsabile |
| library | libreria (f), as Microsoft Terminology and Italian developers write it |
| link (native code), linker | collegare: "il codice viene collegato"; the step: linking (m); linker (m) |
| listener (an event's) | listener (m), invariable: "i listener del suo nome" |
| listing (a store's) | scheda (f): "la scheda dello store", as Google Play's Italian says scheda dello Store |
| loader (JavaScript) | loader (m), invariable |
| lockfile | lockfile (m), invariable |
| log (what a program writes) | log (m), invariable, as Microsoft Terminology keeps it |
| macro | macro (f), invariable |
| main export (a package's) | esportazione principale (f) |
| main process (Electron, Electrobun) | processo principale (m) |
| matrix (GitHub Actions) | matrice (f) |
| metadata | metadati (m, pl) |
| modal | modale: "è modale rispetto alla finestra" |
| mount | montare: "montare la cartella nel container" |
| multithreaded, single-threaded | multithread, single-thread (invariable): una build multithread |
| mutex | mutex (m): un mutex |
| namespace (XML) | spazio dei nomi (m), as Microsoft Terminology names it |
| native | nativo |
| native view | vista nativa (f): "viste native" |
| notarize (Apple) | notarizzare, notarizzazione (f), as Apple's Italian pages write them |
| notices (the license texts an app carries) | avvisi: "gli avvisi di licenza" |
| notification center (Apple) | centro notifiche (m) |
| Object lifetime (the Runtime API's section) | Ciclo di vita degli oggetti |
| optional (`std::optional`) | valore opzionale (m); in a sample's title, optional |
| origin (a page's), served origin | origine (f); origine servita |
| out-parameter | parametro di output (m) |
| output (a run's) | output (m), invariable |
| over-the-air update, update without a store | aggiornamento senza store (m) |
| overlay (GEOS: intersection, union, difference) | sovrapposizione (f); (overlay) on first use |
| overload | overload (m), invariable, as Microsoft Terminology keeps it |
| override point | punto di sostituzione (m) |
| overview (a raster's) | overview (f), invariable; (piramide) where a GIS reader knows it so |
| package | pacchetto (m): un pacchetto npm |
| package manager | gestore di pacchetti (m) |
| package source (an extension's role) | sorgente di pacchetti (f) |
| package store (Conan's) | cartella dei pacchetti compilati (f) |
| packager (an extension's: it makes a form, as a `.dmg` or an MSIX package, from an output) | packager (m), invariable |
| page thread | thread della pagina (m) |
| page update, update of the page | aggiornamento della pagina (m) |
| panic (Rust) | panic (m), invariable |
| parent window | finestra padre (f) |
| parse, parser | analizzare; parser (m), as Microsoft Terminology keeps it |
| part (an app's, `app:part`) | parte (f): "una parte nativa dell’app" |
| picker (a system's) | selettore (m): "il selettore di file" |
| plain Rust | Rust puro |
| playground | Playground (m): the page's name and the navbar's label; il Playground in a sentence; "Prova nel Playground"; its address stays /it/playground/. Microsoft Terminology keeps playground |
| playbook (docs/playbooks) | playbook (m), invariable |
| plugin | plugin (m), invariable: plugin del bundler |
| pointer | puntatore (m) |
| port (a crossbind port) | Not used since ADR-0021 (8 Dec 2026): libreria (f), librerie; "librerie di crossbind" where it must be told from another's. The guide page "Prebuilt libraries" is "Librerie precompilate". |
| porting (a program to another platform) | porting (m), invariable: "fare il porting di un programma" |
| post-quantum | post-quantistico: crittografia post-quantistica |
| prebuilt | precompilato; a ready-made library: libreria pronta all’uso |
| predictor (compression) | predittore (m) |
| prerelease | pre-release (f), invariable |
| private key, public key | chiave privata (f), chiave pubblica (f) |
| product labels of third-party consoles (Play Console, App Store Connect, Partner Center, Google account, Xcode) | stay English in « », as fr, es and de keep them: «Test and release», «Settings» › «Accounts»; the operating system’s own names are Italian: menu Start, Impostazioni, Impostazioni di Sistema, «Disinstalla» |
| production | produzione (f): "in produzione", "una build di produzione" |
| progressive, baseline (JPEG) | progressivo, baseline |
| projection, projected CRS | proiezione (f), CRS proiettato (m) |
| promise | Promise (f), invariable: "una Promise" |
| prompt (the line a reader pastes into their agent) | prompt (m), invariable; the word itself: prompt (m), invariable |
| publish (to an app store) | pubblicare |
| public (a package's headers or API) | pubblico |
| publisher (a store's, an extension's) | modulo di pubblicazione (m) |
| pull request | pull request (f), invariable, as GitHub labels it |
| push (a push notification) | push (m), invariable: "un push silenzioso" |
| quick action (iOS) | azione rapida (f) |
| raw pointer | puntatore non elaborato (m), as Microsoft Learn's Italian names it |
| recipe | ricetta (f) |
| registry (npm, crates.io, container images) | registro (m): il registro npm, il registro delle immagini |
| release (a version) | release (f), invariable: "una release di GDAL", "la release upstream"; versione where a number is meant: "la versione 2.0.0" |
| release (putting one out), GitHub release | rilascio (m); release GitHub (f), invariable |
| release train | treno di rilascio (m) |
| relief, shaded relief | rilievo (m), rilievo ombreggiato |
| remote (Conan, git) | remote (m), invariable |
| repository | repository (m), invariable |
| reproject, reprojection | riproiettare, riproiezione (f) |
| Return, Escape (keys) | Invio, Esc |
| role (an extension's) | ruolo (m) |
| rollout, staged rollout | implementazione (f), implementazione graduale, as Google Play's Italian names them |
| round trip (to the worker) | andata e ritorno (m): "ogni chiamata fa andata e ritorno al worker" |
| route (an extension's URL) | route (f), invariable: "la route di un’estensione" |
| route (Next.js) | route (f), invariable: "su ogni route" |
| runner | runner (m), invariable |
| runtime (where code runs: a browser, Node.js) | ambiente di esecuzione (m): "in ogni ambiente di esecuzione" |
| runtime (the layer, run time) | runtime (m), invariable; run time: tempo di esecuzione |
| Runtime API (the page) | API runtime (f) |
| sample (the playground's) | esempio (m); the Samples menu reads Esempi |
| sandbox | sandbox (f), invariable, as Microsoft Terminology keeps it; App Sandbox as Apple names it |
| SBOM | SBOM (m): "un SBOM" |
| scaffolder (create-crossbind), scaffold | generatore di progetti (m); creare un progetto da zero |
| scope (OAuth, token) | ambito (m), as Microsoft Terminology names it |
| secret (CI) | secret (m), invariable, as GitHub names them |
| second (a run's time) | secondo (m); s after a number |
| self-signed | autofirmato |
| service account | account di servizio (m), as Google Cloud's Italian names it |
| share extension (Apple) | estensione di condivisione (f) |
| share sheet | foglio di condivisione (m) |
| sheet (macOS, iOS) | foglio (m): "come foglio della finestra" |
| ship | pubblicare: "Crea e pubblica app" |
| sign in, sign out | accedere, uscire; the buttons Accedi, Esci, as Microsoft Terminology names them |
| sign-in (a way to sign in: GitHub, Apple) | accesso (m): "l’accesso con GitHub" |
| Simulator (iOS) | Simulator (m), invariable: "nel Simulator di iOS" |
| skill | skill (f), invariable |
| slice (Rust) | slice (f), invariable |
| sliver (a thin gap or overlap) | sliver (m), invariable: poligoni sliver |
| slot (a pointer's, a module's) | slot (m), invariable |
| snapshot (a preview's web build) | snapshot (m), invariable, as Microsoft Terminology keeps it |
| spatial index, spatial filter | indice spaziale (m), filtro spaziale (m) |
| spec (a TypeScript or Nitro spec) | specifica (f): "una specifica TypeScript" |
| specifier (an import's) | specificatore (m): lo specificatore dell’import |
| stack (memory) | stack (m): lo stack |
| start at login | avvio all’accesso (m) |
| static export (Next.js) | esportazione statica (f) (static export) |
| store review | revisione dello store (f): "senza passare dalla revisione di uno store" |
| stream (data) | stream (m), invariable |
| streaming compile (wasm) | compilazione in streaming (f) |
| string | stringa (f) |
| struct (C, C++) | struct (f), invariable: "una struct" |
| sublicense | concedere in sublicenza; sublicenza (f) |
| submission (a store's) | invio (m), as Microsoft Terminology names a store submission |
| System Settings (macOS) | Impostazioni di Sistema |
| tag (Git) | tag (m), invariable |
| tarball | tarball (m), invariable |
| target | target (m), invariable |
| template (C++) | template (m), invariable |
| template (create-crossbind) | template (m), invariable |
| tenant (Microsoft Entra) | tenant (m), as Microsoft Learn’s Italian names it |
| tester | tester (m), invariable; neutral where it reads: chi testa l’app |
| third-party | di terze parti |
| thread, main thread | thread (m), invariable; thread principale |
| tiepoint (GeoTIFF) | tiepoint (m), invariable |
| tile (an image's, a map's) | tile (f), invariable: le tile della mappa |
| title bar | barra del titolo (f) |
| token | token (m), invariable |
| tool (a project's: Vite, Rsbuild, webpack…) | strumento (m) |
| toolchain | toolchain (f), invariable |
| tooltip | descrizione comando (f), as Microsoft Terminology names it |
| top frame | frame principale (m) |
| track (Google Play) | canale (m): canale di test interno, canale di produzione, as Google Play's Italian names them |
| track (GPS, GPX) | traccia (f) |
| transliterate | traslitterare |
| trash | cestino (m) |
| tray (menu bar, notification area, status tray) | area di notifica (f); a Linux desktop's status tray: area di stato |
| Try it (the tutorial's) | Prova |
| Tutorial | Tutorial (m) |
| UI thread (Android) | thread dell’interfaccia (m) |
| union (C) | union (f), invariable |
| upload key (Google Play) | chiave di caricamento (f); upload key reset: reimpostazione della chiave di caricamento |
| upload, upload key | caricare, caricamento (m); chiave di caricamento (f), as Google Play's Italian names it |
| updater | updater (m), invariable; the feature: aggiornamenti automatici |
| upstream | upstream: "il progetto upstream" |
| user activity (Apple) | attività utente (f) |
| variadic | variadico: "una funzione variadica" |
| variant (a library's) | variante (f) |
| viewshed | bacino visivo (m); (viewshed) on first use |
| vs (in a comparison's title) | as written: "crossbind vs {tool}" |
| warning; problem (what a check finds) | avviso (m); problema (m) (VS Code) |
| warranty | garanzia (f) |
| webview | webview (f), invariable: "la webview di sistema" |
| well-formed (XML) | ben formato |
| work directory, folder | cartella (f): cartella di lavoro |
| worker, worker mode | worker (m), invariable; modalità worker (f) |
| workflow, job (GitHub Actions) | workflow (m), job (m), invariable |
| workspace (npm, pnpm) | workspace (m), invariable |
| workspace root | radice del workspace (f) |
| world (WIT) | world (m), invariable: "il world `wasi:http/service`" |
| wrap, wrapper | incapsulare; wrapper (m), invariable |

## Release notes

| English | Italian |
|---|---|
| Highlights | In evidenza |
| Breaking changes | Modifiche incompatibili |
| Migration notes | Note di migrazione |
| Fixes | Correzioni |
| Known limitations | Limitazioni note |
| None. / None known. | Nessuna. / Nessuna nota. |
| What is in it, Upgrading (entries before the notes) | Novità, Aggiornamento |
