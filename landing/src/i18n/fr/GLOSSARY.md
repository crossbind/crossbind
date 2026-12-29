# French glossary

How the site speaks French. Every French string follows it, and a new term is added here before a page uses it.
MDN's French glossary (developer.mozilla.org/fr/docs/Glossary) is the reference for terms, and fr.react.dev's
glossary (its wiki's Glossaire page) where MDN has no entry; a coinage of FranceTerme (culture.fr/franceterme) is used
only where developers use it too (déboguer, jeton), and a term French developers keep in English stays English, with
its gender and plural. Typography is France's, the rules of the Imprimerie nationale's Lexique as Wikipédia's
« Espace insécable » page gives them.

## Voice

- France's French, which every French-speaking reader reads, with the locale `fr`, the language's own (the same output
  as `fr-FR` and `fr-BE`, Node 25.8, ICU 78.2): 1 234 and 12 345,6 with a narrow no-break space (U+202F) between
  thousands, 1,2 MB, 65 % with a no-break space (U+00A0), 30 novembre 2026. Never Canada's numbers (`fr-CA` groups
  thousands with U+00A0) nor Switzerland's percent (`fr-CH` writes 65%). Of the French-reading developers on GitHub
  in Europe and Canada, 75% are in France, 15% in Canada (most of them in Quebec), 5.5% in Belgium and 3.3% in
  Switzerland (GitHub Innovation Graph, 2026 Q2, the developers of Canada, Belgium and Switzerland counted at their
  French-speaking share: 20.2% of Canadians have French as their mother tongue, 40% of Belgians belong to the French
  Community, 22.8% of the Swiss speak French first, after Wikipedia's language pages of the three). The French-speaking
  countries of Africa add about 3.1 million, 2.1 million of them in Morocco, Algeria and Tunisia; `fr-DZ` and `fr-TN`
  write numbers as `fr` does, and CLDR gives `fr-MA` a point between thousands (1.234).
- The reader is vous, as fr.react.dev, fr.vuejs.org and MDN's French pages write (checked on 3 Dec 2026 on
  fr.react.dev's Démarrage rapide and Installation, fr.vuejs.org's Introduction and Démarrage rapide, MDN's Votre
  premier site web and the JavaScript guide's Introduction: vous throughout, tu never): "Ajoutez du C++ et du Rust
  quand vous en avez besoin." By the same rule the Spanish site took tú, the Brazilian Portuguese você and the
  German du, as each language's React docs address their reader.
- A button or a link label is the infinitive, as French interfaces write them, whether it acts in a tool (Exécuter,
  Copier, Fermer, Réinitialiser, Se connecter) or invites the reader (Commencer, Lire le guide, Essayer dans le
  Playground). Prose instructs in the imperative and names a control in guillemets, as it reads: "Cliquez à nouveau
  sur « Exécuter »." A demo's title is an infinitive too: "Lire les encodages que TextDecoder refuse".
- People are named without a gender wherever a natural wording exists: "les personnes qui testent l’app" (testers),
  "les personnes qui utilisent l’app" (its users), "les personnes qui contribuent à crossbind" (contributors),
  "vous-même" (yourself), "l’équipe". Where no wording reads naturally, the generic masculine, as fr.react.dev's
  translation guide recommends a masculine plural over middots: utilisateurs, développeurs. Never a point médian
  (utilisateur·rices), parentheses (utilisateur(rice)s), a slash (utilisateur/rice) or a doublet (les développeuses et
  les développeurs). A fixed technical compound keeps its form: "compte développeur", "nom d’utilisateur".
- Code is never translated, its comments and strings included. Commands, file names, package names, API names and
  config keys stay as they are, and so does the hero's terminal.
- An English term that stays takes the gender and the plural this glossary gives it: le binding (les bindings), le
  bundler (les bundlers), le build (les builds), le worker (les workers), le hook (les hooks), le framework (les
  frameworks), la crate (les crates), l’app (f, les apps: "une app de bureau"). A product or library name takes
  no article: "crossbind compile…", "avec SQLite", "dans Vite". A name in inline code follows the noun that says
  what it is: le fichier `crossbind.config.js`, la fonction `initNative`.
- A placeholder never takes an elided or agreeing word, since its value decides the form: word the sentence so the
  value stands alone, "la bibliothèque {name}", "le paquet {name}", never "de {name}", "d'{name}" or "l'{name}".
  A number may follow de ("plus de {count} fichiers"), as digits never elide.
- Xcode takes de and que, never d' and qu', decided once as most pages wrote it: "l’export signé de Xcode".
- A sentence with release data in it (a version, a count, the npm tag, a row only a published package brings) is a
  template in the page's source, `fill('…', values)`, and the catalog keys the template: translate the template, keep
  every placeholder, and translate the sentence a stable release shows as well as the beta one.
- Numbers and dates are written the `fr` way: a decimal comma (1,2 MB, 1,2 s), a narrow no-break space between
  thousands from four digits up (1 234, as `Intl.NumberFormat('fr')` writes it; a year, a port or an EPSG code is
  not grouped), a no-break space before the percent sign (65 %), "30 novembre 2026". A version keeps its points: WASI
  0.3, 2.0.0-beta.85. A coordinate pair is "{x} ; {y}", as each number takes a decimal comma. A size in pixels is
  not grouped either, as the demos print it: between spaces in prose (1024 × 1024, 1280 × 800), as the English writes
  it where it has none (4032×3024). A ratio is written with fois: "environ 10 fois plus long",
  "environ 34 fois plus lent". The demos write a size's unit as their code does, MB and KB (French would write Mo
  and Ko), so a sentence writes them the same way, a no-break space after the number: "19,6 KB en tout".
- Punctuation is spaced France's way, the Imprimerie nationale's rules as Wikipédia's « Espace insécable » page
  gives them: a no-break space (U+00A0) before a colon and inside guillemets, a narrow no-break space (U+202F) before a
  semicolon, a question mark and an exclamation mark: "Remarque : …", "« Exécuter »", "Et maintenant ?".
  `scripts/site/i18n.mjs write` shows both spaces as escapes in the catalogs. Quotation marks are « these », with
  “these” inside them (Wikipédia's Guillemet page notes that the Lexique repeats « » there instead). A dash is the
  en dash with a space on each side – as here; never the em dash.
- The apostrophe is the typographic one, ’, everywhere, as fr.react.dev's pages and Apple's French pages write it
  (98 and 125 on the pages checked, no straight one); MDN and fr.vuejs.org write the straight one: l’app, d’abord,
  aujourd’hui. The guide's search reads ' and ’ alike (src/guide/search.js), so a reader who types either finds the
  page.
- Where the code joins what it shows, French writes ", " between a list's items and a description's parts, " ; "
  with its narrow no-break space where English puts a semicolon, " : " with its no-break space between a label and
  its value (the GEOS demo's "méthode structure : …"; `SEPARATORS.fr` in src/i18n/index.js), ". " after a sentence
  and a space between words.
- A count's noun follows CLDR's French rule, which the site's `isSingular` keeps, as French grammar does: 0, 1 and 1,5
  are singular, 2 and more plural: "0 fichier", "1 fichier", "1,5 heure", "2 fichiers". A million is CLDR's "many",
  which takes the plural.
- A heading or a title capitalizes its first word and proper names alone, as French writes titles: "Démarrage
  rapide", "Threads et workers", "Pointeurs et mémoire".
- A comparison's title keeps "crossbind vs <tool>", as developers write and search it. A reason to pick a tool is a
  whole sentence in vous: "Vous voulez aussi la même app sur téléphone." After a tool's name it reads "convient si …".
- The headline reads "La chaîne d’outils\nmultiplateforme pour JavaScript".
- The three claims are "Gardez vos outils", "C++ et Rust sans code de liaison" and "Publication en boutique".
- Upper case goes through the page's language (`toLocaleUpperCase('fr')`), and French capitals keep their accents, as
  fr.react.dev's guide asks: ÉTAPE, À CÔTÉ, RÉSULTAT.
- A link to a guide page names the page as its French title does: "[Threads et workers](/guide/threads/)".
- Product UI labels stay as the product shows them in English, each in guillemets, a path's steps joined by ›:
  « Settings » › « Accounts » › « Manage Certificates », « Release apps to testing tracks ». So do the menus the
  app host makes itself, which it names in English: les menus « Edit », « View » et « Window ». A product's own
  French name is used where it has one: « Se connecter avec Apple », Trousseaux d’accès.
- The prompt a reader pastes into their agent is the reader's own words to it, in tu, as one writes to a tool and as
  the Turkish prompt is in sen: "Lis les instructions sur {url} et suis-les pour ajouter crossbind à ce projet."
  The page around it stays in vous.
- Privacy, Terms and License are translated for information: each says "Cette traduction est fournie à titre
  informatif ; seul le texte anglais fait foi." (DocumentPage, from the page's `bindingInEnglish`), and its dates and
  periods are translated as written. The MIT License has no official French translation; its copyright line keeps the
  notice and the names as written and says the rest as the footer does: Copyright (c) 2026 Buğra Sarı et les
  personnes qui contribuent à crossbind.

## Terms

On first use the English stays in parentheses when a reader may know only it: "fonction de rappel (callback)". The
parentheses go in the first body sentence of a page that uses the term, never in a heading, a table cell or the
page's description. A term French developers use in English stays English, with its gender and plural: le build, le
bundler, le binding, le framework, le hook, le thread, le worker. (m) is masculine, (f) feminine.

| English | French |
|---|---|
| ABI, CLI, OS, SBOM, vCPU | ABI (f), CLI (f), OS (m), SBOM (m), vCPU (m), each invariable: « l’ABI de Node-API est stable », « Installez la CLI », « 4 vCPU » |
| About panel (macOS) | fenêtre « À propos » |
| access key (a storage's) | clé d’accès (f) |
| action input (GitHub Actions) | paramètre d’entrée (m), as GitHub’s French docs write it: « le paramètre d’entrée `fork-user` de l’action » |
| action sheet (Apple) | feuille d’actions (f), feuilles d’actions |
| addon (Node-API) | addon (m), addons : addon Node-API |
| age rating | classification par âge (f), classifications par âge |
| agent (coding) | agent de codage (m), agents de codage ; agent |
| allowlist | liste d’autorisation (f) : « une liste d’autorisation d’URL » |
| amplification (XML entities) | amplification (f) : limite d’amplification |
| app | app (f), apps : « l’app », « une app de bureau », as Apple’s French pages write it (« vous connecter à des apps », on its page on Se connecter avec Apple); fr.react.dev writes appli, MDN, fr.vuejs.org and Google Play application |
| app record (App Store Connect) | enregistrement (m) : « l’enregistrement de l’app iOS », « le même enregistrement App Store Connect » |
| app store | store (m), stores : « publier sur les stores » ; a store by its name: l’App Store, Google Play, le Microsoft Store |
| App Review, Data safety, required reason API (the stores' own names) | as written: « la section Data safety » |
| Apple ID, Apple Account | identifiant Apple (m) ; compte Apple (m), as Apple’s French pages name the newer one |
| area of use (a CRS's) | zone d’utilisation (f) |
| array | tableau (m), as MDN writes it: un tableau JavaScript |
| artifact (a build's output) | artefact (m), artefacts |
| as is (a license's) | « TEL QUEL » : « LE LOGICIEL EST FOURNI “TEL QUEL” » |
| attack names (billion laughs, quadratic blowup) | as written: « l’attaque billion laughs » |
| attribute (Rust; a GIS feature's; XML) | attribut (m) ; (attribute) on first use for Rust |
| autolinking (React Native) | autolinking (m) |
| Back (Android's) | bouton Retour : « le bouton Retour d’Android » ; a page takes it: prendre en charge |
| backslash | antislash (m) |
| band (a raster's) | bande (f) |
| beta (a prerelease) | bêta (f), bêtas : « la bêta 55 », « une version bêta » |
| bind, bound (a C++ or Rust name) | exposer à JavaScript : « Les membres publics sont exposés à JavaScript » |
| binding | binding (m), bindings : « les bindings générés » ; MDN’s liaison names a name’s binding to a value, another sense |
| BIO (OpenSSL) | BIO (m), invariable, the type OpenSSL names: « un BIO mémoire » |
| blob | blob (m), blobs |
| Boolean, Number, BigInt (JavaScript's types) | as written in code; in prose booléen (m) and Number (m) : « un Number de 64 bits » |
| border (a window's) | bordure (f) : « le titre et la bordure de la fenêtre » |
| bounding box | rectangle englobant (m) |
| bridge (generated) | bridge (m), bridges |
| browser engine, web engine | moteur de navigateur (m), moteur web (m) |
| bucket (R2's) | bucket (m), buckets |
| budget (an error budget) | marge (f) : marge d’erreur |
| buffer (memory) | tampon (m), as MDN writes it; in a title, mémoire : « Pointeurs et mémoire » |
| bug, debug | bug (m), bugs ; déboguer, débogage (m), as fr.react.dev and FranceTerme write them; never bogue |
| build (verb) | compiler for code and for running an app’s build: « crossbind compile le C++ pour chaque cible », « `crossbind app build` compile l’app » ; créer for making an app: « Créez et publiez des apps » |
| build (noun) | build (m), builds : « le premier build » |
| bundle (a bundler's output), bundle id (Apple) | bundle (m), bundles ; identifiant de bundle (m) : « l’étape de bundle » |
| bundler | bundler (m), bundlers |
| C or C++ runtime library (libc++, mingw-w64, musl) | bibliothèque d’exécution (f) : « la bibliothèque d’exécution C++ de LLVM » |
| CA bundle | bundle d’autorités de certification (m) |
| CA certificate | certificat d’autorité de certification (m) |
| cache | cache (m), caches, as FranceTerme lists it |
| callback | fonction de rappel (f), as MDN and fr.react.dev write it; (callback) on first use |
| canvas (HTML) | canvas (m), invariable: « un canvas ne peut l’encoder qu’à une qualité » |
| caret range (^) | plage caret (f) : « demande des plages caret (^) » |
| cast (C, TypeScript) | transtypage (m), transtyper ; (cast) on first use |
| Changelog | notes de version (f), the page, the navbar’s item and the links to it: « les notes de version couvrent les deux séries de versions », as the Turkish and the Brazilian Portuguese pages name it; a version’s section is what package pages link to as « Notes de version ». By measurement: the version menu gives an item 146 px at 1366 px, where Journal des modifications needs 158 px and wraps, alone among the languages, and Notes de version needs 103 px |
| certificate, certificate signing request (CSR) | certificat (m), demande de signature de certificat (CSR) |
| channel (an extension's: `app:part`, opened by the app) | canal (m) : « le canal `app:part` » ; a Google Play track is a canal too, on its own pages |
| check (a run that checks) | vérification (f) : « une seule vérification ou installation à la fois » |
| check (one `crossbind doctor` runs); it passes | vérification (f) ; réussir : « quand elle réussit » (VS Code, GitHub Docs) |
| checksum | somme de contrôle (f) |
| chroma subsampling | sous-échantillonnage de la chrominance (m) ; (chroma subsampling) on first use |
| chunk (PNG) | chunk (m), chunks |
| city names (sample data) | the French name where French has one (Pékin, Moscou, Singapour, Londres, Le Caire); every other as written (Mumbai, Sydney, Tokyo) |
| clean build | build complet (m): « temps de build complet » |
| client component (React) | composant client (m) (Client Component) |
| climb, descent (a track's) | dénivelé positif, dénivelé négatif |
| clipboard | presse-papiers (m), invariable |
| code editor | éditeur de code (m) ; a publisher is an éditeur too, so an editor always says de code |
| codec, encoder, decoder | codec (m), encodeur (m), décodeur (m) |
| collection | collection (f) : « Collections et octets » |
| colour scheme (light, dark) | thème (m) : clair, sombre |
| command-line tool | outil en ligne de commande (m) |
| commit (a file to the repository) | commiter : « commitez-les dans le dépôt » ; a commit: commit (m) |
| compile (noun), compiler | compilation (f), compilateur (m) |
| Conan home | Conan home (m), as Conan names it: « son propre Conan home » |
| config (a tool's) | configuration (f) : « la configuration de l’outil » |
| config plugin (Expo) | config plugin (m), config plugins |
| conformal, equal-area (projections) | conforme, équivalente |
| connects to port (the URL lab's row) | port cible (m) |
| console | console (f) |
| constructor | constructeur (m) |
| consumer (a project that uses a library) | projet qui l’utilise : « un projet qui utilise la bibliothèque » |
| container | conteneur (m) |
| Content Security Policy (CSP) | Content Security Policy (f), CSP (f) : « une Content Security Policy stricte », « les pages à CSP stricte » |
| context menu | menu contextuel (m), menus contextuels |
| contour lines | courbes de niveau (f) |
| contract (an extension's) | contrat (m) : « le contrat de l’extension » |
| contribution (to a channel) | contribution (f) |
| contributors | les personnes qui contribuent à crossbind |
| coordinate pair | {x} ; {y} : a semicolon after a narrow no-break space, as each number takes a decimal comma |
| copyright notice, permission notice | mention de copyright (f), mention d’autorisation (f) |
| coverage (GEOS, polygons that share borders) | couverture (f) ; (coverage) on first use |
| crate | crate (f), crates, as the French translation of the Rust book has it (une crate) |
| cross-origin isolation | isolation cross-origin (f) |
| data files (assets) | fichiers de données (m) |
| dataset (GDAL) | jeu de données (m) |
| datum (geodesy) | datum (m), datums : « l’ancien datum nord-américain » |
| debug build, release build, dev build | build de débogage, build de production, build de développement (m) ; a build for its users is a build de production |
| decompress | décompresser |
| deploy, deployment, deploy key | déployer, déploiement (m), clé de déploiement (f) : « un dossier à déployer » ; a product’s name stays: Deno Deploy |
| designated requirement (code signing) | designated requirement, as Apple names it |
| destructor | destructeur (m) |
| dev server | serveur de développement (m) |
| Developer Mode (iOS) | mode développeur (m) |
| device | appareil (m) ; a camera or a microphone: périphérique (m), as MDN’s French MediaDevices page names them (« périphériques média d’entrée tels que les caméras, micros ») |
| device flow (OAuth) | flux d’autorisation d’appareil (m) ; (device flow) on first use |
| device page (crossbind cloud's) | page de l’appareil (f) |
| DevTools panels (Performance, Memory, Network, Sources) | their English names, in guillemets, as every product label and as the Spanish, German and Japanese pages keep them: l’onglet « Network » |
| dialog (the system's) | boîte de dialogue (f), boîtes de dialogue |
| digest (a container image's) | digest (m) : « épinglée par son digest » |
| digest (a hash function's output) | empreinte (f) ; the function by its name: algorithme de hachage |
| dictionary (compression) | dictionnaire (m) |
| direct mode | mode direct (m), beside the mode worker |
| disk image (macOS) | image disque (f), images disque |
| dismiss (a notification) | fermer : « une notification fermée » ; the action: action de fermeture (f) |
| dist-tag (npm) | dist-tag (m), dist-tags : « le dist-tag `latest` de npm » |
| Docs | Documentation (f) |
| document picker, storage picker, export sheet (the system's) | sélecteur de documents, sélecteur d’emplacement, feuille d’exportation |
| Downloads (the folder) | Téléchargements, as macOS, Windows and Android name it in French |
| driver (GDAL) | pilote (m) |
| drop (files dropped on a page) | dépôt (m) : « Dépôts », « les fichiers qu’elle dépose » |
| edge runtime | environnement edge (m), environnements edge : « les environnements edge » |
| effect (React) | effet (m) |
| element (XML) | élément (m) |
| e-mail | e-mail (m), as fr.react.dev’s glossary writes it: « adresse e-mail » |
| encode, decode (an image, a codec) | encoder, décoder ; encodage (m), décodage (m) : « l’encodage et le décodage JPEG » |
| encoding (text), code page | encodage (m), encodages ; page de code (f) |
| endpoint | point de terminaison (m), points de terminaison |
| entitlement (Apple's) | entitlement (m), entitlements, as the `.entitlements` file names them |
| entity (XML) | entité (f) : entité externe, entité paramètre |
| entry (an extension's) | point d’entrée (m) |
| enum | enum (f), enums, as énumération: « l’enum `GEOSBufCapStyles` » |
| enum value | valeur d’enum (f) |
| environment variable | variable d’environnement (f) |
| escape hatch | échappatoire (f), as fr.react.dev writes it |
| event | événement (m), with two acute accents as fr.react.dev writes it (MDN writes évènement); an API’s event name stays as written |
| event handler | gestionnaire d’événement (m), as fr.react.dev writes it |
| exception | exception (f) |
| executable | exécutable (m) |
| execution alias (a Windows app's) | alias d’exécution (m) |
| exit code, exit status | code de sortie (m) (VS Code) |
| Export (one English string: iconv's button and the configuration guide's heading) | Exporter, as a label is an infinitive |
| export compliance (App Store Connect) | conformité à l’exportation (f) |
| extension | extension (f) |
| fail closed | refuser en cas de doute : « refuse en cas de doute » |
| feature (a GIS vector record) | entité (f), the GIS word: « les entités de la couche » |
| feature (Cargo) | feature (f), features : les features Cargo |
| feature (a product's) | fonctionnalité (f) |
| file ending (a file type's) | extension de fichier (f) |
| flag (compiler, bit flags) | flag (m), flags : les flags du compilateur ; a command-line switch is an option (f) : « la seconde option --dir » |
| float, floating-point | flottant (m), flottants ; à virgule flottante : « un raster de flottants » |
| flow (Maestro) | flow (m), flows : « Le flow Maestro du modèle Expo » |
| fluent (a method that returns `*this`) | chaînable : des méthodes chaînables |
| footprint (a raster's) | emprise (f) |
| fork (Git) | fork (m), forks ; créer un fork : « Créez un fork de `microsoft/winget-pkgs` » |
| frame (HTML, a page's) | cadre (m) : le cadre principal de la page |
| frame (zstd) | trame (f) |
| framework | framework (m), frameworks, as fr.react.dev keeps it |
| free (a license's: "free under the MIT license") | gratuit et libre, both, as the MIT license grants both: « utilisable gratuitement et librement sous la licence MIT » ; beside open source, gratuit alone: « gratuit et open source » |
| free (a price: a Free plan, a free Personal Team) | gratuit |
| free (memory) | libérer |
| full trust (a Windows app's) | confiance totale (f) : « une app en confiance totale » |
| garbage collector | ramasse-miettes (m) |
| garbled text | texte illisible (m) |
| geodesic, rhumb line | géodésique (f), loxodromie (f) |
| GeoTIFF | GeoTIFF (m), invariable: les GeoTIFF |
| geotransform (GDAL) | géotransformation (f) |
| global shortcut | raccourci clavier global (m), raccourcis clavier globaux |
| glue code | code de liaison (m) |
| Google sign-in | connexion Google (f) |
| graticule | canevas (m) |
| grid file (PROJ) | fichier de grille (m) |
| Guide | Guide (m) |
| handle (a native object's) | handle (m), handles |
| handler (a parser's callback) | gestionnaire (m) : gestionnaire de début |
| handshake (TLS) | négociation TLS (f) ; (handshake) on first use |
| Hardened Runtime (Apple) | Hardened Runtime (m), as Xcode names the capability |
| hash | hachage (m), as FranceTerme and MDN write it: « fonction de hachage » ; a hash value is an empreinte |
| header (a file format's: JPEG, gzip, a blob's) | en-tête (m) : « l’en-tête JPEG » |
| header (C, C++) | fichier d’en-tête (m), always with fichier |
| header (HTTP) | en-tête HTTP (m), as MDN writes it; named ones: les en-têtes COOP/COEP |
| heading (a direction) | cap (m) |
| headless (a browser) | en mode headless : « dans Chromium en mode headless » |
| heap (memory) | tas (m) ; the stack is pile (f) |
| held event | événement retenu (m) ; hold an event: retenir |
| hillshade | ombrage (m) |
| hillshade, slope, aspect, roughness, colour relief (gdaldem) | ombrage, pente, exposition, rugosité, relief coloré |
| holder, issuer (a certificate's, a key's) | titulaire (m), émetteur (m) : « l’ID de l’émetteur (Issuer ID) » |
| hook | hook (m), hooks, as fr.react.dev keeps it |
| host (the machine a build runs on) | machine (f) : « un build sur votre machine » |
| host (the app's native side) | hôte (m) |
| host (a server that serves the site) | serveur (m) |
| host (a URL's part) | hôte (m) |
| hosting provider | hébergeur (m) |
| hostname | nom d’hôte (m) |
| hot reload | rechargement à chaud (m) ; (hot reload) on first use |
| hull (GEOS: convex, concave) | enveloppe (f) : « Enveloppe convexe », « Enveloppe concave » |
| idempotent | idempotent |
| identity (a package's, a signer's) | identité (f) |
| image (a container's) | image (f) : image d’outils |
| import (noun) | import (m), imports : « les imports `conan:` » |
| import (verb) | importer |
| include path | chemin d’inclusion (m) : « dans le chemin d’inclusion de votre code natif » |
| insets (the system bars') | encarts (m) |
| installer | installateur (m) ; setup program: programme d’installation |
| integration extension | extension d’intégration (f) |
| isolate (V8) | isolate (m), isolates, as Cloudflare’s French blog keeps it (« un Isolate », in « Le Cloud Computing sans conteneurs »): « des isolates V8 », « une fois par isolate » |
| issue (GitHub) | issue (f), issues : « ouvrez une issue » |
| JavaScript-only (a demo's) | JavaScript uniquement |
| key store (jsign), certificate store (Windows) | magasin de clés (m), magasin de certificats (m) |
| keychain | trousseau (m), as Apple’s French names its app, Trousseaux d’accès |
| keystore (Android) | keystore (m), keystores |
| launcher (a program that starts another) | lanceur (m) |
| layer (GIS) | couche (f) |
| legacy provider (OpenSSL), legacy | legacy provider (m), as OpenSSL names it; what needs it is legacy: « un .p12 legacy », « Essayer un exemple legacy » |
| lesson, step (the tutorial's) | leçon (f), étape (f) |
| liability, liable | responsabilité (f), être responsable |
| library | bibliothèque (f), never librairie, as fr.react.dev’s glossary insists |
| link (native code), linker | lier : « le code est lié » ; the step: édition de liens (f), « avant l’édition de liens finale » ; éditeur de liens (m) ; (linker) on first use |
| listing (a store's) | fiche (f) : « la fiche du store », as Google Play’s French says fiche Play Store |
| loader (JavaScript) | loader (m), loaders : loader JavaScript |
| locale (a store listing's) | langue (f) : « un dossier par langue » |
| location (a device's position) | localisation (f) : « la caméra, le micro et la localisation » |
| lockfile | fichier de verrouillage (m) ; (lockfile) on first use |
| log (what a program writes) | journal (m), journaux ; a log callback: fonction de rappel de journalisation |
| Mac | Mac (m) : sur un Mac |
| machine (a computer), VM | machine (f) : « cette machine » ; machine virtuelle |
| Machine settings (~/.crossbind/config.json) | paramètres locaux (m) |
| macro | macro (f), macros |
| main export (a package's) | export principal (m) |
| main process (a desktop app's) | processus principal (m) |
| map (a C++ container), map (geography) | map (f), maps : « Vecteurs, maps et enums » ; a geographic map is a carte (f) |
| measured | tried for real: testé, « la signature Windows a été testée avec une clé jetable » ; a time, a size or a distance: mesuré, « Mesures effectuées dans Node.js » |
| member (a class's) | membre (m) : les membres publics |
| metadata | métadonnées (f) |
| microVM | microVM (f), invariable |
| middlebox | middlebox (m), middleboxes |
| middleware | middleware (m) |
| monorepo | monorepo (m), monorepos |
| mount | monter : « monter le dossier dans le conteneur » |
| multithreaded, single-threaded | multithread, monothread : un build multithread |
| mutex | mutex (m) |
| namespace (XML) | espace de noms (m) |
| native | natif |
| native view | vue native (f), vues natives |
| NDK (Android's) | NDK (m) : le NDK |
| NoData value | valeur NoData (f) |
| none (a value) | aucun, aucune ; néant where one value fills slots of both genders (curl’s none, in nine apps) |
| northing | ordonnée (f) |
| notarize (Apple) | notariser, notarisation (f) ; Apple’s French writes certification (« Certification du logiciel macOS avant sa distribution », its notarization page’s title), which the signing pages would mix up with certificat |
| notices (the license texts an app carries) | mentions de licence (f) |
| on the desktop, a desktop app | sur les plateformes de bureau ; une app de bureau. Sur le bureau would read as the screen |
| on the wire | sur le réseau : « lisible sur le réseau » |
| optional (`std::optional`) | valeur optionnelle (f) ; in a sample’s title, optional : « Erreurs et optional » |
| optional peer (dependency) | dépendance peer optionnelle (f) |
| or newer, or later (a version) | ou version ultérieure : « Node.js 24.20 ou version ultérieure » ; after the word version: « version 34 ou ultérieure » |
| origin (a page's) | origine (f), as MDN writes it: « les fichiers qu’une origine a écrits » |
| origin private file system (OPFS) | système de fichiers d’origine privé (m) (OPFS), then OPFS alone: « monte le système de fichiers d’origine privé (OPFS) sur `/opfs` » |
| out-parameter | paramètre de sortie (m) |
| output (a run's) | sortie (f) |
| overlay (GEOS: intersection, union, difference) | superposition (f) ; (overlay) on first use |
| overload | surcharge (f) |
| override (a package manager's field) | override (m), overrides, as written: « ni overrides npm » ; crossbind’s own are remplacements |
| overrides (crossbind.overrides.js) | remplacements (m) |
| overview (a raster's) | aperçu (m) ; (overview) on first use |
| Owner, Lens (EXIF) | Propriétaire, Objectif |
| package | paquet (m), as MDN writes it: un paquet npm |
| package source (an extension's role) | source de paquets (f) |
| packager (an extension's: it makes a form, as a `.dmg` or an MSIX package, from an output) | empaqueteur (m), empaqueteurs |
| page thread, the page's thread | thread de la page (m) : « gardez le module sur le thread de la page » |
| page update, update of the page | mise à jour de la page (f) |
| panic (Rust) | panique (f) : « Une panique arrive en JavaScript sous forme d’objet `Error` » |
| parse, parser | analyser, analyseur (m), as MDN writes them; (parser) on first use |
| part (an app's, `app:part`) | partie (f) : « une partie native de l’app » |
| Partner Center (Microsoft) | Espace partenaires (m), as Microsoft’s French docs name it (learn.microsoft.com/fr-fr/partner-center/): « dans l’Espace partenaires » ; (Partner Center) on first use |
| Personal Team (Apple) | Personal Team, as Apple names it |
| pipeline | pipeline (m), pipelines |
| pitfalls, Limits, Where to next (sections) | Pièges, Limites, Et maintenant ? (as fr.react.dev ends a page) |
| pixel size | taille de pixel (f) |
| plain Rust | Rust pur |
| Play Console | Play Console (f) : « dans la Play Console » |
| playground | Playground (m), as MDN’s French pages name it (developer.mozilla.org/fr/play): the page’s name and the navbar’s label; le Playground in a sentence; its address stays /fr/playground/. fr.react.dev’s bac à sable is the sandbox here |
| playbook (docs/playbooks) | playbook (m), playbooks |
| plugin | plugin (m), plugins : plugin de bundler |
| pod (CocoaPods) | pod (m), pods |
| pointer | pointeur (m) ; a Git LFS pointer file: fichier pointeur Git LFS |
| policy (the Microsoft Store's) | stratégie (f), as Microsoft’s French docs write it (« Stratégies de produit »): « la stratégie 10.2.9 du Store » |
| pool (of threads) | pool (m), pools : « le pool de threads » |
| port (a crossbind port) | Not used since ADR-0021 (8 Dec 2026): bibliothèque (f), bibliothèques ; « bibliothèques de crossbind » where it must be told from another's. The guide page "Prebuilt libraries" is « Bibliothèques précompilées ». |
| port (a library rewritten in another language) | portage (m) : « proj4js, le portage JavaScript » |
| post-quantum | post-quantique : cryptographie post-quantique |
| prebuild (Expo) | prebuild (m) : « avant le prebuild » ; the command as written: `expo prebuild` |
| prebuilt | précompilé ; a ready-made library: bibliothèque prête à l’emploi. The platform map’s note says « 16 bibliothèques compilées », by measurement: its box is 165 px wide at 1280 px, where précompilées runs 7 px past it and compilées leaves 11 px |
| predictor (compression) | prédicteur (m) |
| prerelease | préversion (f) (prerelease) |
| preset | preset (m), presets |
| preview (a project's, in the crossbind app) | aperçu (m) |
| privacy manifest (Apple's) | manifeste de confidentialité (m) |
| private key, public key | clé privée (f), clé publique (f) |
| production | production (f) : « en production » |
| progressive, baseline (JPEG) | progressif, séquentiel (baseline) |
| projection, projected CRS | projection (f), CRS projeté (m) |
| promise | promesse (f), as MDN writes it |
| prompt (the line a reader pastes into their agent) | prompt (m), as developers say it (FranceTerme’s instruction générative is not); the reader’s own words to the agent, in tu: « Lis les instructions sur {url} et suis-les pour ajouter crossbind à ce projet. »; the word itself: prompts (m), Prompts as a label |
| provenance (npm) | provenance (f) : attestation de provenance |
| proxy | proxy (m), proxys : « les handles sont des proxys » |
| publish (to an app store) | publier : « Publier sur les stores » ; envoyer right after a publier, as on the hero |
| public (a package's headers or API) | public ; public and private stay as C++ keywords for members |
| publisher (a store's extension) | éditeur (m) |
| pull request | pull request (f), pull requests |
| purl (package URL) | purl (m), purls : « les purls correspondants, comme `pkg:generic/zlib@1.4` » |
| push (a push notification) | push (m), invariable : « les push » |
| quick action (iOS) | action rapide (f) |
| raster | raster (m), rasters |
| raw results (a benchmark's) | résultats bruts (m) |
| reader, writer (a library's) | reader (m), writer (m), as written |
| README | README (m) : « le README du plugin » |
| recipe | recette (f) |
| redirect | redirection (f) |
| registry (npm, crates.io, container images) | registre (m) : le registre npm |
| release (a version) | version (f) |
| release notes | notes de version (f) |
| release (putting one out), GitHub release | publication (f) ; release GitHub (f) |
| release (to a store: `crossbind app release`) | publier, publication (f) : « publier pour tout le monde » |
| release build | build de production (m) |
| release train | train de versions (m) |
| relief, shaded relief | relief (m), relief ombré |
| remote (Conan) | remote (m), remotes : « les plugins, hooks, remotes ou paramètres » |
| remote build, remote runner | build distant (m), runner distant (m) : « Builds distants » |
| renderer process (a webview's) | processus de rendu (m) |
| repository | dépôt (m), as MDN and fr.react.dev write it |
| reproject, reprojection | reprojeter, reprojection (f) |
| requirement (what a tool needs) | prérequis (m), invariable : the heading « Prérequis » |
| reserve (memory) | réserver : « JavaScript réserve la mémoire » |
| roaming folder (Windows) | dossier itinérant (m) |
| role (an extension's), replacement | rôle (m) ; remplaçant (m) : « un remplaçant prend le rôle `back` » |
| rollout, staged rollout | déploiement (m), déploiement progressif |
| round trip (to the worker) | aller-retour (m) |
| runner | runner (m), runners |
| runtime (the `runtime` option: st, mt) | runtime (m) : « la plateforme, l’architecture, le runtime, le type de build » |
| runtime (where code runs: a browser, Node.js) | environnement d’exécution (m), as fr.react.dev’s guide writes it; environnement where room is short |
| runtime (the layer, run time) | exécution (f) : « à l’exécution » |
| Runtime API (the page) | API d’exécution (f) |
| sample (the playground's) | exemple (m) ; the Samples menu reads Exemples |
| sandbox | bac à sable (m), as fr.react.dev writes it; App Sandbox as Apple names it. The Playground’s note says « le compile en bac à sable sans accès au réseau » and « davantage après connexion », by measurement: in its 13 px Geist Mono a line holds 157 characters at 1280 px, and so worded the note takes two lines there and at 1366 px, as the English does, with 7 characters to spare; « compile le projet dans un bac à sable » and « si vous vous connectez » made it three, and the output panel then hid its links by 19 px |
| save panel, save picker (the system's) | panneau d’enregistrement (m), sélecteur d’enregistrement (m) |
| SBOM | SBOM (m) : « un SBOM » |
| scaffold, scaffolder | générer, générateur de projet (m) |
| scope (OAuth) | as each product’s French docs write it: Google’s champ d’application (m) (« Champs d’application OAuth 2.0 »), GitHub’s étendue (f) (« Étendues des applications OAuth ») |
| screenshot | capture d’écran (f), captures d’écran |
| secret (CI) | secret (m) |
| second (a run's time) | s, the SI symbol: Durée 1,2 s |
| self-signed | autosigné |
| service account | compte de service (m), as the Google Play Developer API’s French docs write it |
| setter | setter (m), setters |
| share of users (a rollout's) | part des personnes qui utilisent l’app (f) |
| shell (a desktop's: open, reveal, trash) | shell (m) : les fonctions du shell |
| shell (a polygon's outer ring) | anneau extérieur (m) |
| ship | publier ; fournir for files a package carries |
| sign in, sign out | se connecter, se déconnecter |
| Sign in with Apple | « Se connecter avec Apple », as Apple’s French names it |
| sign-in (a way to sign in: GitHub, Apple) | méthode de connexion (f) |
| simulator (any, lower case) | simulateur (m) ; Apple's app keeps its name, Simulator |
| Simulator (Apple's) | Simulator (m), as Apple names it: « un Simulator iOS » |
| skill | skill (f), skills : « la skill crossbind » |
| slice (Rust, an iOS architecture's) | slice (f), slices, as the French Rust book keeps it |
| sliver (a thin gap or overlap) | polygone résiduel (m) |
| slot (a pointer's, a module's) | emplacement (m) : emplacement du pointeur |
| snapshot (a preview's web build) | instantané (m) |
| socket | socket (m), sockets |
| spatial index, spatial filter | index spatial (m), filtre spatial (m) |
| spec (a Nitro Module's) | spec (f), specs: « une spec TypeScript » |
| specifier (an import's) | spécificateur de module (m) |
| stack (memory) | pile (f) |
| stack frame | cadre de pile (m) |
| staging folder | dossier de préparation (m) |
| staple (Apple's notarization ticket) | agrafer le ticket |
| start at login | lancement à l’ouverture de session (m) |
| static export (Next.js) | export statique (m) |
| static library (a .a archive) | bibliothèque statique (f) |
| status code (a C function's) | code d’état (m) : « un code d’état devient une exception » |
| sticker | sticker (m), stickers |
| store review | validation par un store (f): « sans validation par un store » |
| stream (data) | flux (m) : « en flux » |
| streaming compile (wasm) | compilation en streaming (f) (streaming compile) |
| string | chaîne (f), chaîne de caractères, as MDN writes it |
| strip (a binary's symbols) | retirer les symboles |
| struct (C, C++) | structure (f) : une structure C ; a class is classe |
| stub | stub (m), stubs : an installer’s; a function stubbed out is a fonction factice (f) (stub) |
| sublicense | concéder des sous-licences |
| submission (a store's) | soumission (f) |
| sysroot | sysroot (m), sysroots |
| tag (TIFF, git, npm, AES-GCM) | tag (m), tags : « deux tags TIFF », « avec le tag formé de `v` et de la version », « lit le tag de 16 octets » |
| tarball | archive tar (f) |
| target | cible (f) : cible de build |
| team (Apple) | équipe (f) |
| template (C++) | template (m), templates |
| template (create-crossbind) | modèle (m) : « Commencer avec un modèle » |
| tenant | locataire (m) |
| test card (an image) | mire (f) |
| tester | les personnes qui testent l’app ; as a group, le groupe de test |
| test track, internal, closed and open testing (Google Play) | canal de test (m), canaux ; test interne, test fermé, test ouvert, as Google Play’s French writes them |
| third-party | tiers : « des outils tiers » |
| thread, main thread | thread (m), threads ; thread principal, as MDN’s web workers guide writes them (its glossary’s fil d’exécution is not used here) |
| tiepoint (GeoTIFF) | point de calage (m) |
| tile (an image's, a map's) | tuile (f) |
| timestamp (signing) | horodatage (m) : serveur d’horodatage |
| token | jeton (m), as FranceTerme lists it and developers use it: jeton d’accès |
| tool (a project's: Vite, Rsbuild, webpack…) | outil (m) : « l’outil du projet » |
| tool image (Rust's) | image d’outils (f) |
| toolchain | toolchain (f), toolchains |
| track (Google Play) | canal (m), canaux, as Google Play’s French names it: canal de test, canal de production |
| track (GPS, GPX) | trace (f) ; a route is itinéraire (m), a waypoint point de passage (m) |
| transliterate | translittérer |
| trap (WebAssembly) | trap (m), traps |
| tray (a desktop's) | zone de notification (f) ; a Linux desktop's status tray: zone d’état (f) |
| tray icon | icône de la zone de notification (f) |
| Try (the hero window's short link to the playground) | Essayer |
| Try it (the tutorial's) | Essayer |
| Tutorial | Tutoriel (m), as fr.react.dev writes it |
| typedef | typedef (m), typedefs |
| UI thread | thread UI (m) ; the main thread is the thread principal |
| umbrella package | méta-paquet (m) |
| union (C) | union (f) : « l’union `PJ_COORD` » |
| Universal C Runtime (Windows) | Universal C Runtime (m), as written: « via l’Universal C Runtime » |
| upload, upload key | envoyer, envoi (m) ; clé d’importation (f), as Google Play’s French writes it |
| updater | updater (m), updaters |
| upsert | upsert (m) |
| upstream | amont : le projet amont, en amont |
| user activity (Apple's) | activité utilisateur (f), activités utilisateur |
| variadic | variadique : une fonction variadique |
| variant (a library's) | variante (f) |
| vendored copy (a library's) | copie embarquée (f) |
| vertex | sommet (m) : diagramme de Voronoï des sommets |
| viewer | visionneuse (f) |
| viewport | viewport (m), viewports |
| viewshed | bassin de visibilité (m) |
| warning; problem (what a check finds) | avertissement (m) ; problème (m) (VS Code) |
| warranty | garantie (f) |
| wasm file | fichier wasm (m) |
| watch (files, a dev server's) | surveiller |
| watch mode | mode watch (m) |
| Web Worker | Web Worker (m), Web Workers |
| webview | webview (f), webviews |
| well-formed (XML) | bien formé |
| worker, worker mode | worker (m), workers, as MDN’s web workers guide writes it; mode worker |
| workflow, job (GitHub Actions) | workflow (m), job (m) |
| Workload Identity Federation (Google Cloud) | fédération d’identité de charge de travail (f), as Google Cloud’s French docs name it; (Workload Identity Federation) on first use |
| workspace (npm, pnpm) | espace de travail (m), as the French Rust book writes it; (workspace) on first use |
| workspace root | racine de l’espace de travail (f) |
| world (WIT) | world (m), worlds : le world `wasi:http/service` |
| wrapper, wrap | surcouche (f) : « une petite surcouche » ; to wrap: envelopper, « enveloppez l’API dans une surcouche » |

## Release notes

A translated note, releases/crossbind/fr/<version>.md, keeps its English block for block: the same headings,
paragraphs, list items and code blocks, and each inline code span and link target as written (test/changelog.test.mjs
checks). A bold lead-in is translated with its sentence. The changelog is one page, newest note first, so the English
in parentheses that marks a term's first use goes only in the newest note that uses the term: "fonction de rappel
(callback)" in beta.75, none in beta.64 or beta.63. A passage several notes repeat reads the same in each. The
headings read:

| English | French |
|---|---|
| Highlights | Points forts |
| Breaking changes | Changements incompatibles |
| Migration notes | Notes de migration |
| Fixes | Corrections |
| Known limitations | Limitations connues |
| None. / None known. | Aucun., Aucune. by the heading’s noun / Aucune connue. |
| What is in it, Upgrading (entries before the notes) | Contenu, Mise à jour |
| Patch changes, Note on versions | Changements de correctif, Remarque sur les versions |
| Reference: (a note's closing line) | Référence : |
| For extension authors | Pour le développement d’extensions |

A section of the English docs that a note names keeps its English name, in guillemets: « Publishing » in
`docs/api/app.md`. Code blocks, their comments included, are copied as they are.
