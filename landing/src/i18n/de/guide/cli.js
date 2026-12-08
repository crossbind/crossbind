// The guide's "CLI" page (src/guide/pages/cli.js) in German, keyed by its English.
export default {
    CLI: 'CLI',
    'Every crossbind command and its options.': 'Jeder crossbind-Befehl und seine Optionen.',
    'The `crossbind` command builds native code, builds and opens apps, and manages extensions, licenses, build containers and settings. Bundler plugins and React Native run `crossbind build` for you.':
        'Der Befehl `crossbind` baut nativen Code, baut und öffnet Apps und verwaltet Erweiterungen, Lizenzen, Build-Container und Einstellungen. Bundler-Plugins und React Native führen `crossbind build` für dich aus.',
    'Commands at a glance': 'Befehle im Überblick',
    Command: 'Befehl',
    Does: 'Funktion',
    'compiles the project': 'kompiliert das Projekt',
    'builds an app, opens it on the dev server, or makes the key pair for its updates':
        'baut eine App, öffnet sie auf dem Entwicklungsserver oder erzeugt das Schlüsselpaar für ihre Updates',
    'installs an extension and adds it to `crossbind.config.js`':
        'installiert eine Erweiterung und trägt sie in `crossbind.config.js` ein',
    'lists the licenses of the native dependencies': 'listet die Lizenzen der nativen Abhängigkeiten auf',
    'deletes the dependencies built from source': 'löscht die aus dem Quellcode gebauten Abhängigkeiten',
    'manages the toolchain containers': 'verwaltet die Toolchain-Container',
    'starts, removes or scaffolds build runners': 'startet, entfernt oder legt Build-Runner an',
    'checks this machine and the project for what a build needs':
        'prüft diesen Rechner und das Projekt auf das, was ein Build braucht',
    'your crossbind cloud account': 'dein Konto bei crossbind cloud',
    'the machine settings in `~/.crossbind/config.json`': 'die lokalen Einstellungen in `~/.crossbind/config.json`',
    'Run it from a package script or with `npx crossbind`. `doctor`, `login`, `logout`, `usage`, `account`, `config` and `--version` (`-V`) work anywhere; the other commands need a project in the current folder. `--help` after a command lists its options. Set `DEBUG=1` to see the whole error of a failure.':
        'Führe ihn aus einem Paketskript oder mit `npx crossbind` aus. `doctor`, `login`, `logout`, `usage`, `account`, `config` und `--version` (`-V`) funktionieren überall; die anderen Befehle brauchen ein Projekt im aktuellen Ordner. `--help` nach einem Befehl listet seine Optionen auf. Setze `DEBUG=1`, um bei einem Fehlschlag den vollständigen Fehler zu sehen.',
    build: 'build',
    "`wasm`, `wasi`, `android`, `ios`, `darwin`, `linux`, `linuxmusl`, `win32`, or `host` for this machine's desktop platform.":
        '`wasm`, `wasi`, `android`, `ios`, `darwin`, `linux`, `linuxmusl`, `win32` oder `host` für die Desktop-Plattform dieses Rechners.',
    '`wasm`, `wasi`, `android` and `ios`; desktop platforms build only when named':
        '`wasm`, `wasi`, `android` und `ios`; Desktop-Plattformen werden nur gebaut, wenn sie genannt sind',
    '`wasm32`, `wasm64`, `arm64-v8a`, `x86_64`, `iphoneos`, `iphonesimulator`, `arm64` or `x64`.':
        '`wasm32`, `wasm64`, `arm64-v8a`, `x86_64`, `iphoneos`, `iphonesimulator`, `arm64` oder `x64`.',
    'every arch but `wasm64`': 'jede Architektur außer `wasm64`',
    '`st` (single-threaded) or `mt` (multithreaded).': '`st` (ein Thread) oder `mt` (mehrere Threads).',
    both: 'beide',
    '`release` or `debug`.': '`release` oder `debug`.',
    'The binaries to make: `browser`, `edge`, `node`, `native`, `wasi`, `http` or `app`. See below.':
        'Die zu erzeugenden Binärdateien: `browser`, `edge`, `node`, `native`, `wasi`, `http` oder `app`. Siehe unten.',
    '`target.runtimeEnv` from `crossbind.config.js`; without it, only the archives':
        '`target.runtimeEnv` aus `crossbind.config.js`; ohne diesen Wert nur die Archive',
    'Builds `all` dependencies, or the ones named (comma-separated), from source into `.crossbind/deps/`. `CROSSBIND_REBUILD_DEPS` does the same.':
        'Baut alle Abhängigkeiten (`all`) oder die genannten (durch Kommas getrennt) aus dem Quellcode nach `.crossbind/deps/`. `CROSSBIND_REBUILD_DEPS` tut dasselbe.',
    'the prebuilt dependencies': 'die vorkompilierten Abhängigkeiten',
    "Also binds what the app's JavaScript imports into a `browser` module and writes `browser/imports.json`, for a page that resolves its imports itself, as the playground does. With a bundler, the plugin does this.":
        'Macht außerdem verfügbar, was das JavaScript der App importiert, in einem `browser`-Modul und schreibt `browser/imports.json`, für eine Seite, die ihre Importe selbst auflöst, wie es der Playground tut. Mit einem Bundler erledigt das das Plugin.',
    'a `browser` module binds only the headers in `paths.native`':
        'ein `browser`-Modul macht nur die Header-Dateien in `paths.native` verfügbar',
    'A list option takes commas or repeats: `-p darwin,linux` or `-p darwin -p linux`. Not every combination exists: `android`, `ios` and the desktop platforms build `mt` only, `wasi` and `edge` are single-threaded, and `ios` and `darwin` build only on a Mac (elsewhere they are skipped).':
        'Eine Listenoption nimmt Kommas oder Wiederholungen an: `-p darwin,linux` oder `-p darwin -p linux`. Nicht jede Kombination existiert: `android`, `ios` und die Desktop-Plattformen bauen nur `mt`, `wasi` und `edge` laufen mit einem Thread, und `ios` und `darwin` werden nur auf einem Mac gebaut (anderswo werden sie übersprungen).',
    'What `-e` makes on each platform:': 'Was `-e` auf jeder Plattform erzeugt:',
    'On `wasm`: `browser`, `edge` and `node` each make a module and its loader.':
        'Auf `wasm`: `browser`, `edge` und `node` erzeugen jeweils ein Modul und seinen Loader.',
    'On a desktop platform: `node` makes a Node-API addon, `native` an executable.':
        'Auf einer Desktop-Plattform: `node` erzeugt ein Node-API-Add-on, `native` eine ausführbare Datei.',
    'On `wasi`: `wasi` makes a command, `http` a wasi:http component.':
        'Auf `wasi`: `wasi` erzeugt einen Befehl, `http` eine wasi:http-Komponente.',
    'On any app platform: `app` makes the app without its page, which `app build` adds. That is the app itself on `darwin`, `linux` and `win32`, and an Xcode or Gradle project on `ios` and `android`.':
        'Auf jeder App-Plattform: `app` erzeugt die App ohne ihre Seite, die `app build` hinzufügt. Auf `darwin`, `linux` und `win32` ist das die App selbst, auf `ios` und `android` ein Xcode- oder Gradle-Projekt.',
    'Android and iOS take no other value: React Native links their archives.':
        'Android und iOS nehmen keinen anderen Wert an: React Native linkt ihre Archive.',
    'More in [Browser](/guide/browser/), [Node.js](/guide/node/) and [Executables](/guide/executables/).':
        'Mehr unter [Browser](/guide/browser/), [Node.js](/guide/node/) und [Ausführbare Dateien](/guide/executables/).',
    '**What it touches:**': '**Auswirkungen:**',
    'Each step runs in a container of the pinned toolchain image, or where [Remote builds](/guide/remote-builds/) sends it. `ios` and `darwin` compile with Xcode on the Mac.':
        'Jeder Schritt läuft in einem Container des festgelegten Toolchain-Images oder dort, wohin [Remote-Builds](/guide/remote-builds/) ihn schicken. `ios` und `darwin` kompilieren mit Xcode auf dem Mac.',
    'It writes the cache in `.crossbind/`, the output folder (`paths.output`, by default `.crossbind/build`) and shared caches in `~/.crossbind/cache/`, which can be deleted whenever no build runs; a `DOCKER_EXEC` container is made again after.':
        'Er schreibt den Cache in `.crossbind/`, den Ausgabeordner (`paths.output`, standardmäßig `.crossbind/build`) und gemeinsame Caches in `~/.crossbind/cache/`, die sich löschen lassen, solange kein Build läuft; ein `DOCKER_EXEC`-Container wird danach neu erstellt.',
    'A project with Conan packages or crates gets `conan.lock` and `crossbind.cargo.lock` next to its config.':
        'Ein Projekt mit Conan-Paketen oder Crates bekommt `conan.lock` und `crossbind.cargo.lock` neben seiner Konfiguration.',
    'It downloads the crates, Conan packages and sources a build needs.':
        'Er lädt die Crates, Conan-Pakete und Quellen herunter, die ein Build braucht.',
    app: 'app',
    'Opens the app on the dev server. Editing the page reloads it; editing native code rebuilds the host and opens the app again.':
        'Öffnet die App auf dem Entwicklungsserver. Eine Änderung an der Seite lädt sie neu; eine Änderung am nativen Code baut den Host neu und öffnet die App erneut.',
    'Opens an iOS app on the connected iPhone or iPad, or the one named, instead of the Simulator.':
        'Öffnet eine iOS-App auf dem verbundenen iPhone oder iPad, oder dem genannten, statt im Simulator.',
    'Builds the page and the host and writes the app to `dist/`.':
        'Baut die Seite und den Host und schreibt die App nach `dist/`.',
    "Says which keys sign the app and where each is kept. `app key upload` makes this machine's upload key for Google Play; `app key updater` prints a new key pair for a desktop app's updates: the public key for `updater({ publicKey })`, the private key for `CROSSBIND_UPDATER_PRIVATE_KEY` where the app is built.":
        'Zeigt, welche Schlüssel die App signieren und wo jeder aufbewahrt wird. `app key upload` erzeugt den Uploadschlüssel dieses Rechners für Google Play; `app key updater` gibt ein neues Schlüsselpaar für die Updates einer Desktop-App aus: den öffentlichen Schlüssel für `updater({ publicKey })`, den privaten Schlüssel für `CROSSBIND_UPDATER_PRIVATE_KEY` dort, wo die App gebaut wird.',
    "`app` runs the project's tool, with `crossbind()` in its config: Vite, Rsbuild, Rspack, webpack, Next.js, Rollup or Rolldown, or the command `app({ build })` names in `crossbind.config.js`, as an esbuild or Bun script. `-p` is `macos`, `linux`, `windows`, `ios` or `android`; without it, crossbind takes `CROSSBIND_APP_PLATFORM`, else this machine's desktop platform. The tool's own options, such as `--port` or `--mode`, pass through to it.":
        '`app` führt das Tool des Projekts aus, mit `crossbind()` in dessen Konfiguration: Vite, Rsbuild, Rspack, webpack, Next.js, Rollup oder Rolldown oder den Befehl, den `app({ build })` in `crossbind.config.js` nennt, etwa ein esbuild- oder Bun-Skript. `-p` ist `macos`, `linux`, `windows`, `ios` oder `android`; ohne diese Option nimmt crossbind `CROSSBIND_APP_PLATFORM`, sonst die Desktop-Plattform dieses Rechners. Die eigenen Optionen des Tools, etwa `--port` oder `--mode`, werden an es weitergereicht.',
    "What each platform's build writes is listed in [Apps](/guide/apps/#develop). `app build -p android` signs with this machine's debug key, or with the upload key `CROSSBIND_ANDROID_KEYSTORE`, `CROSSBIND_ANDROID_KEY_ALIAS` and `CROSSBIND_ANDROID_KEYSTORE_PASSWORD` name, and then also writes `dist/<name>-android.aab`, the bundle Google Play takes.":
        'Was der Build jeder Plattform schreibt, steht unter [Apps](/guide/apps/#develop). `app build -p android` signiert mit dem Debug-Schlüssel dieses Rechners oder mit dem Uploadschlüssel, den `CROSSBIND_ANDROID_KEYSTORE`, `CROSSBIND_ANDROID_KEY_ALIAS` und `CROSSBIND_ANDROID_KEYSTORE_PASSWORD` nennen, und schreibt dann auch `dist/<name>-android.aab`, das Bundle, das Google Play annimmt.',
    "**What it touches:** Linux, Windows and Android apps build in the pinned Docker images, so they need `RUNNER=DOCKER_RUN` or `DOCKER_EXEC`. Android's Gradle caches stay in `~/.crossbind/cache/android/` and its debug key in `~/.crossbind/android/`. An Android app opens through this machine's `adb`, which crossbind does not install. With `--device`, Xcode signs the app for its team with an account Xcode is signed in to, and registers the device with that team.":
        '**Auswirkungen:** Apps für Linux, Windows und Android werden in den festgelegten Docker-Images gebaut, daher brauchen sie `RUNNER=DOCKER_RUN` oder `DOCKER_EXEC`. Die Gradle-Caches von Android bleiben in `~/.crossbind/cache/android/` und sein Debug-Schlüssel in `~/.crossbind/android/`. Eine Android-App öffnet sich über das `adb` dieses Rechners, das crossbind nicht installiert. Mit `--device` signiert Xcode die App für ihr Team mit einem Konto, bei dem Xcode angemeldet ist, und registriert das Gerät bei diesem Team.',
    add: 'add',
    "Installs an extension package (a name, `name@version` or a path) with your project's package manager and adds it to `extensions` in `crossbind.config.js`. A library comes with its packages for the platforms the project builds, or those `-p` names. Running it again for the same package changes nothing. On Windows, the name or path cannot hold spaces, quotes or other characters the shell reads.":
        'Installiert ein Erweiterungspaket (einen Namen, `name@version` oder einen Pfad) mit dem Paketmanager Ihres Projekts und fügt es zu `extensions` in `crossbind.config.js` hinzu. Eine Bibliothek kommt mit ihren Paketen für die Plattformen, die das Projekt baut, oder die `-p` nennt. Ein erneuter Aufruf für dasselbe Paket ändert nichts. Unter Windows darf der Name oder Pfad keine Leerzeichen, Anführungszeichen oder anderen Zeichen enthalten, die die Shell liest.',
    licenses: 'licenses',
    'Prints each bundled native dependency with its SPDX license, native version and source URL, and marks the copyleft ones with `!`. It writes a file only when an option asks for one.':
        'Gibt jede gebündelte native Abhängigkeit mit ihrer SPDX-Lizenz, nativen Version und Quell-URL aus und markiert die Copyleft-Lizenzen mit `!`. Eine Datei schreibt er nur, wenn eine Option sie verlangt.',
    'Writes a third-party notices file in Markdown.':
        'Schreibt eine Datei mit Lizenzhinweisen von Drittanbietern in Markdown.',
    'Writes a CycloneDX SBOM.': 'Schreibt eine CycloneDX-SBOM.',
    "`sbom.cdx.json`, or the path in the package's `crossbind.provenance.sbom`":
        '`sbom.cdx.json` oder der Pfad in `crossbind.provenance.sbom` des Pakets',
    'Writes the list with each license text.': 'Schreibt die Liste mit jedem Lizenztext.',
    "Exits non-zero when a license field is missing or not valid SPDX. With `-e`, also when the binary lacks a notice that a bundled runtime's license asks for.":
        'Endet mit einem Exit-Code ungleich null, wenn ein Lizenzfeld fehlt oder kein gültiges SPDX ist. Mit `-e` auch, wenn der Binärdatei ein Hinweis fehlt, den die Lizenz einer gebündelten Laufzeit verlangt.',
    "Adds what that platform's binary links statically beyond the package graph: vendored copies and the toolchain runtime.":
        'Fügt hinzu, was die Binärdatei dieser Plattform über den Paketgraphen hinaus statisch linkt: mitgelieferte Kopien und die Laufzeit der Toolchain.',
    'Adds the crossbind runtime that an addon for `--platform` compiles in; without `--platform`, the one its loader bundles.':
        'Fügt die crossbind-Laufzeit hinzu, die ein Add-on für `--platform` einkompiliert; ohne `--platform` die, die sein Loader bündelt.',
    "Adds what an app carries beside its packages: crossbind's runtime, Hermes, JSI's `jsi.cpp` and webview/webview, for the app `--platform` names.":
        'Fügt hinzu, was eine App neben ihren Paketen mitbringt: die Laufzeit von crossbind, Hermes, `jsi.cpp` von JSI und webview/webview, für die App, die `--platform` nennt.',
    "Adds musl's libc, which a static musl executable links.":
        'Fügt die libc von musl hinzu, die eine statische ausführbare Datei mit musl linkt.',
    "With `-e node`: writes a Node-API package's `LICENSE`, `sbom.cdx.json` and the license field of its `package.json`.":
        'Mit `-e node`: schreibt `LICENSE`, `sbom.cdx.json` und das Lizenzfeld in `package.json` eines Node-API-Pakets.',
    'clean-deps': 'clean-deps',
    '`crossbind clean-deps [names...]` deletes the dependencies `--rebuild-deps` built from source (`.crossbind/deps/`), or only the ones named. The next build uses their prebuilt archives again.':
        '`crossbind clean-deps [names...]` löscht die Abhängigkeiten, die `--rebuild-deps` aus dem Quellcode gebaut hat (`.crossbind/deps/`), oder nur die genannten. Der nächste Build nutzt wieder ihre vorkompilierten Archive.',
    docker: 'docker',
    'One container per toolchain image and project. `[image]` is `web` (the default), `android`, `android-app`, `linux` or `windows`.':
        'Ein Container je Toolchain-Image und Projekt. `[image]` ist `web` (der Standard), `android`, `android-app`, `linux` oder `windows`.',
    'creates the long-lived container that `RUNNER=DOCKER_EXEC` runs steps in':
        'erstellt den langlebigen Container, in dem `RUNNER=DOCKER_EXEC` Schritte ausführt',
    'starts it': 'startet ihn',
    'stops it': 'stoppt ihn',
    'removes it': 'entfernt ihn',
    'runs one program in the web image as a build step would, in `.crossbind/build`':
        'führt ein Programm im Web-Image so aus, wie es ein Build-Schritt täte, in `.crossbind/build`',
    'The default, `RUNNER=DOCKER_RUN`, needs none of these: it starts a fresh container of the pinned image for every step.':
        'Der Standard, `RUNNER=DOCKER_RUN`, braucht nichts davon: Er startet für jeden Schritt einen neuen Container des festgelegten Images.',
    runner: 'runner',
    'Starts `crossbind-local-runner-<role>` in the local Docker and prints the commands that point builds at it.':
        'Startet `crossbind-local-runner-<role>` im lokalen Docker und gibt die Befehle aus, die Builds dorthin lenken.',
    'Stops and removes that container.': 'Stoppt und entfernt diesen Container.',
    'Writes a deploy folder for `fly`, `cloudflare`, `cloudrun` or `azure` and prints its steps with a new token. It starts nothing.':
        'Schreibt einen Ordner für die Bereitstellung auf `fly`, `cloudflare`, `cloudrun` oder `azure` und gibt seine Schritte mit einem neuen Token aus. Gestartet wird nichts.',
    'Their options:': 'Ihre Optionen:',
    'The toolchain the runner has: `web`, `android`, `linux` or `windows`. Every runner command takes it.':
        'Die Toolchain des Runners: `web`, `android`, `linux` oder `windows`. Jeder Runner-Befehl nimmt sie an.',
    '`start`: the port it listens on.': '`start`: der Port, auf dem er lauscht.',
    '8787 to 8790, by role': '8787 bis 8790, je nach Rolle',
    '`start`: the address it listens on.': '`start`: die Adresse, auf der er lauscht.',
    '`start`: the token builds send to it.': '`start`: das Token, das Builds an ihn senden.',
    '`$CROSSBIND_RUNNER_TOKEN`, else a new one': '`$CROSSBIND_RUNNER_TOKEN`, sonst ein neues',
    '`init`: the folder to write.': '`init`: der Ordner, der geschrieben wird.',
    '`init` for `cloudflare` only: 1 to 4 vCPUs.': '`init` nur für `cloudflare`: 1 bis 4 vCPUs.',
    'How builds use a runner: [Remote builds](/guide/remote-builds/#own-runner).':
        'Wie Builds einen Runner nutzen: [Remote-Builds](/guide/remote-builds/#own-runner).',
    doctor: 'doctor',
    "Checks this machine and the project in the current folder for what crossbind's builds need: Node; Docker, or the runners of `RUNNER=REMOTE`; on a Mac, Xcode, CMake and `@crossbind/bridge-tools`; whether the project's config and extensions load; and for an app, its tool, `adb` and what each installer needs. An extension can add checks of its own, as `@crossbind/extension-conan` checks the `conan` on the `PATH`.":
        'Prüft, ob dieser Rechner und das Projekt im aktuellen Ordner haben, was die Builds von crossbind brauchen: Node; Docker oder die Runner von `RUNNER=REMOTE`; auf einem Mac Xcode, CMake und `@crossbind/bridge-tools`; ob sich die Konfiguration und die Erweiterungen des Projekts laden lassen; und bei einer App ihr Tool, `adb` und was jeder Installer braucht. Eine Erweiterung kann eigene Prüfungen hinzufügen; so prüft `@crossbind/extension-conan` das `conan` im `PATH`.',
    'Each check prints a line: `✓` when it passes, `!` for a warning, which stops some builds, or `✗` for a problem, which stops a build, with what to do about it. It exits 1 on a problem. It asks nothing and changes nothing, so CI can run it too; outside a project it checks the machine alone. For the stores and the keys that sign the app, run `crossbind app store` and `crossbind app key`.':
        'Jede Prüfung gibt eine Zeile aus: `✓`, wenn sie bestanden ist, `!` für eine Warnung, an der manche Builds scheitern, oder `✗` für ein Problem, an dem ein Build scheitert, jeweils mit dem, was zu tun ist. Bei einem Problem endet der Befehl mit dem Exit-Code 1. Er fragt nichts und ändert nichts, daher läuft er auch in CI; außerhalb eines Projekts prüft er nur den Rechner. Für die Stores und die Schlüssel, die die App signieren, führe `crossbind app store` und `crossbind app key` aus.',
    'login, logout, usage, account': 'login, logout, usage, account',
    'Signs in to crossbind cloud: enter the printed code on crossbind.dev/device, signed in there with Apple, Google or GitHub, then type the number the page shows, so it needs a terminal. The token is kept in `~/.crossbind/credentials.json`.':
        'Meldet sich bei crossbind cloud an: Gib den ausgegebenen Code auf crossbind.dev/device ein, dort mit Apple, Google oder GitHub angemeldet, und tippe dann die Zahl ein, die die Seite zeigt; daher braucht der Befehl ein Terminal. Das Token wird in `~/.crossbind/credentials.json` aufbewahrt.',
    "Forgets and revokes this machine's token. `--all` revokes the tokens of every machine signed in to the account.":
        'Vergisst und widerruft das Token dieses Rechners. `--all` widerruft die Tokens aller Rechner, die bei dem Konto angemeldet sind.',
    "This month's cloud build time by image and what is left, and today's playground compiles left.":
        'Die Cloud-Build-Zeit dieses Monats nach Image und was noch übrig ist sowie die heute verbleibenden Kompilierungen im Playground.',
    'Deletes the account and signs out every machine. Without `--yes` it deletes nothing.':
        'Löscht das Konto und meldet jeden Rechner ab. Ohne `--yes` löscht er nichts.',
    'They talk to `CLOUD_URL`: `https://api.crossbind.dev` unless `~/.crossbind/config.json` or `CROSSBIND_CLOUD_URL` names another. Limits, and what the cloud keeps: [Remote builds](/guide/remote-builds/#cloud).':
        'Sie sprechen mit `CLOUD_URL`: `https://api.crossbind.dev`, sofern `~/.crossbind/config.json` oder `CROSSBIND_CLOUD_URL` keine andere nennt. Grenzen und was die Cloud speichert: [Remote-Builds](/guide/remote-builds/#cloud).',
    config: 'config',
    'Prints the value and default of `<key>` and of every key whose name contains it.':
        'Gibt den Wert und den Standard von `<key>` und von jedem Schlüssel aus, dessen Name ihn enthält.',
    'Sets a key in `~/.crossbind/config.json`. An unknown key is refused.':
        'Setzt einen Schlüssel in `~/.crossbind/config.json`. Ein unbekannter Schlüssel wird abgelehnt.',
    'Removes a key, so its default applies again.': 'Entfernt einen Schlüssel, sodass wieder sein Standard gilt.',
    "Prints the machine settings (`system`, the default). `all` adds the project's resolved configuration and `project` prints only that, so both need a project.":
        'Gibt die lokalen Einstellungen aus (`system`, der Standard). `all` fügt die aufgelöste Konfiguration des Projekts hinzu, und `project` gibt nur diese aus; beide brauchen daher ein Projekt.',
    'Lists every key with its description and default.':
        'Listet jeden Schlüssel mit seiner Beschreibung und seinem Standard auf.',
    'The keys:': 'Die Schlüssel:',
    'Where toolchain steps run: `DOCKER_RUN`, `DOCKER_EXEC`, `LOCAL` or `REMOTE`. Environment: `CROSSBIND_RUNNER`.':
        'Wo Toolchain-Schritte laufen: `DOCKER_RUN`, `DOCKER_EXEC`, `LOCAL` oder `REMOTE`. Umgebungsvariable: `CROSSBIND_RUNNER`.',
    'Runner addresses for `RUNNER=REMOTE`. Environment: the same names with a `CROSSBIND_` prefix.':
        'Runner-Adressen für `RUNNER=REMOTE`. Umgebungsvariablen: dieselben Namen mit dem Präfix `CROSSBIND_`.',
    'The crossbind cloud of the account commands and cloud builds. Environment: `CROSSBIND_CLOUD_URL`.':
        'Die crossbind cloud der Kontobefehle und Cloud-Builds. Umgebungsvariable: `CROSSBIND_CLOUD_URL`.',
    'The Xcode development team iOS builds sign with.':
        'Das Xcode-Entwicklungsteam, mit dem iOS-Builds signiert werden.',
    'A local wasi-sdk, 34 or later, for WASI builds under `RUNNER=LOCAL`. Environment: `CROSSBIND_WASI_SDK_PATH`.':
        'Ein lokales wasi-sdk ab Version 34 für WASI-Builds unter `RUNNER=LOCAL`. Umgebungsvariable: `CROSSBIND_WASI_SDK_PATH`.',
    'A registry prefix to pull the pinned images from; the release digest stays. Environment: `CROSSBIND_REGISTRY_MIRROR`.':
        'Ein Registry-Präfix, von dem die festgelegten Images geladen werden; der Digest der Version bleibt. Umgebungsvariable: `CROSSBIND_REGISTRY_MIRROR`.',
    'An image to use instead of the pinned one. Without the release digest, builds are no longer reproducible. Environment: `CROSSBIND_IMAGE_WEB` and the like.':
        'Ein Image, das statt des festgelegten genutzt wird. Ohne den Digest der Version sind Builds nicht mehr reproduzierbar. Umgebungsvariable: `CROSSBIND_IMAGE_WEB` und ähnliche.',
    'Runner tokens are not keys: `CROSSBIND_TOKEN` and `CROSSBIND_TOKEN_<IMAGE>` come only from the environment.':
        'Runner-Tokens sind keine Schlüssel: `CROSSBIND_TOKEN` und `CROSSBIND_TOKEN_<IMAGE>` kommen nur aus der Umgebung.',
    'npm create crossbind': 'npm create crossbind',
    'A separate package, `create-crossbind`, scaffolds a project from a template. It asks for a name, a folder and a template, and arguments answer in order: `<dir> <group> <framework|variant> [<variant>]`. The groups are Web, Mobile, Desktop, Backend, Cloud, Native, Library and Extension; `-- --help` lists every template. It writes the folder and prints the next steps; it installs nothing.':
        'Ein eigenes Paket, `create-crossbind`, legt ein Projekt aus einer Vorlage an. Es fragt nach einem Namen, einem Ordner und einer Vorlage, und Argumente antworten der Reihe nach: `<dir> <group> <framework|variant> [<variant>]`. Die Gruppen sind Web, Mobile, Desktop, Backend, Cloud, Native, Library und Extension; `-- --help` listet jede Vorlage auf. Es schreibt den Ordner und gibt die nächsten Schritte aus; es installiert nichts.',
};
