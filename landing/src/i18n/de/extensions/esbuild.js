// The esbuild extension's page, its README (extensions/esbuild/README.md), in German, keyed by its English.
export default {
    esbuild: 'esbuild',
    "`crossbind()` in esbuild's plugin list, and Bun's.": '`crossbind()` in der Plugin-Liste von esbuild und von Bun.',
    npm: 'npm',
    Source: 'Quelle',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'crossbind hat sie als Abhängigkeit: Es gibt nichts zu installieren oder einzutragen.',
    Use: 'Verwendung',
    "The plugin turns header and `.rs` imports into modules and a `cargo:` import or a dependency's header into its file. After each build it puts `crossbind.js` and `crossbind.wasm` beside the build's output, or where `crossbind.config.js` names, and the page loads them from `publicPath`, or from the root. esbuild's own server sends no headers, so a multithreaded page needs a server that isolates it.":
        'Das Plugin macht aus Importen von Header- und `.rs`-Dateien Module und aus einem `cargo:`-Import oder der Header-Datei einer Abhängigkeit deren Datei. Nach jedem Build legt es `crossbind.js` und `crossbind.wasm` neben die Ausgabe des Builds oder dorthin, wo `crossbind.config.js` es angibt, und die Seite lädt sie von `publicPath` oder vom Stammverzeichnis. Der eigene Server von esbuild sendet keine Header, daher braucht eine Seite mit mehreren Threads einen Server, der sie isoliert.',
    Replace: 'Ersetzen',
    'An extension named `esbuild` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        'Eine Erweiterung namens `esbuild`, die `crossbind.config.js` mit einer eigenen Integration auflistet, nimmt ihren Platz ein.',
};
