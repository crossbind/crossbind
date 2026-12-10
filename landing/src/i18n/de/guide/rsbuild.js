// The guide's "Rsbuild" page (src/guide/pages/rsbuild.js) in German, keyed by its English.
export default {
    Rsbuild: 'Rsbuild',
    "Add crossbind to an Rsbuild project: crossbind() in Rsbuild's plugins, built on its Rspack, with the dev and preview servers' headers.":
        'Füge crossbind einem Rsbuild-Projekt hinzu: crossbind() in den Plugins von Rsbuild, gebaut auf seinem Rspack, mit den Headern der Entwicklungs- und Vorschauserver.',
    "`crossbind()` in Rsbuild's plugins builds the page on Rsbuild's Rspack, in each web environment, and gives Rsbuild's dev and preview servers what the page needs. It takes Rsbuild 2, with any of its framework plugins.":
        '`crossbind()` in den Plugins von Rsbuild baut die Seite auf dem Rspack von Rsbuild, in jeder Web-Umgebung, und gibt den Entwicklungs- und Vorschauservern von Rsbuild, was die Seite braucht. Es setzt Rsbuild 2 voraus, mit jedem seiner Framework-Plugins.',
    'Set up': 'Einrichtung',
    "It goes in Rsbuild's own `plugins`, not in `tools.rspack`. Rspack without Rsbuild takes it as Webpack does: see [Webpack and Rspack](/guide/webpack-rspack/). The rest of the project is the same for every bundler: [Browser](/guide/browser/#setup).":
        'Es gehört in die eigenen `plugins` von Rsbuild, nicht in `tools.rspack`. Rspack ohne Rsbuild nimmt es wie Webpack an: siehe [Webpack und Rspack](/guide/webpack-rspack/). Der Rest des Projekts ist für jeden Bundler gleich: [Browser](/guide/browser/#setup).',
    'What crossbind() adds': 'Was crossbind() hinzufügt',
    'Header and `.rs` imports become modules in every web environment.':
        'Importe von Header-Dateien und `.rs`-Dateien werden in jeder Web-Umgebung zu Modulen.',
    '`rsbuild build` puts `crossbind.js` and `crossbind.wasm` beside the build.':
        '`rsbuild build` legt `crossbind.js` und `crossbind.wasm` neben den Build.',
    '`rsbuild dev` serves the glue, links it again and reloads the page after a C++ change, and sends the isolation headers; `rsbuild preview` sends them too. In production the host sends them: [Threads and workers](/guide/threads/#coop-coep).':
        '`rsbuild dev` liefert den Glue-Code aus, linkt ihn nach einer C++-Änderung neu, lädt die Seite neu und sendet die Isolations-Header; `rsbuild preview` sendet sie ebenfalls. In der Produktion sendet sie der Server: [Threads und Worker](/guide/threads/#coop-coep).',
    'Check it': 'Prüfen',
    "`npx rsbuild dev`: the page's C++ call returns, with no 404 for `/crossbind.js` or `/crossbind.wasm`.":
        '`npx rsbuild dev`: Der C++-Aufruf der Seite kehrt zurück, ohne 404 für `/crossbind.js` oder `/crossbind.wasm`.',
    '`npx rsbuild build`: `dist/` holds `crossbind.js` and `crossbind.wasm`.':
        '`npx rsbuild build`: `dist/` enthält `crossbind.js` und `crossbind.wasm`.',
    '`npx rsbuild preview`: the same page works from the build.':
        '`npx rsbuild preview`: Dieselbe Seite funktioniert aus dem Build.',
    Pitfalls: 'Stolperfallen',
    "**The plugin among Rspack's tools.** In `tools.rspack.plugins` it builds, as Webpack's integration, but Rsbuild's servers get neither the glue's middleware nor the headers: put it in `plugins`.":
        '**Das Plugin unter den Tools von Rspack.** In `tools.rspack.plugins` baut es wie die Integration von Webpack, aber die Server von Rsbuild erhalten weder die Middleware des Glue-Codes noch die Header: Setze es in `plugins`.',
    '**A server environment.** crossbind adds its part to web environments only: the C++ runs in the browser.':
        '**Eine Server-Umgebung.** crossbind fügt seinen Teil nur Web-Umgebungen hinzu: Das C++ läuft im Browser.',
};
