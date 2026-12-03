// The vite extension's page, its README (extensions/vite/README.md), in German, keyed by its English.
export default {
    vite: 'vite',
    "`crossbind()` in Vite's plugin list: a web build's page, an app's page and a preview's.":
        '`crossbind()` in der Plugin-Liste von Vite: die Seite eines Web-Builds, die einer App und die einer Vorschau.',
    npm: 'npm',
    Source: 'Quelle',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'crossbind hat sie als Abhängigkeit: Es gibt nichts zu installieren oder einzutragen.',
    Use: 'Verwendung',
    "A page imports a header as a module, as `import { initNative, Native } from './native/native.h'` does. `vite` serves the glue the page's boot code asks for, linked again after the native code changes, and `vite build` puts `crossbind.js` and `crossbind.wasm` beside the page.":
        "Eine Seite importiert eine Header-Datei als Modul, wie es `import { initNative, Native } from './native/native.h'` tut. `vite` liefert den Glue-Code aus, den der Startcode der Seite anfordert, nach Änderungen am nativen Code neu gelinkt, und `vite build` legt `crossbind.js` und `crossbind.wasm` neben die Seite.",
    Builds: 'Builds',
    'A web build: wasm for a browser, multithreaded where `crossbind.config.js` asks for it, which the dev server and `vite preview` serve with the headers that isolate the page.':
        'Ein Web-Build: wasm für einen Browser, mit mehreren Threads, wo `crossbind.config.js` es verlangt, das der Entwicklungsserver und `vite preview` mit den Headern ausliefern, die die Seite isolieren.',
    "An app's build, as `crossbind app build` and `crossbind app dev` run Vite: the app's host, and the session that opens the app and opens it again after a native change.":
        'Der Build einer App, wenn `crossbind app build` und `crossbind app dev` Vite ausführen: der Host der App und die Sitzung, die die App öffnet und nach einer Änderung am nativen Code erneut öffnet.',
    'A preview, which `crossbind app preview` runs.': 'Eine Vorschau, die `crossbind app preview` ausführt.',
    Replace: 'Ersetzen',
    'An extension named `vite` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        'Eine Erweiterung namens `vite`, die `crossbind.config.js` mit einer eigenen Integration auflistet, nimmt ihren Platz ein.',
};
