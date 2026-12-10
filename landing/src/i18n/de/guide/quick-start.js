// The guide's "Quick start" page (src/guide/pages/quick-start.js) in German, keyed by its English.
export default {
    'Quick start': 'Schnellstart',
    'Prerequisites, a new project or an existing one, and your first call into C++.':
        'Voraussetzungen, ein neues oder ein bestehendes Projekt und dein erster Aufruf in C++.',
    "Scaffold a new project, or add crossbind to an app you already have. Either way you end up with `crossbind()` in your bundler's config, a `crossbind.config.js` and a header you import from JavaScript.":
        'Lege ein neues Projekt an oder füge crossbind zu einer bestehenden App hinzu. In beiden Fällen hast du am Ende `crossbind()` in der Konfiguration deines Bundlers, eine Datei `crossbind.config.js` und eine Header-Datei, die du aus JavaScript importierst.',
    'Rather try it first?': 'Lieber erst ausprobieren?',
    'The [tutorial](/tutorial/) runs in your browser with nothing to install: short steps from a first function to Rust and packages.':
        'Das [Tutorial](/tutorial/) läuft in deinem Browser, ohne Installation: kurze Schritte von einer ersten Funktion bis zu Rust und Paketen.',
    Prerequisites: 'Voraussetzungen',
    'The toolchains come as Docker images, so you need little on your machine:':
        'Die Toolchains kommen als Docker-Images, daher brauchst du auf deinem Rechner wenig:',
    '**Docker**, for the WebAssembly, WASI and Android toolchains. The first build pulls the images. Without Docker, [Remote builds](/guide/remote-builds/) run them on another machine.':
        '**Docker** für die Toolchains für WebAssembly, WASI und Android. Der erste Build lädt die Images herunter. Ohne Docker führen [Remote-Builds](/guide/remote-builds/) sie auf einem anderen Rechner aus.',
    '**Node.js 24.20+**.': '**Node.js 24.20+**.',
    '**CMake 3.28+**, for mobile only.': '**CMake 3.28+**, nur für Mobilgeräte.',
    '**Xcode** and **CocoaPods**, for iOS only, on a Mac. Xcode must find Node.js; see [React Native](/guide/react-native/#ios).':
        '**Xcode** und **CocoaPods**, nur für iOS, auf einem Mac. Xcode muss Node.js finden; siehe [React Native](/guide/react-native/#ios).',
    '**A Rust toolchain** (`cargo` and the platform targets), only for Rust on iOS or macOS, or with `RUNNER=LOCAL`. Other builds run cargo in the image. See [Rust](/guide/rust/).':
        '**Eine Rust-Toolchain** (`cargo` und die Plattformziele), nur für Rust auf iOS oder macOS oder mit `RUNNER=LOCAL`. Andere Builds führen cargo im Image aus. Siehe [Rust](/guide/rust/).',
    '**wasmtime**, only to run WASI output and the prebuilt `-standalone-wasi` tools.':
        '**wasmtime**, nur um WASI-Ausgaben und die vorkompilierten `-standalone-wasi`-Tools auszuführen.',
    'Set it up with a coding agent': 'Mit einem Coding-Agenten einrichten',
    'Using a coding agent such as Claude Code, Codex, Cursor or Copilot? Paste this line into it. The agent installs the crossbind skill, adds crossbind to the project and checks one call from JavaScript, following [these instructions](/agent/prompt.md).':
        'Nutzt du einen Coding-Agenten wie Claude Code, Codex, Cursor oder Copilot? Füge diese Zeile dort ein. Der Agent installiert den crossbind-Skill, fügt crossbind zum Projekt hinzu und prüft einen Aufruf aus JavaScript, nach [dieser Anleitung](/agent/prompt.md).',
    'Prefer to do it yourself? Keep going.': 'Lieber selbst machen? Dann lies weiter.',
    'A new project': 'Ein neues Projekt',
    'The scaffolder sets up the bundler with `crossbind()` and a starter `crossbind.config.js`. Answer the prompts; if unsure, pick Web, React and Vite. For a desktop or mobile app, pick Desktop and App, then follow [Apps](/guide/apps/).':
        'Der Projektgenerator richtet den Bundler mit `crossbind()` und eine erste Datei `crossbind.config.js` ein. Beantworte die Fragen; im Zweifel wähle Web, React und Vite. Für eine Desktop- oder Mobil-App wähle Desktop und App und folge dann [Apps](/guide/apps/).',
    'Arguments answer the prompts in order, for CI and scripts:':
        'Argumente beantworten die Fragen der Reihe nach, für CI und Skripte:',
    'Then install, start the dev server, and skip to [your first call](#first-call).':
        'Installiere dann, starte den Entwicklungsserver und springe zu [deinem ersten Aufruf](#first-call).',
    'An existing project': 'Ein bestehendes Projekt',
    "Install crossbind and add `crossbind()` to your bundler's plugins. Vite is shown here; Webpack, Rspack, Rsbuild, Rollup, esbuild, Bun and Next.js are on [Bundler plugins](/reference/extension-options/tools/), Metro on [React Native](/guide/react-native/#metro).":
        'Installiere crossbind und füge `crossbind()` zu den Plugins deines Bundlers hinzu. Hier zu sehen ist Vite; Webpack, Rspack, Rsbuild, Rollup, esbuild, Bun und Next.js stehen unter [Bundler-Plugins](/reference/extension-options/tools/), Metro unter [React Native](/guide/react-native/#metro).',
    'Versions on this page': 'Versionen auf dieser Seite',
    'Install commands here follow the npm `{tag}` tag. When this page was built, that meant `{brand}@{release}` ([changelog]({changelog})) and `create-crossbind@{creator}`. To set up the same versions later, pin them:':
        'Die Installationsbefehle hier folgen dem npm-Tag `{tag}`. Als diese Seite gebaut wurde, bedeutete das `{brand}@{release}` ([Änderungsprotokoll]({changelog})) und `create-crossbind@{creator}`. Um später dieselben Versionen einzurichten, lege sie fest:',
    '`crossbind()` reads `crossbind.config.js` from your project root. The minimal one sets `paths.config`, which every other path resolves from:':
        '`crossbind()` liest die Datei `crossbind.config.js` aus dem Stammverzeichnis deines Projekts. Die minimale Konfiguration setzt `paths.config`, von dem aus jeder andere Pfad aufgelöst wird:',
    'Everything else it takes: [Configuration](/reference/config/crossbind-config/).':
        'Alles Weitere, was sie annimmt: [Konfiguration](/reference/config/crossbind-config/).',
    'Your first call': 'Dein erster Aufruf',
    'C++ lives in `src/native`. Declare the class in a header: the binder reads only headers.':
        'C++ liegt in `src/native`. Deklariere die Klasse in einer Header-Datei: Der Binder liest nur Header-Dateien.',
    'Import the header from your app and call it. The header module exports `initNative()`; one call starts every native module you imported. In a browser the module runs in a Web Worker by default, so each call returns a promise.':
        'Importiere die Header-Datei aus deiner App und rufe sie auf. Das Modul der Header-Datei exportiert `initNative()`; ein Aufruf startet jedes native Modul, das du importiert hast. Im Browser läuft das Modul standardmäßig in einem Web Worker, daher gibt jeder Aufruf ein Promise zurück.',
    'First build': 'Erster Build',
    'The first `npm run dev` compiles in Docker and takes a while. Later builds reuse the cache, and editing the header reloads the page.':
        'Das erste `npm run dev` kompiliert in Docker und dauert eine Weile. Spätere Builds nutzen den Cache, und eine Änderung an der Header-Datei lädt die Seite neu.',
    'Build for production': 'Für die Produktion bauen',
    "Your bundler's build compiles a release build through `crossbind()`.":
        'Der Build deines Bundlers kompiliert über `crossbind()` einen Release-Build.',
    'Building for another platform? Each one has its own page: [Node.js](/guide/node/), [Edge](/guide/edge/), [Electron](/guide/electron/), [Apps](/guide/apps/), [React Native](/guide/react-native/) and [Executables](/guide/executables/).':
        'Du baust für eine andere Plattform? Jede hat ihre eigene Seite: [Node.js](/guide/node/), [Edge](/guide/edge/), [Electron](/guide/electron/), [Apps](/guide/apps/), [React Native](/guide/react-native/) und [Ausführbare Dateien](/guide/executables/).',
    'Where to next': 'Wie geht es weiter',
    '[C++](/guide/cpp/): what binds, and the C++ and JavaScript types.':
        '[C++](/guide/cpp/): was in JavaScript verfügbar wird, und die Typen in C++ und JavaScript.',
    '[Prebuilt libraries](/guide/prebuilt-libraries/): use a prebuilt library instead of compiling one.':
        '[Vorkompilierte Bibliotheken](/guide/prebuilt-libraries/): Nutze eine vorkompilierte Bibliothek, statt eine zu kompilieren.',
    '[Files](/guide/files/): where files live in the browser, in Node.js and on the edge.':
        '[Dateien](/guide/files/): wo Dateien im Browser, in Node.js und in Edge-Laufzeitumgebungen liegen.',
    '[Troubleshooting](/guide/troubleshooting/): when the first build fails.':
        '[Fehlerbehebung](/guide/troubleshooting/): wenn der erste Build fehlschlägt.',
    'Install commands here follow the default npm tag. When this page was built, that meant `{brand}@{release}` ([changelog]({changelog})) and `create-crossbind@{creator}`. To set up the same versions later, pin them:':
        'Die Installationsbefehle hier folgen dem Standard-Tag von npm. Als diese Seite gebaut wurde, bedeutete das `{brand}@{release}` ([Änderungsprotokoll]({changelog})) und `create-crossbind@{creator}`. Um später dieselben Versionen einzurichten, lege sie fest:',
};
