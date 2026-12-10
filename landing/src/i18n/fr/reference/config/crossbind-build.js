// The reference's "crossbind.build.js" page (src/reference/pages/config/crossbind-build.js) in French, keyed by its English.
export default {
    'crossbind.build.js': 'crossbind.build.js',
    "Every export of a package's build hooks file, and when the CLI calls each.":
        'Chaque export du fichier de hooks de build d’un paquet, et quand la CLI appelle chacun.',
    "A package author's file: how to fetch and build the upstream library a package wraps. Apps never write it. The build merges its exports into `config.build` of the `crossbind.config.js` beside it.":
        'Le fichier de l’auteur d’un paquet\u00a0: comment récupérer et compiler la bibliothèque amont qu’enveloppe un paquet. Les apps ne l’écrivent jamais. Le build fusionne ses exports dans le `config.build` du `crossbind.config.js` situé à côté.',
    Shape: 'Forme',
    Source: 'Code source',
    'The URL of the upstream tarball, which the CLI downloads and extracts into `state.config.paths.build`. `version` is the `nativeVersion` field of `package.json`.':
        'L’URL de l’archive tar amont, que la CLI télécharge et extrait dans `state.config.paths.build`. `version` est le champ `nativeVersion` de `package.json`.',
    'Other https URLs that serve the same tarball. When the download from `getURL` fails, or its bytes miss `sha256`, the CLI tries these in order. License and SBOM rows still name `getURL`.':
        'D’autres URL https qui servent la même archive tar. Quand le téléchargement depuis `getURL` échoue, ou que ses octets ne correspondent pas à `sha256`, la CLI essaie celles-ci dans l’ordre. Les lignes de licence et de SBOM nomment toujours `getURL`.',
    'The checksum of the tarball `getURL` returns, checked on download. License and SBOM rows and the provenance block of a `-bin` package take it from here, and a package that publishes binaries needs it.':
        'La somme de contrôle de l’archive tar que renvoie `getURL`, vérifiée au téléchargement. Les lignes de licence et de SBOM et le bloc de provenance d’un paquet `-bin` la prennent ici, et un paquet qui publie des binaires en a besoin.',
    'Build system': 'Système de build',
    "`'cmake'` runs CMake's configure and build steps. `'configure'` runs `./configure && make`, for an autotools project, as [extensions/openssl](https://github.com/crossbind/crossbind/tree/main/extensions/openssl) does.":
        "`'cmake'` exécute les étapes de configuration et de build de CMake. `'configure'` exécute `./configure && make`, pour un projet autotools, comme le fait [extensions/openssl](https://github.com/crossbind/crossbind/tree/main/extensions/openssl).",
    "With `buildType: 'configure'`: the configure script to run. OpenSSL's is `./Configure`, with a capital C.":
        "Avec `buildType: 'configure'`\u00a0: le script de configuration à exécuter. Celui d’OpenSSL est `./Configure`, avec un C majuscule.",
    "With `buildType: 'configure'`: the make step split into phases, where one `make` is not enough, as OpenSSL needs `make all` and then `make install`.":
        "Avec `buildType: 'configure'`\u00a0: l’étape make découpée en phases, là où un seul `make` ne suffit pas, comme pour OpenSSL, qui a besoin de `make all` puis de `make install`.",
    'Tools and vendored copies': 'Outils et copies embarquées',
    'In a `-bin` package alone: the map of its tools. From it the build derives the npm command shims, `.npmignore`, `crossbind-bin.json` and the multicall tool, and writes `crossbind.provenance` and the compound license into `package.json`. Its schema is in [extensions/README.md](https://github.com/crossbind/crossbind/blob/main/extensions/README.md#c-bin-map-schema).':
        'Dans un paquet `-bin` uniquement\u00a0: la table de ses outils. Le build en dérive les shims de commande npm, `.npmignore`, `crossbind-bin.json` et l’outil multicall, et écrit `crossbind.provenance` et la licence composée dans `package.json`. Son schéma se trouve dans [extensions/README.md](https://github.com/crossbind/crossbind/blob/main/extensions/README.md#c-bin-map-schema).',
    "Third-party code the upstream compiles into the artifact, by platform, as GDAL's built-in codecs. `crossbind licenses` makes notice and SBOM rows of them, with license texts from the source tree, which the build copies to `dist/licenses/<name>/`, so a package installed from npm still has them.":
        'Le code tiers que le projet amont compile dans l’artefact, par plateforme, comme les codecs intégrés de GDAL. `crossbind licenses` en fait des lignes de mentions de licence et de SBOM, avec les textes de licence de l’arborescence des sources, que le build copie dans `dist/licenses/<name>/`\u00a0: un paquet installé depuis npm les a donc toujours.',
    'Configure step': 'Étape de configuration',
    "Extra CMake `-D` flags, or arguments of `configure`. `target` is the build target, `{ platform, arch, runtime, … }`; `depPaths` the paths of this target's dependencies, `depPaths.<libName>.header` and `.lib`; `ext` `'so'` on Android and `'a'` elsewhere; and `buildPath` the target's build folder. Branch on `target.platform`, as `'wasm'`, `'android'` or `'ios'`, and on `target.runtime`, `'st'` or `'mt'`.":
        "Des flags CMake `-D` supplémentaires, ou des arguments de `configure`. `target` est la cible du build, `{ platform, arch, runtime, … }`\u202f; `depPaths` les chemins des dépendances de cette cible, `depPaths.<libName>.header` et `.lib`\u202f; `ext` vaut `'so'` sur Android et `'a'` ailleurs\u202f; et `buildPath` est le dossier de build de la cible. Testez `target.platform`, comme `'wasm'`, `'android'` ou `'ios'`, et `target.runtime`, `'st'` ou `'mt'`.",
    'Environment variables of the build, as `CFLAGS`, `CXXFLAGS` and `LDFLAGS`, each a `NAME=value` string. Not `targetSpecs[].specs.env` of `crossbind.config.js`, which sets the environment the code runs in.':
        'Les variables d’environnement du build, comme `CFLAGS`, `CXXFLAGS` et `LDFLAGS`, chacune sous forme de chaîne `NAME=value`. À ne pas confondre avec le `targetSpecs[].specs.env` de `crossbind.config.js`, qui définit l’environnement dans lequel le code s’exécute.',
    'Libraries added to the link line beyond those `dependencies` link. Rarely needed: most upstream libraries declare their own.':
        'Des bibliothèques ajoutées à la ligne d’édition de liens, en plus de celles que lient les `dependencies`. Rarement nécessaire\u00a0: la plupart des bibliothèques amont déclarent les leurs.',
    'Changing the source': 'Modifier les sources',
    "Changes the extracted source before configure: `regex` is matched against the files `paths` names, globs relative to `state.config.paths.build`, and replaced with `replacement`. GDAL's wasm build gates a CPU intrinsic this way, curl's swaps in Emscripten's Fetch API, and SQLite's Android build fixes its Makefile.":
        'Modifie les sources extraites avant la configuration\u00a0: `regex` est recherchée dans les fichiers que nomme `paths`, des globs relatifs à `state.config.paths.build`, et remplacée par `replacement`. Le build wasm de GDAL conditionne ainsi un intrinsèque CPU, celui de curl y substitue l’API Fetch d’Emscripten, et le build Android de SQLite corrige son Makefile.',
    "`replaceList` as a function, for a regex or a replacement made from the target and its dependencies' paths.":
        '`replaceList` sous forme de fonction, pour une regex ou un remplacement construits à partir de la cible et des chemins de ses dépendances.',
    'Unified diffs against the released source, with paths relative to its root, applied once with `git apply` before `replaceList`, so git must be on the `PATH`. A patch that does not apply stops the build, and adding, changing or dropping one extracts the source again and rebuilds every target. `advisories` names what a patch fixes, so the dependency bot stops reporting those advisories against the pinned release. A patch goes once a release includes it. zlib, jpegturbo and expat carry upstream security fixes this way.':
        'Des diffs unifiés par rapport aux sources publiées, avec des chemins relatifs à leur racine, appliqués une fois avec `git apply` avant `replaceList`\u00a0: git doit donc se trouver dans le `PATH`. Un patch qui ne s’applique pas arrête le build, et ajouter, modifier ou retirer un patch extrait de nouveau les sources et recompile toutes les cibles. `advisories` nomme ce que corrige un patch, afin que le bot de dépendances cesse de signaler ces avis de sécurité pour la version épinglée. Un patch disparaît dès qu’une version l’inclut. zlib, jpegturbo et expat embarquent ainsi des correctifs de sécurité amont.',
    'Files copied into the build folder before configure, each to the paths it lists. GDAL adds an empty `.cpp` this way, which makes the linker include object files it would miss.':
        'Des fichiers copiés dans le dossier de build avant la configuration, chacun vers les chemins qu’il liste. GDAL ajoute ainsi un `.cpp` vide, qui amène l’éditeur de liens à inclure des fichiers objets qu’il manquerait sinon.',
    'Files shipped beside the built artifacts, each to the paths it lists under the output folder. OpenSSL ships its CA bundle this way.':
        'Des fichiers livrés à côté des artefacts compilés, chacun vers les chemins qu’il liste sous le dossier de sortie. OpenSSL livre ainsi son bundle de certificats CA.',
    Lifecycle: 'Cycle de vie',
    'Changes `state` once, after the configuration loads and before any target builds. Most packages never need it.':
        'Modifie `state` une fois, après le chargement de la configuration et avant le build de toute cible. La plupart des paquets n’en ont jamais besoin.',
    "Commands run before CMake's configure step, as an autotools project regenerates its configure script after `replaceList` changes it.":
        'Des commandes exécutées avant l’étape de configuration de CMake, comme lorsqu’un projet autotools régénère son script configure après que `replaceList` l’a modifié.',
    'How the CLI uses these hooks': 'Comment la CLI utilise ces hooks',
    'For each platform package (`-wasm`, `-android`, `-ios` and the rest), the build:':
        'Pour chaque paquet de plateforme (`-wasm`, `-android`, `-ios` et les autres), le build\u00a0:',
    "Reads the package's `nativeVersion` from `package.json`.": 'Lit le `nativeVersion` du paquet dans `package.json`.',
    'Calls `getURL(version)` to populate `state.config.paths.build`, then each of `getMirrors(version)` in turn while a download fails or misses the `sha256`.':
        'Appelle `getURL(version)` pour remplir `state.config.paths.build`, puis chacune des URL de `getMirrors(version)` tour à tour, tant qu’un téléchargement échoue ou ne correspond pas au `sha256`.',
    "Builds it: with `buildType: 'cmake'`, `cmake -S <build> -B <build/build> [getBuildParams flags] && cmake --build`; with `buildType: 'configure'`, `[configureProgram || './configure'] [getBuildParams flags] && make && make install`.":
        "Le compile\u00a0: avec `buildType: 'cmake'`, `cmake -S <build> -B <build/build> [getBuildParams flags] && cmake --build`\u202f; avec `buildType: 'configure'`, `[configureProgram || './configure'] [getBuildParams flags] && make && make install`.",
    'Collects artifacts (`.a`, `include/`, …) into `state.config.paths.output`.':
        'Rassemble les artefacts (`.a`, `include/`, …) dans `state.config.paths.output`.',
};
