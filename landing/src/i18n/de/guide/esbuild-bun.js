// The guide's "esbuild and Bun" page (src/guide/pages/esbuild-bun.js) in German, keyed by its English.
export default {
    'esbuild and Bun': 'esbuild und Bun',
    "Add crossbind to a build script of esbuild's JS API or of Bun.build: crossbind() in the plugins, and the glue written beside the output.":
        'Füge crossbind einem Build-Skript mit der JS-API von esbuild oder mit Bun.build hinzu: crossbind() in den Plugins und der Glue-Code neben der Ausgabe.',
    "esbuild's JS API and `Bun.build` take `crossbind()` in their plugins. Header and `.rs` imports become modules, a `cargo:` import or a dependency's header resolves to its file, and each build writes `crossbind.js` and `crossbind.wasm` beside its output.":
        'Die JS-API von esbuild und `Bun.build` nehmen `crossbind()` in ihren Plugins an. Importe von Header-Dateien und `.rs`-Dateien werden zu Modulen, ein `cargo:`-Import oder die Header-Datei einer Abhängigkeit wird zu ihrer Datei aufgelöst, und jeder Build schreibt `crossbind.js` und `crossbind.wasm` neben seine Ausgabe.',
    'Set up': 'Einrichtung',
    'esbuild 0.17 or later takes it through its JS API (`esbuild.build`, `esbuild.context`), with `bundle: true`; its command line alone takes no plugins:':
        'esbuild ab 0.17 nimmt es über seine JS-API an (`esbuild.build`, `esbuild.context`), mit `bundle: true`; seine Kommandozeile allein nimmt keine Plugins an:',
    'Bun 1.2.22 or later, through `Bun.build`:': 'Bun ab 1.2.22, über `Bun.build`:',
    "The page loads the glue from the build's `publicPath`, or from the site root: set `publicPath` when `outdir` is served from a subfolder. The rest of the project is the same for every bundler: [Browser](/guide/browser/#setup).":
        'Die Seite lädt den Glue-Code aus dem `publicPath` des Builds oder aus dem Stammverzeichnis der Website: Setze `publicPath`, wenn `outdir` aus einem Unterordner ausgeliefert wird. Der Rest des Projekts ist für jeden Bundler gleich: [Browser](/guide/browser/#setup).',
    "As an app's page": 'Als Seite einer App',
    "No config file shows crossbind which script builds the page, so `crossbind.config.js` names it, as `app({ build: ['node', 'build.mjs'] })` or `['bun', 'build.bun.mjs']` ([Apps](/guide/apps/)). The script runs with the app's platform in `CROSSBIND_APP_PLATFORM`, and `crossbind()` builds the app's host and puts the page into the app once the build has written it, beside the build's `outdir`. `crossbind app dev` runs the script anew at each edit and serves the page itself: [The tool](/reference/cli/app/#tool).":
        "Keine Konfigurationsdatei zeigt crossbind, welches Skript die Seite baut, daher nennt `crossbind.config.js` es, etwa `app({ build: ['node', 'build.mjs'] })` oder `['bun', 'build.bun.mjs']` ([Apps](/guide/apps/)). Das Skript läuft mit der Plattform der App in `CROSSBIND_APP_PLATFORM`, und `crossbind()` baut den Host der App und legt die Seite in die App, sobald der Build sie geschrieben hat, neben das `outdir` des Builds. `crossbind app dev` führt das Skript bei jeder Änderung neu aus und liefert die Seite selbst aus: [Das Tool](/reference/cli/app/#tool).",
    Threads: 'Threads',
    "esbuild's `serve` sends no headers of yours, so a multithreaded page needs another server in development, any static server that sends the two, as `serve` with a `serve.json`, and the host's headers in production: [Threads and workers](/guide/threads/#coop-coep).":
        '`serve` von esbuild sendet keine eigenen Header, daher braucht eine Seite mit mehreren Threads in der Entwicklung einen anderen Server, einen beliebigen statischen Server, der die beiden sendet, etwa `serve` mit einer `serve.json`, und in der Produktion die Header des Servers: [Threads und Worker](/guide/threads/#coop-coep).',
    'Check it': 'Prüfen',
    'The build exits 0, and `dist/` holds the bundle, `crossbind.js` and `crossbind.wasm`.':
        'Der Build endet mit 0, und `dist/` enthält das Bundle, `crossbind.js` und `crossbind.wasm`.',
    "Served with the page's `index.html`, the C++ call returns.":
        'Ausgeliefert mit der `index.html` der Seite, kehrt der C++-Aufruf zurück.',
    Pitfalls: 'Stolperfallen',
    '**No bundling.** With `bundle: false`, esbuild leaves the header import as it is, and the browser cannot load a header.':
        '**Kein Bündeln.** Mit `bundle: false` lässt esbuild den Import der Header-Datei, wie er ist, und der Browser kann keine Header-Datei laden.',
    '**Bun before 1.2.22.** The plugin links in `onEnd`, which Bun added in 1.2.22: an older Bun stops the build.':
        '**Bun vor 1.2.22.** Das Plugin linkt in `onEnd`, das Bun in 1.2.22 hinzugefügt hat: Ein älteres Bun bricht den Build ab.',
    '**Watch mode.** `context.watch()` builds again and relinks after a C++ edit; reload the page for the new wasm.':
        '**Watch-Modus.** `context.watch()` baut nach einer C++-Änderung erneut und linkt neu; lade die Seite für das neue wasm neu.',
};
