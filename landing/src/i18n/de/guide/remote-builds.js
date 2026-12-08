// The guide's "Remote builds" page (src/guide/pages/remote-builds.js) in German, keyed by its English.
export default {
    'Remote builds': 'Remote-Builds',
    'Run the toolchain steps on crossbind cloud or on a runner of your own instead of the local Docker.':
        'Führe die Toolchain-Schritte in crossbind cloud oder auf einem eigenen Runner aus statt im lokalen Docker.',
    'Each toolchain step of a build (compile, link, bindings, cargo, Conan) normally runs in a pinned Docker image on your machine. With `RUNNER=REMOTE` those steps run on a runner instead, crossbind cloud or one of your own, and your machine needs no Docker.':
        'Jeder Toolchain-Schritt eines Builds (Kompilieren, Linken, Bindings, cargo, Conan) läuft normalerweise in einem festgelegten Docker-Image auf deinem Rechner. Mit `RUNNER=REMOTE` laufen diese Schritte stattdessen auf einem Runner, in crossbind cloud oder auf einem eigenen, und dein Rechner braucht kein Docker.',
    'When it helps': 'Wann es hilft',
    '**A machine without Docker.** The build runs as usual; only its toolchain steps run elsewhere.':
        '**Ein Rechner ohne Docker.** Der Build läuft wie gewohnt; nur seine Toolchain-Schritte laufen woanders.',
    '**One build machine for several people.** `crossbind runner start --host 0.0.0.0` serves the other machines on a network you trust.':
        '**Ein Build-Rechner für mehrere Personen.** `crossbind runner start --host 0.0.0.0` bedient die anderen Rechner in einem Netzwerk, dem du vertraust.',
    '**CI.** Environment variables choose the runner per job, with nothing written to `~/.crossbind/config.json`.':
        '**CI.** Umgebungsvariablen wählen den Runner je Job, ohne dass etwas in `~/.crossbind/config.json` geschrieben wird.',
    'iOS and macOS builds still compile with Xcode on the Mac under every runner; only their bridge steps go to the web runner. Your JavaScript never leaves the machine.':
        'iOS- und macOS-Builds kompilieren bei jedem Runner weiterhin mit Xcode auf dem Mac; nur ihre Bridge-Schritte gehen an den Web-Runner. Dein JavaScript verlässt den Rechner nie.',
    'Apps for Android, Linux and Windows are the exception: `crossbind app` builds them only in the local Docker, under `RUNNER=DOCKER_RUN` or `DOCKER_EXEC`.':
        'Apps für Android, Linux und Windows sind die Ausnahme: `crossbind app` baut sie nur im lokalen Docker, unter `RUNNER=DOCKER_RUN` oder `DOCKER_EXEC`.',
    'crossbind cloud': 'crossbind cloud',
    'Sign in with Apple, Google or GitHub, and every toolchain image (web, android, linux and windows) builds on crossbind cloud:':
        'Melde dich mit Apple, Google oder GitHub an, und jedes Toolchain-Image (web, android, linux und windows) baut in crossbind cloud:',
    "`crossbind login` shows a code to enter on crossbind cloud's device page, [crossbind.dev/device](https://crossbind.dev/device/), where you sign in with Apple, Google or GitHub. Once you approve the code, the page shows a number to type at the terminal, which gets one try, so `crossbind login` needs a terminal. None of them is asked for a permission, and a GitHub account younger than 30 days signs in as a new account, with no build minutes until it is 30 days old. The token is kept in `~/.crossbind/credentials.json`, readable only by you, and stops working after 90 days unused. The cloud is used only while no runner address is set: setting one, for any image, keeps every image off the cloud.":
        '`crossbind login` zeigt einen Code, den du auf der Geräteseite von crossbind cloud, [crossbind.dev/device](https://crossbind.dev/device/), eingibst, wo du dich mit Apple, Google oder GitHub anmeldest. Sobald du den Code bestätigst, zeigt die Seite eine Zahl, die du im Terminal eintippst und für die es nur einen Versuch gibt, daher braucht `crossbind login` ein Terminal. Keiner von ihnen wird um eine Berechtigung gebeten, und ein GitHub-Konto, das jünger als 30 Tage ist, meldet sich als neues Konto an, ohne Build-Minuten, bis es 30 Tage alt ist. Das Token liegt in `~/.crossbind/credentials.json`, nur für dich lesbar, und hört nach 90 Tagen ohne Nutzung auf zu funktionieren. Die Cloud wird nur genutzt, solange keine Runner-Adresse gesetzt ist: Ist eine gesetzt, für welches Image auch immer, bleibt jedes Image der Cloud fern.',
    "**Time.** 60 build minutes a month per account, counted from a build's first step until a minute after its last. They reset on the 1st (UTC); `crossbind usage` shows them by image. An account made by signing in with Apple or Google gets them 30 days after it was made, or as soon as it links a GitHub account on its page.":
        '**Zeit.** 60 Build-Minuten pro Monat und Konto, gezählt vom ersten Schritt eines Builds bis eine Minute nach seinem letzten. Sie werden am 1. (UTC) zurückgesetzt; `crossbind usage` zeigt sie je Image. Ein Konto, das durch die Anmeldung mit Apple oder Google entstanden ist, bekommt sie 30 Tage nach seiner Erstellung oder sobald es auf seiner Seite ein GitHub-Konto verknüpft.',
    "**Shared caps.** Everyone's build time together is capped per day and per month. When your minutes or a cap run out, steps stop with a message; `CROSSBIND_RUNNER=DOCKER_RUN` builds in the local Docker instead.":
        '**Gemeinsame Obergrenzen.** Die Build-Zeit aller zusammen ist pro Tag und pro Monat begrenzt. Wenn deine Minuten oder eine Obergrenze aufgebraucht sind, stoppen Schritte mit einer Meldung; `CROSSBIND_RUNNER=DOCKER_RUN` baut stattdessen im lokalen Docker.',
    '**Isolation.** Each account gets a microVM of its own per image, stopped and wiped a minute after its last step.':
        '**Isolierung.** Jedes Konto bekommt je Image eine eigene microVM, die eine Minute nach seinem letzten Schritt gestoppt und gelöscht wird.',
    '**Network.** A cloud runner downloads from crates.io, ConanCenter and GitHub and reaches nothing else, so a Conan recipe whose sources live on another host, or a step that uploads, fails there.':
        '**Netzwerk.** Ein Cloud-Runner lädt von crates.io, ConanCenter und GitHub herunter und erreicht sonst nichts, daher schlägt dort ein Conan-Rezept fehl, dessen Quellcode auf einem anderen Server liegt, ebenso ein Schritt, der etwas hochlädt.',
    '**Versions.** The cloud runs the toolchain images of the current crossbind release; a crossbind that pins other images stops with `toolchain mismatch` until you upgrade.':
        '**Versionen.** Die Cloud führt die Toolchain-Images der aktuellen crossbind-Version aus; ein crossbind, das andere Images festlegt, stoppt mit `toolchain mismatch`, bis du aktualisierst.',
    "The cloud keeps your GitHub id and name, or Apple's or Google's id for you, when you signed in, your tokens' hashes and how long your runners were up: no email, and none of your sources once a runner stops. `crossbind logout` revokes this machine's token (`--all` every machine's), and `crossbind account delete --yes` deletes the account; see [Privacy](/privacy/).":
        'Die Cloud speichert deine GitHub-ID und deinen Namen oder die ID, die Apple oder Google für dich vergibt, wann du dich angemeldet hast, die Hashes deiner Tokens und wie lange deine Runner liefen: keine E-Mail-Adresse und nichts von deinem Quellcode, sobald ein Runner stoppt. `crossbind logout` widerruft das Token dieses Rechners (`--all` das aller Rechner), und `crossbind account delete --yes` löscht das Konto; siehe [Datenschutz](/privacy/).',
    'A runner of your own': 'Ein eigener Runner',
    'A runner is the toolchain image your crossbind pins, plus a small server that ships inside the CLI. Start one in the local Docker to try it, or to build for other machines:':
        'Ein Runner ist das Toolchain-Image, das dein crossbind festlegt, plus ein kleiner Server, der in der CLI mitgeliefert wird. Starte einen im lokalen Docker, um es auszuprobieren oder um für andere Rechner zu bauen:',
    '`runner start` prints the next three commands, with its token. It listens on `127.0.0.1`; `--host 0.0.0.0` opens it to other machines over plain HTTP, so keep it on a network you trust or put TLS in front of it. `--role android`, `linux` or `windows` starts the other images, on ports 8788 to 8790; `runner delete` removes a runner.':
        '`runner start` gibt die nächsten drei Befehle mit seinem Token aus. Er lauscht auf `127.0.0.1`; `--host 0.0.0.0` öffnet ihn für andere Rechner über einfaches HTTP, daher halte ihn in einem Netzwerk, dem du vertraust, oder setze TLS davor. `--role android`, `linux` oder `windows` startet die anderen Images, auf den Ports 8788 bis 8790; `runner delete` entfernt einen Runner.',
    'To run one elsewhere, `crossbind runner init <platform>` writes a deploy folder and prints its steps with a new token:':
        'Um einen woanders zu betreiben, schreibt `crossbind runner init <platform>` einen Ordner für die Bereitstellung und gibt seine Schritte mit einem neuen Token aus:',
    'Writes `Dockerfile` and `fly.toml`. One `performance-4x` machine with 16 GB, stopped when idle.':
        'Schreibt `Dockerfile` und `fly.toml`. Eine `performance-4x`-Maschine mit 16 GB, gestoppt, wenn sie nichts zu tun hat.',
    'Writes `Dockerfile`, `wrangler.jsonc` and `src/worker.js`. A `standard-4` container, or 1 to 4 vCPUs with `--vcpu`; it sleeps a minute after the last step.':
        'Schreibt `Dockerfile`, `wrangler.jsonc` und `src/worker.js`. Ein `standard-4`-Container oder 1 bis 4 vCPUs mit `--vcpu`; er schläft eine Minute nach dem letzten Schritt ein.',
    'Writes `env.yaml`. 4 vCPU and 8 GiB, one instance, scaled to zero when idle.':
        'Schreibt `env.yaml`. 4 vCPUs und 8 GiB, eine Instanz, auf null skaliert, wenn sie nichts zu tun hat.',
    'Writes `containerapp.yaml`. 4 vCPU and 8 GiB, one replica, scaled to zero about five minutes after the last request; it wakes slower than the others.':
        'Schreibt `containerapp.yaml`. 4 vCPUs und 8 GiB, ein Replikat, etwa fünf Minuten nach der letzten Anfrage auf null skaliert; es wacht langsamer auf als die anderen.',
    'Only the Cloudflare deploy needs the local Docker: `wrangler deploy` builds the image there. Fly, Cloud Run and Azure start a machine for any request, even one without the token, so keep the address private; the Cloudflare Worker refuses such a request before the container wakes.':
        'Nur die Bereitstellung bei Cloudflare braucht das lokale Docker: `wrangler deploy` baut das Image dort. Fly, Cloud Run und Azure starten bei jeder Anfrage eine Maschine, auch bei einer ohne Token, daher halte die Adresse privat; der Cloudflare Worker lehnt eine solche Anfrage ab, bevor der Container aufwacht.',
    'How a build picks its runner': 'Wie ein Build seinen Runner wählt',
    '`RUNNER` in `~/.crossbind/config.json` decides where every toolchain step runs, and the `CROSSBIND_RUNNER` environment variable overrides it for one shell or CI job. `crossbind.config.js` has no runner setting; a project that should always build remotely sets the variables in the script that runs the build.':
        '`RUNNER` in `~/.crossbind/config.json` entscheidet, wo jeder Toolchain-Schritt läuft, und die Umgebungsvariable `CROSSBIND_RUNNER` überschreibt das für eine Shell oder einen CI-Job. `crossbind.config.js` hat keine Runner-Einstellung; ein Projekt, das immer remote bauen soll, setzt die Variablen in dem Skript, das den Build ausführt.',
    'The default: a fresh container of the pinned image for each step.':
        'Der Standard: ein frischer Container des festgelegten Images für jeden Schritt.',
    'In the long-lived container `crossbind docker create` made.':
        'In dem langlebigen Container, den `crossbind docker create` erstellt hat.',
    'With the toolchain installed on the machine.': 'Mit der Toolchain, die auf dem Rechner installiert ist.',
    "On a runner: the image's own address, else the shared one; with no address set at all, crossbind cloud.":
        'Auf einem Runner: die eigene Adresse des Images, sonst die gemeinsame; ist gar keine Adresse gesetzt, crossbind cloud.',
    "Under `REMOTE` each toolchain image has its own address: a key of `~/.crossbind/config.json`, overridden by the environment variable of the same name with a `CROSSBIND_` prefix (`CROSSBIND_REMOTE_URL_WEB`). Tokens are secrets and never live in the file: each comes only from the variable paired with its address, so one image's token never reaches another image's runner.":
        'Unter `REMOTE` hat jedes Toolchain-Image eine eigene Adresse: einen Schlüssel in `~/.crossbind/config.json`, überschrieben von der gleichnamigen Umgebungsvariable mit dem Präfix `CROSSBIND_` (`CROSSBIND_REMOTE_URL_WEB`). Tokens sind Secrets und stehen nie in der Datei: Jedes kommt nur aus der Variable, die zu seiner Adresse gehört, daher erreicht das Token eines Images nie den Runner eines anderen.',
    Address: 'Adresse',
    Token: 'Token',
    'Steps it takes': 'Schritte, die er übernimmt',
    'wasm and wasi builds, and the bridge steps of every platform but android':
        'wasm- und wasi-Builds sowie die Bridge-Schritte jeder Plattform außer android',
    'android builds and their bridge steps': 'android-Builds und ihre Bridge-Schritte',
    'linux and linuxmusl builds': 'linux- und linuxmusl-Builds',
    'win32 builds': 'win32-Builds',
    'every image without an address of its own': 'jedes Image ohne eigene Adresse',
    'A step whose image has no address stops before anything is sent; it never falls back to the local Docker or to the cloud.':
        'Ein Schritt, dessen Image keine Adresse hat, stoppt, bevor etwas gesendet wird; er weicht nie auf das lokale Docker oder die Cloud aus.',
    'A desktop build takes its bridges from the web image, so `-p linux` needs a web runner and a linux runner.':
        'Ein Desktop-Build nimmt seine Bridges aus dem Web-Image, daher braucht `-p linux` einen Web-Runner und einen Linux-Runner.',
    'Once per image, the build prints which runner its steps go to and which settings chose it.':
        'Einmal je Image gibt der Build aus, an welchen Runner seine Schritte gehen und welche Einstellungen ihn gewählt haben.',
    'For a single build, the environment does the same without touching `~/.crossbind/config.json`:':
        'Für einen einzelnen Build erledigt die Umgebung dasselbe, ohne `~/.crossbind/config.json` anzufassen:',
    'What travels': 'Was übertragen wird',
    'Each step is its own request, made only when the build runs that step; a step skipped because nothing changed sends nothing.':
        'Jeder Schritt ist eine eigene Anfrage, die nur gestellt wird, wenn der Build diesen Schritt ausführt; ein Schritt, der übersprungen wird, weil sich nichts geändert hat, sendet nichts.',
    "**Up:** the folders the step reads under `paths.base`: native sources and headers, the `.crossbind` cache, the output folder, the dependencies' prebuilt and header folders, crossbind's assets, and any file the command line names. JavaScript and TypeScript files, `.env` and `.env.*`, `.npmrc`, `.yarnrc`, `.yarnrc.yml`, `.netrc`, `node_modules` and `.git` never leave.":
        '**Hin:** die Ordner, die der Schritt unter `paths.base` liest: nativer Quellcode und Header-Dateien, der Cache `.crossbind`, der Ausgabeordner, die Ordner mit vorkompilierten Bibliotheken und Header-Dateien der Abhängigkeiten, die Assets von crossbind und jede Datei, die die Befehlszeile nennt. JavaScript- und TypeScript-Dateien, `.env` und `.env.*`, `.npmrc`, `.yarnrc`, `.yarnrc.yml`, `.netrc`, `node_modules` und `.git` verlassen den Rechner nie.',
    '**Once:** the runner keeps files by their hash and asks only for what it lacks, so an unchanged file never travels twice, and a cut-off upload resumes.':
        '**Einmal:** Der Runner speichert Dateien über ihren Hash und fragt nur nach dem, was ihm fehlt, daher wird eine unveränderte Datei nie zweimal übertragen, und ein abgebrochener Upload wird fortgesetzt.',
    '**Down:** what the step created or changed in the cache and output folders, checked by hash; files it deleted are deleted locally too. Cargo `target` folders stay on the runner; only the release static libraries come back.':
        '**Zurück:** was der Schritt in den Cache- und Ausgabeordnern erstellt oder geändert hat, über den Hash geprüft; Dateien, die er gelöscht hat, werden auch lokal gelöscht. Cargo-Ordner `target` bleiben auf dem Runner; nur die statischen Release-Bibliotheken kommen zurück.',
    'Versions, security and limits': 'Versionen, Sicherheit und Grenzen',
    'A runner serves the toolchain of the crossbind that started or generated it. After upgrading crossbind, run `runner delete` and `runner start` again, or rerun `runner init` and redeploy; until then builds stop with `toolchain mismatch`.':
        'Ein Runner stellt die Toolchain des crossbind bereit, das ihn gestartet oder generiert hat. Führe nach einem Update von crossbind `runner delete` und `runner start` erneut aus oder wiederhole `runner init` und stelle neu bereit; bis dahin stoppen Builds mit `toolchain mismatch`.',
    'A runner runs any command a token holder sends, with internet access, and keeps what earlier builds left: treat the token like a deploy key, and restart the runner after building something you do not trust.':
        'Ein Runner führt jeden Befehl aus, den jemand mit dem Token sendet, mit Internetzugang, und behält, was frühere Builds hinterlassen haben: Behandle das Token wie einen Bereitstellungsschlüssel und starte den Runner neu, nachdem du etwas gebaut hast, dem du nicht vertraust.',
    'A runner token has at least 16 characters. The client follows no redirect and warns when an address is plain http to another machine.':
        'Ein Runner-Token hat mindestens 16 Zeichen. Der Client folgt keiner Weiterleitung und warnt, wenn eine Adresse einfaches HTTP zu einem anderen Rechner ist.',
    'A runner runs one step at a time, so concurrent builds queue. Its disk is a cache: a container started fresh takes its inputs again.':
        'Ein Runner führt einen Schritt nach dem anderen aus, daher reihen sich gleichzeitige Builds ein. Seine Festplatte ist ein Cache: Ein frisch gestarteter Container nimmt seine Eingaben erneut an.',
    "C and C++ outputs match a local build byte for byte. Rust archives built on an amd64 runner differ from ones built on arm64: a crate's metadata hash includes the machine that compiled it.":
        'C- und C++-Ausgaben stimmen Byte für Byte mit einem lokalen Build überein. Rust-Archive, die auf einem amd64-Runner gebaut wurden, unterscheiden sich von denen, die auf arm64 gebaut wurden: Der Metadaten-Hash eines Crates schließt den Rechner ein, der es kompiliert hat.',
    'Full reference, with the protocol: [remote-runner.md](https://github.com/crossbind/crossbind/blob/main/docs/api/remote-runner.md).':
        'Vollständige Referenz, mit dem Protokoll: [remote-runner.md](https://github.com/crossbind/crossbind/blob/main/docs/api/remote-runner.md).',
};
