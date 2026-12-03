// The rsbuild extension's page, its README (extensions/rsbuild/README.md), in German, keyed by its English.
export default {
    rsbuild: 'rsbuild',
    "`crossbind()` in Rsbuild's plugin list.": '`crossbind()` in der Plugin-Liste von Rsbuild.',
    npm: 'npm',
    Source: 'Quelle',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'crossbind hat sie als Abhängigkeit: Es gibt nichts zu installieren oder einzutragen.',
    Use: 'Verwendung',
    "Rsbuild builds with Rspack, on which crossbind's webpack extension builds the page: it adds the rule for headers and `.rs` files and puts `crossbind.js` and `crossbind.wasm` beside the production build. Rsbuild's dev and preview servers send the headers that isolate the page, and the dev server gets the middleware that links and serves the glue the boot code asks for, and reloads the page after a native source changes.":
        'Rsbuild baut mit Rspack, auf dem die webpack-Erweiterung von crossbind die Seite baut: Sie fügt die Regel für Header- und `.rs`-Dateien hinzu und legt `crossbind.js` und `crossbind.wasm` neben den Produktions-Build. Der Entwicklungs- und der Vorschauserver von Rsbuild senden die Header, die die Seite isolieren, und der Entwicklungsserver bekommt die Middleware, die den Glue-Code linkt und ausliefert, den der Startcode anfordert, und die Seite neu lädt, nachdem sich nativer Quellcode geändert hat.',
    Replace: 'Ersetzen',
    'An extension named `rsbuild` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        'Eine Erweiterung namens `rsbuild`, die `crossbind.config.js` mit einer eigenen Integration auflistet, nimmt ihren Platz ein.',
};
