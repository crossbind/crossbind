// The next extension's page, its README (extensions/next/README.md), in German, keyed by its English.
export default {
    next: 'next',
    '`crossbind(nextConfig)` around a Next.js config, under Turbopack or webpack. Next.js 16 or later.':
        '`crossbind(nextConfig)` um eine Next.js-Konfiguration, unter Turbopack oder webpack. Next.js 16 oder neuer.',
    npm: 'npm',
    Source: 'Quelle',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'crossbind hat sie als Abhängigkeit: Es gibt nichts zu installieren oder einzutragen.',
    Use: 'Verwendung',
    "The C++ runs in the browser, so a component that calls it is a client component (`'use client'`) and calls `initNative()` in an effect.":
        "Das C++ läuft im Browser, daher ist eine Komponente, die es aufruft, eine Client-Komponente (`'use client'`) und ruft `initNative()` in einem Effekt auf.",
    "The wrapper adds Turbopack's rules and webpack's for headers and `.rs` files, and finds the file of each `cargo:` import and dependency's header. `next build` puts `crossbind.js` and `crossbind.wasm` under `/_next/static/crossbind/`, and `next dev` serves them from crossbind as the page asks, linked again after a change. A multithreaded page gets the headers that isolate it on every route. Turbopack takes the named imports as the config loads, so under it `next dev` finds a new one after a restart.":
        'Der Wrapper fügt die Regeln von Turbopack und webpack für Header- und `.rs`-Dateien hinzu und findet die Datei jedes `cargo:`-Imports und der Header-Datei jeder Abhängigkeit. `next build` legt `crossbind.js` und `crossbind.wasm` unter `/_next/static/crossbind/` ab, und `next dev` liefert sie von crossbind aus, wenn die Seite sie anfordert, nach einer Änderung neu gelinkt. Eine Seite mit mehreren Threads bekommt auf jeder Route die Header, die sie isolieren. Turbopack übernimmt die benannten Importe beim Laden der Konfiguration, daher findet `next dev` darunter einen neuen erst nach einem Neustart.',
    Replace: 'Ersetzen',
    'An extension named `next` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        'Eine Erweiterung namens `next`, die `crossbind.config.js` mit einer eigenen Integration auflistet, nimmt ihren Platz ein.',
};
