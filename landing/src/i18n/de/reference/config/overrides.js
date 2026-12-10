// The reference's "Override points" page (src/reference/pages/config/overrides.js) in German, keyed by its English.
export default {
    '33': '33',
    'Override points': 'Überschreibungspunkte',
    'The sixteen places a build can be changed, from the least invasive to the most, and the defaults they change.':
        'Die sechzehn Stellen, an denen sich ein Build ändern lässt, vom geringsten Eingriff bis zum stärksten, und die Standardwerte, die sie ändern.',
    'crossbind picks a default for every build flag, environment variable, path and toolchain. These are the sixteen places to change one, in five layers from the least invasive to the most; start with the least invasive one that does the job.':
        'crossbind wählt einen Standardwert für jedes Build-Flag, jede Umgebungsvariable, jeden Pfad und jede Toolchain. Dies sind die sechzehn Stellen, an denen sich einer ändern lässt, in fünf Ebenen vom geringsten Eingriff bis zum stärksten; beginne mit dem geringsten Eingriff, der die Aufgabe erledigt.',
    'Layer 1: Target filter (narrow the build matrix)': 'Ebene 1: Zielfilter (die Build-Matrix eingrenzen)',
    '1. crossbind.config.js target.{platform,arch,runtime,buildType,runtimeEnv}':
        '1. crossbind.config.js target.{platform,arch,runtime,buildType,runtimeEnv}',
    'Restrict which built-in targets build. It changes no default; it skips the targets you do not need.':
        'Schränke ein, welche eingebauten Ziele gebaut werden. Es ändert keinen Standardwert; es überspringt die Ziele, die du nicht brauchst.',
    "When to reach for this **first**: shipping faster (don't build iOS for an internal Node tool), or constraining a per-package build (a wasm-only package has no reason to define ios/android variants).":
        'Wann du **zuerst** dazu greifst: um schneller auszuliefern (baue kein iOS für ein internes Node-Tool) oder um den Build eines Pakets einzugrenzen (ein reines wasm-Paket hat keinen Grund, ios/android-Varianten zu definieren).',
    'Layer 2: Per-target declarative overrides': 'Ebene 2: Deklarative Überschreibungen pro Ziel',
    '2. targetSpecs[].specs.cmake.compileOptions': '2. targetSpecs[].specs.cmake.compileOptions',
    "Add compiler flags to the sources crossbind compiles with its own CMakeLists (your native sources and the generated bindings) for matching targets. Entries from dependencies are added too. CMake configure flags (`-D…`) for an upstream library belong in its recipe's `getBuildParams` (#11); an array under `specs.cmake` is rejected.":
        'Füge den Quellen, die crossbind mit seinen eigenen CMakeLists kompiliert (deine nativen Quellen und die generierten Bindings), für passende Ziele Compiler-Flags hinzu. Einträge aus Abhängigkeiten kommen ebenfalls hinzu. Configure-Flags für CMake (`-D…`) einer Upstream-Bibliothek gehören in `getBuildParams` ihres Rezepts (#11); ein Array unter `specs.cmake` wird abgelehnt.',
    '3. targetSpecs[].specs.binary.emccFlags': '3. targetSpecs[].specs.binary.emccFlags',
    'Append `-s` / `-O` flags to emcc command. Wasm only.': 'Hängt `-s`- / `-O`-Flags an den emcc-Befehl an. Nur Wasm.',
    '4. targetSpecs[].specs.env': '4. targetSpecs[].specs.env',
    'Environment variables of the running module. A value can be a pure function of `(state, target)`, which crossbind calls wherever it reads the env ([ADR-0003](https://github.com/crossbind/crossbind/blob/main/docs/adr/0003-function-typed-env-values.md)), and `_CROSSBIND_DATA_PATH_` in a value becomes the runtime data folder. `crossbind.config.js` has no top-level `env`.':
        'Umgebungsvariablen des laufenden Moduls. Ein Wert kann eine reine Funktion von `(state, target)` sein, die crossbind überall aufruft, wo es die Umgebung liest ([ADR-0003](https://github.com/crossbind/crossbind/blob/main/docs/adr/0003-function-typed-env-values.md)), und `_CROSSBIND_DATA_PATH_` in einem Wert wird zum Datenordner zur Laufzeit. `crossbind.config.js` hat kein `env` auf oberster Ebene.',
    '5. targetSpecs[].specs.data': '5. targetSpecs[].specs.data',
    'Bundle data files into the `.data` preload.': 'Bündelt Datendateien in den `.data`-Preload.',
    '6. targetSpecs[].specs.ignoreLibName': '6. targetSpecs[].specs.ignoreLibName',
    'Suppress specific `.a` names from the link line. Use when an upstream lib clashes with another transitive dep.':
        'Unterdrückt bestimmte `.a`-Namen in der Link-Zeile. Verwende es, wenn eine Upstream-Bibliothek mit einer anderen transitiven Abhängigkeit kollidiert.',
    'Layer 3: crossbind.config.js global': 'Ebene 3: global in crossbind.config.js',
    '7. functions.isEnabled: (target) => boolean': '7. functions.isEnabled: (target) => boolean',
    'Override the default "is this target buildable?" check (default: returns true if the target\'s output binary already exists). Useful for skipping heavy targets in CI subsets.':
        'Überschreibt die Standardprüfung „lässt sich dieses Ziel bauen?“ (Standard: gibt true zurück, wenn die Ausgabe-Binärdatei des Ziels bereits existiert). Nützlich, um schwere Ziele in CI-Teilmengen zu überspringen.',
    '8. extensions: [...], without and overrides': '8. extensions: [...], without und overrides',
    "`extensions` lists what the project builds with: libraries, package sources, languages and an app's extensions, each called with its options, as `gdal({ features: ['jpeg2000'] })` ([The graph](/reference/extension-api/libraries/#the-graph)). A library's platform packages link in the order their `package.json` files give (pnpm topological per ADR-0002), and a library of the graph whose `target.runtime` is `'mt'` auto-promotes you to `mt`.":
        "`extensions` führt auf, womit das Projekt baut: Bibliotheken, Paketquellen, Sprachen und die Erweiterungen einer App, jede mit ihren Optionen aufgerufen, etwa `gdal({ features: ['jpeg2000'] })` ([Der Graph](/reference/extension-api/libraries/#the-graph)). Die Plattformpakete einer Bibliothek werden in der Reihenfolge gelinkt, die ihre `package.json`-Dateien vorgeben (topologisch nach pnpm gemäß ADR-0002), und eine Bibliothek des Graphen, deren `target.runtime` `'mt'` ist, stuft dich automatisch auf `mt` hoch.",
    "`without: ['lerc']` leaves out a library or an extension the graph would bring, and `overrides: { proj: { getBuildParams } }` rebuilds a library from source with other flags ([Customizing a build](/guide/customizing-a-build/)). Both are read in the project being built alone.":
        "`without: ['lerc']` lässt eine Bibliothek oder eine Erweiterung weg, die der Graph mitbringen würde, und `overrides: { proj: { getBuildParams } }` baut eine Bibliothek mit anderen Flags aus dem Quellcode neu ([Einen Build anpassen](/guide/customizing-a-build/)). Beide werden nur im gerade gebauten Projekt gelesen.",
    '9. paths.cmake': '9. paths.cmake',
    "Point at a custom `CMakeLists.txt` instead of the project default. Rarely needed: crossbind's bundled CMakeLists works for almost every project.":
        'Verweist auf eine eigene `CMakeLists.txt` statt der Standarddatei des Projekts. Selten nötig: Die mitgelieferte CMakeLists von crossbind funktioniert für fast jedes Projekt.',
    'Layer 4: crossbind.build.js hooks (package authors only)':
        'Ebene 4: Hooks in crossbind.build.js (nur für Paketautoren)',
    "These are for the authors of the library families in `extensions/`, wrapping an upstream library. Consumer apps don't write `crossbind.build.js`.":
        'Diese sind für die Autoren der Bibliotheksfamilien in `extensions/`, die eine Upstream-Bibliothek umschließen. Apps, die Pakete nutzen, schreiben keine `crossbind.build.js`.',
    '10. getURL: (version) => string': '10. getURL: (version) => string',
    'Source acquisition: the CLI downloads the tarball at this URL and extracts it.':
        'Beschaffung des Quellcodes: Die CLI lädt den Tarball unter dieser URL herunter und entpackt ihn.',
    '11. getBuildParams: (target, depPaths, ext, buildPath) => string[]':
        '11. getBuildParams: (target, depPaths, ext, buildPath) => string[]',
    "Returns flags appended to `cmake configure` (or `configureProgram`, default `./configure`, if `buildType: 'configure'`). Receives the current `target`, this target's dependency paths (`depPaths.<libName>.header`, `.lib`), the library extension (`'so'` on Android, `'a'` elsewhere) and the target's build directory.":
        "Gibt Flags zurück, die an `cmake configure` angehängt werden (oder an `configureProgram`, standardmäßig `./configure`, bei `buildType: 'configure'`). Erhält das aktuelle `target`, die Abhängigkeitspfade dieses Ziels (`depPaths.<libName>.header`, `.lib`), die Bibliotheksendung (`'so'` unter Android, sonst `'a'`) und den Build-Ordner des Ziels.",
    '12. getExtraLibs: (target) => string[]': '12. getExtraLibs: (target) => string[]',
    'Returns extra libs to add to the link line beyond what `dependencies` already wires up.':
        'Gibt zusätzliche Bibliotheken zurück, die der Link-Zeile über das hinaus hinzugefügt werden, was `dependencies` bereits verbindet.',
    '13. env: ((target) => string[]) | string[]': '13. env: ((target) => string[]) | string[]',
    'Build-time env vars (CFLAGS, CXXFLAGS, LDFLAGS as string literals). Different from `targetSpecs[].specs.env` (#4), which is runtime.':
        'Umgebungsvariablen zur Build-Zeit (CFLAGS, CXXFLAGS, LDFLAGS als String-Literale). Anders als `targetSpecs[].specs.env` (#4), das zur Laufzeit gilt.',
    '14. replaceList: [{regex, replacement, paths}] or sourceReplaceList: (target, depPaths) => Array<...>':
        '14. replaceList: [{regex, replacement, paths}] oder sourceReplaceList: (target, depPaths) => Array<...>',
    "Patch upstream source via regex. Use when the upstream lib has CPU intrinsics, raw pointers, or platform-specific assembly that doesn't compile for your target.":
        'Patcht Upstream-Quellen per Regex. Verwende es, wenn die Upstream-Bibliothek CPU-Intrinsics, rohe Zeiger oder plattformspezifisches Assembly enthält, das für dein Ziel nicht kompiliert.',
    'Real example: gdal-wasm uses this to gate CPU intrinsics; curl-wasm uses it to swap socket calls for `emscripten_fetch`.':
        'Echtes Beispiel: gdal-wasm sperrt damit CPU-Intrinsics; curl-wasm ersetzt damit Socket-Aufrufe durch `emscripten_fetch`.',
    "`replaceList` patches the extracted source once, for every target. `sourceReplaceList` runs per target in a `configure` build, on the target's copy of the source.":
        '`replaceList` patcht den entpackten Quellcode einmal, für jedes Ziel. `sourceReplaceList` läuft in einem `configure`-Build pro Ziel, auf der Kopie des Quellcodes für das Ziel.',
    "An upstream fix the pinned release lacks goes in `patches` instead, as the unified diff upstream published: `patches: [{ file: new URL('./patches/fix.patch', import.meta.url), advisories: ['CVE-…'] }]`. It is applied with `git apply` before `replaceList`, and a patch that does not apply stops the build ([crossbind.build.js](/reference/config/crossbind-build/)).":
        "Eine Upstream-Korrektur, die der festgelegten Version fehlt, gehört stattdessen in `patches`, als der Unified Diff, den das Upstream-Projekt veröffentlicht hat: `patches: [{ file: new URL('./patches/fix.patch', import.meta.url), advisories: ['CVE-…'] }]`. Er wird mit `git apply` vor `replaceList` angewendet, und ein Patch, der sich nicht anwenden lässt, bricht den Build ab ([crossbind.build.js](/reference/config/crossbind-build/)).",
    '15. beforeRun: (cmakeDir) => Array<{program, parameters}>':
        '15. beforeRun: (cmakeDir) => Array<{program, parameters}>',
    'Run shell commands before cmake configure (e.g. `autoreconf -fi` for autotools projects).':
        'Führt Shell-Befehle vor cmake configure aus (etwa `autoreconf -fi` für autotools-Projekte).',
    "16. copyToSource / copyToDist: { 'src': ['dest', ...] }":
        "16. copyToSource / copyToDist: { 'src': ['dest', ...] }",
    "`copyToSource` injects files into the build dir before configure (gdal's empty.cpp linker hint). `copyToDist` ships extra files alongside artifacts (openssl's cacert.pem).":
        '`copyToSource` fügt vor configure Dateien in den Build-Ordner ein (der Linker-Hinweis empty.cpp von gdal). `copyToDist` liefert zusätzliche Dateien neben den Artefakten aus (cacert.pem von openssl).',
    'Layer 5: System (machine-wide)': 'Ebene 5: System (rechnerweit)',
    '~/.crossbind/config.json: host-wide keys': '~/.crossbind/config.json: Schlüssel für den ganzen Rechner',
    'Required for iOS device builds (not the simulator).':
        'Erforderlich für iOS-Builds für Geräte (nicht für den Simulator).',
    "This machine's upload key, which signs an Android app's release and its bundle; `crossbind app key upload` sets it ([The upload key](/guide/google-play/#upload-key)). Env: `CROSSBIND_ANDROID_KEYSTORE`.":
        'Der Uploadschlüssel dieses Rechners, der den Release-Build einer Android-App und ihr Bundle signiert; `crossbind app key upload` setzt ihn ([Der Uploadschlüssel](/guide/google-play/#upload-key)). Umgebung: `CROSSBIND_ANDROID_KEYSTORE`.',
    "The upload key's alias in `ANDROID_KEYSTORE`. Env: `CROSSBIND_ANDROID_KEY_ALIAS`.":
        'Der Alias des Uploadschlüssels in `ANDROID_KEYSTORE`. Umgebung: `CROSSBIND_ANDROID_KEY_ALIAS`.',
    "The `.p8` file of an App Store Connect API key, with which `crossbind app store --send` and `crossbind app release` reach App Store Connect, uploads go in place of Xcode's account and Apple notarizes a macOS app ([Signing a macOS app](/reference/app/installers/#signing-a-macos-app)). `crossbind config set` keeps its full path and refuses the key's own text. Env: `CROSSBIND_APPLE_API_KEY`.":
        'Die `.p8`-Datei eines API-Schlüssels von App Store Connect, mit dem `crossbind app store --send` und `crossbind app release` App Store Connect erreichen, Uploads anstelle des Xcode-Kontos gehen und Apple eine macOS-App notarisiert ([Eine macOS-App signieren](/reference/app/installers/#signing-a-macos-app)). `crossbind config set` speichert ihren vollständigen Pfad und lehnt den Text des Schlüssels selbst ab. Umgebung: `CROSSBIND_APPLE_API_KEY`.',
    "The key's ID, which the file's name gives where it is `AuthKey_<key id>.p8`. Env: `CROSSBIND_APPLE_API_KEY_ID`.":
        'Die ID des Schlüssels, die der Dateiname verrät, wenn er `AuthKey_<key id>.p8` lautet. Umgebung: `CROSSBIND_APPLE_API_KEY_ID`.',
    "The key's issuer ID, which App Store Connect shows above its keys. Env: `CROSSBIND_APPLE_API_ISSUER`.":
        'Die Aussteller-ID des Schlüssels, die App Store Connect über seinen Schlüsseln anzeigt. Umgebung: `CROSSBIND_APPLE_API_ISSUER`.',
    "Where toolchain steps run. `'DOCKER_EXEC'` reuses a long-lived container that you create yourself. crossbind never creates one; when it is missing or wrong, it prints the exact `docker run` command, name and both mounts. `'LOCAL'` skips Docker and needs every toolchain installed. `'REMOTE'` sends each image's steps to that image's runner, without waiting on the lock below, and stops a step whose image has no address ([Remote builds](/guide/remote-builds/)). On a Mac, `@crossbind/bridge-tools` makes every bridge but Android's under any runner, so a macOS or iOS build, which Xcode compiles, runs on the Mac alone. Under either Docker runner, builds running at the same time compile one at a time, as their containers share the memory of Docker's VM; a waiting build says so and names `~/.crossbind/docker-compile.lock`. Env: `CROSSBIND_RUNNER`.":
        "Wo Toolchain-Schritte laufen. `'DOCKER_EXEC'` verwendet einen langlebigen Container wieder, den du selbst erstellst. crossbind erstellt nie einen; fehlt er oder ist er falsch, gibt es den genauen `docker run`-Befehl, den Namen und beide Mounts aus. `'LOCAL'` überspringt Docker und braucht jede Toolchain installiert. `'REMOTE'` sendet die Schritte jedes Images an den Runner dieses Images, ohne auf die Sperre unten zu warten, und bricht einen Schritt ab, dessen Image keine Adresse hat ([Remote-Builds](/guide/remote-builds/)). Auf einem Mac erstellt `@crossbind/bridge-tools` unter jedem Runner jede Bridge außer der für Android, daher läuft ein macOS- oder iOS-Build, den Xcode kompiliert, allein auf dem Mac. Unter beiden Docker-Runnern kompilieren gleichzeitig laufende Builds nacheinander, da sich ihre Container den Speicher der VM von Docker teilen; ein wartender Build meldet das und nennt `~/.crossbind/docker-compile.lock`. Umgebung: `CROSSBIND_RUNNER`.",
    "Under `RUNNER=REMOTE`, the address of that image's runner. Its token comes only from `CROSSBIND_TOKEN_<IMAGE>` in the environment. Env: `CROSSBIND_REMOTE_URL_<IMAGE>`.":
        'Unter `RUNNER=REMOTE` die Adresse des Runners dieses Images. Sein Token kommt nur aus `CROSSBIND_TOKEN_<IMAGE>` in der Umgebung. Umgebung: `CROSSBIND_REMOTE_URL_<IMAGE>`.',
    'Under `RUNNER=REMOTE`, the runner of every image without an address of its own; its token comes from `CROSSBIND_TOKEN`. Env: `CROSSBIND_REMOTE_URL`.':
        'Unter `RUNNER=REMOTE` der Runner jedes Images ohne eigene Adresse; sein Token kommt aus `CROSSBIND_TOKEN`. Umgebung: `CROSSBIND_REMOTE_URL`.',
    'A registry prefix to pull the build images from, such as `registry.example.dev/crossbind`. crossbind appends the release digest, so builds stay reproducible. Env: `CROSSBIND_REGISTRY_MIRROR`.':
        'Ein Registry-Präfix, aus dem die Build-Images bezogen werden, etwa `registry.example.dev/crossbind`. crossbind hängt den Digest der Version an, damit Builds reproduzierbar bleiben. Umgebung: `CROSSBIND_REGISTRY_MIRROR`.',
    'The image for wasm and wasi builds instead of the pinned one. A reference without the release digest loses the reproducibility guarantee. Env: `CROSSBIND_IMAGE_WEB`.':
        'Das Image für wasm- und wasi-Builds statt des festgelegten. Eine Referenz ohne den Digest der Version verliert die Garantie der Reproduzierbarkeit. Umgebung: `CROSSBIND_IMAGE_WEB`.',
    'The same, for android builds. Env: `CROSSBIND_IMAGE_ANDROID`.':
        'Dasselbe für Android-Builds. Umgebung: `CROSSBIND_IMAGE_ANDROID`.',
    'The same, for Android apps, which build and package in the android-app image. Env: `CROSSBIND_IMAGE_ANDROID_APP`.':
        'Dasselbe für Android-Apps, die im android-app-Image gebaut und verpackt werden. Umgebung: `CROSSBIND_IMAGE_ANDROID_APP`.',
    "Environment only. An image of this machine's Docker that builds of that image mount as Rust's tool image, to test one. It loses the reproducibility guarantee. Mounting an image takes Docker Engine 28 or later.":
        'Nur über die Umgebung. Ein Image im Docker dieses Rechners, das Builds dieses Images als Tool-Image von Rust einbinden, um eines zu testen. Es verliert die Garantie der Reproduzierbarkeit. Das Einbinden eines Images braucht Docker Engine 28 oder neuer.',
    "These apply to every crossbind project on the machine. Use them sparingly: they don't travel with the project.":
        'Diese gelten für jedes crossbind-Projekt auf dem Rechner. Verwende sie sparsam: Sie reisen nicht mit dem Projekt.',
    "`~/.crossbind/` keeps the rest of what crossbind has on the machine: the crossbind cloud sign-in (`credentials.json`), the Android upload key (`keys/`), Android's debug key (`android/`) and, on Windows, extensions' secrets (`secrets/`). What crossbind downloads or builds again (crates, Conan packages, Hermes, Gradle's caches) is in `~/.crossbind/cache/`, which can be deleted whenever no build runs. Earlier releases kept the settings in `~/.crossbind.json` and their caches in `~/.crossbind/` itself; the first run after upgrading from one moves the settings to `~/.crossbind/config.json` and deletes those caches, which builds then download again into `cache/`. A `RUNNER=DOCKER_EXEC` container mounts parts of `cache/`: make it again after the upgrade, and after deleting `cache/`.":
        '`~/.crossbind/` bewahrt den Rest dessen auf, was crossbind auf dem Rechner hat: die Anmeldung bei crossbind cloud (`credentials.json`), den Android-Uploadschlüssel (`keys/`), den Debug-Schlüssel von Android (`android/`) und unter Windows die Secrets der Erweiterungen (`secrets/`). Was crossbind herunterlädt oder neu baut (Crates, Conan-Pakete, Hermes, die Caches von Gradle), liegt in `~/.crossbind/cache/`, das gelöscht werden kann, solange kein Build läuft. Frühere Versionen hielten die Einstellungen in `~/.crossbind.json` und ihre Caches direkt in `~/.crossbind/`; der erste Lauf nach einem Upgrade von einer davon verschiebt die Einstellungen nach `~/.crossbind/config.json` und löscht diese Caches, die Builds dann erneut nach `cache/` herunterladen. Ein `RUNNER=DOCKER_EXEC`-Container bindet Teile von `cache/` ein: Erstelle ihn nach dem Upgrade neu und ebenso nach dem Löschen von `cache/`.',
    '`CROSSBIND_SCCACHE=1`, set in the environment only, sends every C, C++, Objective-C and Objective-C++ compile through [sccache](https://github.com/mozilla/sccache), which its own `SCCACHE_*` variables point at a cache: a folder by default, or S3 and R2 with `SCCACHE_BUCKET`, `SCCACHE_ENDPOINT`, `SCCACHE_REGION` and the `AWS_*` keys.':
        '`CROSSBIND_SCCACHE=1`, nur in der Umgebung gesetzt, leitet jede Kompilierung von C, C++, Objective-C und Objective-C++ durch [sccache](https://github.com/mozilla/sccache), das seine eigenen `SCCACHE_*`-Variablen auf einen Cache verweisen: standardmäßig einen Ordner oder S3 und R2 mit `SCCACHE_BUCKET`, `SCCACHE_ENDPOINT`, `SCCACHE_REGION` und den `AWS_*`-Schlüsseln.',
    "A wasm build compiles without it: sccache can cache none of emscripten's compiles.":
        'Ein wasm-Build kompiliert ohne es: sccache kann keine der Kompilierungen von emscripten cachen.',
    "crossbind appends the target's platform and architecture to `SCCACHE_C_CUSTOM_CACHE_BUSTER`, which sccache hashes into every key, as the Windows image's compilers take their target from their own names.":
        'crossbind hängt Plattform und Architektur des Ziels an `SCCACHE_C_CUSTOM_CACHE_BUSTER` an, das sccache in jeden Schlüssel einhasht, da die Compiler des Windows-Images ihr Ziel aus ihren eigenen Namen ableiten.',
    "A Mac needs sccache on the `PATH` (`brew install sccache`). Docker builds run the image's own, from image family 1.0.21, and get the settings by name, so no key sits on the command line; `SCCACHE_DIR` is mounted, and under `DOCKER_EXEC` it must be inside the project.":
        'Ein Mac braucht sccache im `PATH` (`brew install sccache`). Docker-Builds führen das eigene des Images aus, ab der Image-Familie 1.0.21, und erhalten die Einstellungen über ihren Namen, sodass kein Schlüssel auf der Kommandozeile steht; `SCCACHE_DIR` wird eingebunden und muss unter `DOCKER_EXEC` innerhalb des Projekts liegen.',
    "`RUNNER=REMOTE` refuses it, as the runner would need your cache's keys.":
        '`RUNNER=REMOTE` lehnt es ab, da der Runner die Schlüssel deines Caches bräuchte.',
    'Defaults reference': 'Referenz der Standardwerte',
    'Emscripten flags (always-on, set by buildWasm.js)': 'Emscripten-Flags (immer aktiv, von buildWasm.js gesetzt)',
    '🔒 leave it, ✅ safe to override, ⚠️ change it only for the reason given.':
        '🔒 belassen, ✅ gefahrlos überschreibbar, ⚠️ nur aus dem genannten Grund ändern.',
    '🔒 **`-O3`**, release: maximum optimization. Leave it unless you are debugging a codegen issue.':
        '🔒 **`-O3`**, Release: maximale Optimierung. Belasse es, außer du suchst einen Fehler in der Codegenerierung.',
    '✅ **`-O0`**, debug: no optimization.': '✅ **`-O0`**, Debug: keine Optimierung.',
    '🔒 **`-msimd128`**, wasm: the SIMD128 instruction set.': '🔒 **`-msimd128`**, wasm: der Befehlssatz SIMD128.',
    '🔒 **`-sMEMORY64=1`**, wasm64 only: 64-bit memory, set by `target.arch`, not by a flag.':
        '🔒 **`-sMEMORY64=1`**, nur wasm64: 64-Bit-Speicher, gesetzt durch `target.arch`, nicht durch ein Flag.',
    "✅ **`-sSTACK_SIZE=1MB`** (and `-sSTACK_OVERFLOW_CHECK=1` in debug), when the link includes Rust: the stack for Rust code; a C++ build keeps Emscripten's 64KB. A size in the config wins (see `STACK_SIZE` below).":
        '✅ **`-sSTACK_SIZE=1MB`** (und `-sSTACK_OVERFLOW_CHECK=1` im Debug-Build), wenn das Linken Rust einschließt: der Stack für Rust-Code; ein C++-Build behält die 64KB von Emscripten. Eine Größe in der Konfiguration hat Vorrang (siehe `STACK_SIZE` unten).',
    '✅ **`-pthread`** and **`-sPTHREAD_POOL_SIZE=Math.min(navigator.hardwareConcurrency || 1, 2)`**, mt only: a thread pool of at most 2 workers, 1 where `hardwareConcurrency` is unavailable. `PTHREAD_POOL_SIZE` is tunable (see below).':
        '✅ **`-pthread`** und **`-sPTHREAD_POOL_SIZE=Math.min(navigator.hardwareConcurrency || 1, 2)`**, nur mt: ein Thread-Pool mit höchstens 2 Workern, 1, wo `hardwareConcurrency` nicht verfügbar ist. `PTHREAD_POOL_SIZE` ist einstellbar (siehe unten).',
    '⚠️ **`-sPTHREAD_POOL_SIZE_STRICT=2`**, mt only: abort when more pthreads are asked for than the pool holds; no growth. Lower it to `1` (warn and grow) or `0` (grow silently) only if your code starts threads without bound.':
        '⚠️ **`-sPTHREAD_POOL_SIZE_STRICT=2`**, nur mt: Abbruch, wenn mehr pthreads angefordert werden, als der Pool fasst; kein Wachstum. Senke es nur auf `1` (warnen und wachsen) oder `0` (still wachsen), wenn dein Code unbegrenzt Threads startet.',
    '🔒 **`-lembind`**, always: the embind binding library. Required.':
        '🔒 **`-lembind`**, immer: die Binding-Bibliothek embind. Erforderlich.',
    '✅ **`-Wl,--whole-archive`**, the Bridge archive only: keeps embind registrations (static initializers) alive. `export.wholeArchive: true` on the app restores the old all-archives layout; a library can declare the same in its own config.':
        '✅ **`-Wl,--whole-archive`**, nur das Bridge-Archiv: hält die Registrierungen von embind (statische Initialisierer) am Leben. `export.wholeArchive: true` in der App stellt das alte Layout mit allen Archiven wieder her; eine Bibliothek kann dasselbe in ihrer eigenen Konfiguration deklarieren.',
    '🔒 **`-fwasm-exceptions`**, always: C++ exceptions through Wasm EH. Required for `throw` to work.':
        '🔒 **`-fwasm-exceptions`**, immer: C++-Ausnahmen über Wasm EH. Erforderlich, damit `throw` funktioniert.',
    '🔒 **`-sWASM=1`**, always: wasm output, not asm.js.': '🔒 **`-sWASM=1`**, immer: wasm-Ausgabe, nicht asm.js.',
    "🔒 **`-sMODULARIZE=1`**, always: the ES module wrapper crossbind's bundling depends on.":
        '🔒 **`-sMODULARIZE=1`**, immer: der ES-Modul-Wrapper, von dem das Bündeln von crossbind abhängt.',
    '🔒 **`-sDYNAMIC_EXECUTION=0`**, always: no `eval` or `new Function`. Required under a strict Content Security Policy.':
        '🔒 **`-sDYNAMIC_EXECUTION=0`**, immer: kein `eval` und kein `new Function`. Erforderlich unter einer strengen Content Security Policy.',
    '⚠️ **`-sRESERVED_FUNCTION_POINTERS=200`**, always: the function table size. Raise it on "Cannot enlarge function table".':
        '⚠️ **`-sRESERVED_FUNCTION_POINTERS=200`**, immer: die Größe der Funktionstabelle. Erhöhe sie bei „Cannot enlarge function table“.',
    '🔒 **`-sALLOW_MEMORY_GROWTH=1`**, always: the heap grows at run time. Do not disable it.':
        '🔒 **`-sALLOW_MEMORY_GROWTH=1`**, immer: Der Heap wächst zur Laufzeit. Deaktiviere es nicht.',
    "🔒 **`-sFORCE_FILESYSTEM=1`**, always: always includes the filesystem, which crossbind's fs adapters depend on.":
        '🔒 **`-sFORCE_FILESYSTEM=1`**, immer: bindet immer das Dateisystem ein, von dem die fs-Adapter von crossbind abhängen.',
    '🔒 **`-sWASMFS`**, browser and node: the new filesystem backend, which OPFS depends on.':
        '🔒 **`-sWASMFS`**, Browser und Node: das neue Dateisystem-Backend, von dem OPFS abhängt.',
    "🔒 **`-Wl,--wrap=__wasi_fd_sync`, `-Wl,--wrap=__syscall_fdatasync`**, node: `fsync` and `fdatasync` on a host file succeed instead of trapping in WasmFS's Node backend.":
        '🔒 **`-Wl,--wrap=__wasi_fd_sync`, `-Wl,--wrap=__syscall_fdatasync`**, Node: `fsync` und `fdatasync` auf einer Host-Datei gelingen, statt im Node-Backend von WasmFS eine Trap auszulösen.',
    "🔒 **`-sEXPORT_NAME=Module2`**, always: the JavaScript namespace crossbind's bundling depends on.":
        '🔒 **`-sEXPORT_NAME=Module2`**, immer: der JavaScript-Namensraum, von dem das Bündeln von crossbind abhängt.',
    'Emscripten 6.0.13 enables WebAssembly BigInt integration for every supported engine. Crossbind therefore relies on that toolchain default instead of passing the deprecated `WASM_BIGINT` setting; `i64` values still cross the JavaScript boundary as `bigint`.':
        'Emscripten 6.0.13 aktiviert die BigInt-Integration von WebAssembly für jede unterstützte Engine. crossbind verlässt sich daher auf diesen Standard der Toolchain, statt die veraltete Einstellung `WASM_BIGINT` zu übergeben; `i64`-Werte überqueren die Grenze zu JavaScript weiterhin als `bigint`.',
    'Per-runtimeEnv flags': 'Flags pro runtimeEnv',
    runtimeEnv: 'runtimeEnv',
    browser: 'browser',
    edge: 'edge',
    node: 'node',
    'CMake flags (set by getCmakeParameters.js)': 'CMake-Flags (von getCmakeParameters.js gesetzt)',
    '🔒 **`-DPROJECT_NAME`**: `general.name`; internal.': '🔒 **`-DPROJECT_NAME`**: `general.name`; intern.',
    '🔒 **`-DPROJECT_TARGET_*`**: the platform, arch, runtime and buildType, for routing.':
        '🔒 **`-DPROJECT_TARGET_*`**: Plattform, Architektur, Laufzeit und buildType, zur Weiterleitung.',
    '🔒 **`-DBUILD_TYPE=STATIC`**, wasm and ios: static libraries, which emcc and iOS frameworks require.':
        '🔒 **`-DBUILD_TYPE=STATIC`**, wasm und ios: statische Bibliotheken, die emcc und iOS-Frameworks verlangen.',
    "🔒 **`-DBUILD_TYPE=SHARED`**, android: shared libraries, which Android's dynamic loading requires.":
        '🔒 **`-DBUILD_TYPE=SHARED`**, android: gemeinsam genutzte Bibliotheken, die das dynamische Laden von Android verlangt.',
    '🔒 **`-DBUILD_SHARED_LIBS=OFF`**, wasm and ios: the inverse of the above.':
        '🔒 **`-DBUILD_SHARED_LIBS=OFF`**, wasm und ios: das Gegenstück zum obigen.',
    '🔒 **`-DCMAKE_TOOLCHAIN_FILE`**, per platform: the toolchain pin.':
        '🔒 **`-DCMAKE_TOOLCHAIN_FILE`**, pro Plattform: die festgelegte Toolchain.',
    '🔒 **`-DANDROID_PLATFORM=android-33`**, android: the NDK API level, fixed (see Android API level below).':
        '🔒 **`-DANDROID_PLATFORM=android-33`**, android: das API-Level des NDK, fest (siehe Android-API-Level unten).',
    '🔒 **`-DANDROID_STL=c++_shared`**, android: one C++ runtime. Every library of an app links the one `libc++_shared.so` it ships, as Android compares `type_info` by address.':
        '🔒 **`-DANDROID_STL=c++_shared`**, android: eine C++-Laufzeit. Jede Bibliothek einer App linkt die eine `libc++_shared.so`, die sie ausliefert, da Android `type_info` über die Adresse vergleicht.',
    '🔒 **`-DCMAKE_OSX_DEPLOYMENT_TARGET=15.1`**, ios: the iOS minimum, fixed (see iOS deployment target below).':
        '🔒 **`-DCMAKE_OSX_DEPLOYMENT_TARGET=15.1`**, ios: das iOS-Minimum, fest (siehe iOS-Deployment-Target unten).',
    'System defaults': 'Standardwerte des Systems',
    Variable: 'Variable',
    Source: 'Quelle',
    'Android NDK': 'Android NDK',
    'Docker image pin': 'Festgelegtes Docker-Image',
    'Android API': 'Android API',
    'CMake flag': 'CMake-Flag',
    'iOS deployment': 'iOS-Deployment',
    '15.1': '15.1',
    Bitcode: 'Bitcode',
    'embedded (release) / marker (debug)': 'eingebettet (Release) / Marker (Debug)',
    'iOS only': 'nur iOS',
    'Emscripten cache': 'Emscripten-Cache',
    '`/emsdk/upstream/emscripten/cache` in the web image': '`/emsdk/upstream/emscripten/cache` im Web-Image',
    'WASI flags (`-p wasi`)': 'WASI-Flags (`-p wasi`)',
    "Compile (C and C++): `--target=wasm32-wasip3 -D_WASI_EMULATED_SIGNAL -D_WASI_EMULATED_PROCESS_CLOCKS -D_WASI_EMULATED_MMAN -D_WASI_EMULATED_GETPID -mexception-handling -mllvm -wasm-enable-sjlj -mllvm -wasm-use-legacy-eh=false` (+ `-fwasm-exceptions` for C++). The explicit `--target` matters: the sdk's clang still defaults to wasip1. The `-mexception-handling` target feature is what unlocks wasi-libc's `setjmp.h`; engines only run the standard EH format, hence the legacy toggle.":
        'Kompilieren (C und C++): `--target=wasm32-wasip3 -D_WASI_EMULATED_SIGNAL -D_WASI_EMULATED_PROCESS_CLOCKS -D_WASI_EMULATED_MMAN -D_WASI_EMULATED_GETPID -mexception-handling -mllvm -wasm-enable-sjlj -mllvm -wasm-use-legacy-eh=false` (+ `-fwasm-exceptions` für C++). Das ausdrückliche `--target` ist wichtig: Das clang des SDK nutzt standardmäßig noch wasip1. Das Ziel-Feature `-mexception-handling` schaltet `setjmp.h` von wasi-libc frei; Engines führen nur das Standardformat für EH aus, daher der Legacy-Schalter.',
    'Link (after every archive, as order matters): `-lunwind -lsetjmp -lwasi-emulated-*`, plus `assets/wasi-runtime/stubs.c` (clean-failing `dlopen` family, no-op `pthread_atfork`).':
        'Linken (nach jedem Archiv, da die Reihenfolge zählt): `-lunwind -lsetjmp -lwasi-emulated-*`, dazu `assets/wasi-runtime/stubs.c` (sauber fehlschlagende `dlopen`-Familie, wirkungsloses `pthread_atfork`).',
    "`-Wl,--wrap=lseek` routes `SEEK_END` through `fstat` and an absolute `SEEK_SET`. This keeps subsequent writes at the returned position with wasi-sdk 34's p3 libc, including negative end-relative offsets.":
        '`-Wl,--wrap=lseek` leitet `SEEK_END` über `fstat` und ein absolutes `SEEK_SET`. Das hält nachfolgende Schreibvorgänge mit der p3-libc von wasi-sdk 34 an der zurückgegebenen Position, einschließlich negativer Offsets relativ zum Ende.',
    'Extra flags per target: `targetSpecs[].specs.binary.wasiFlags`.':
        'Zusätzliche Flags pro Ziel: `targetSpecs[].specs.binary.wasiFlags`.',
};
