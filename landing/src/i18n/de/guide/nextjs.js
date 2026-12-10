// The guide's "Next.js" page (src/guide/pages/nextjs.js) in German, keyed by its English.
export default {
    'Next.js': 'Next.js',
    'Add crossbind to a Next.js app: crossbind(nextConfig) around its config, under Turbopack or webpack, with the C++ called from a client component.':
        'Füge crossbind einer Next.js-App hinzu: crossbind(nextConfig) um ihre Konfiguration, unter Turbopack oder webpack, mit dem C++-Aufruf aus einer Client-Komponente.',
    'Next.js has no plugin list, so `crossbind()` wraps its config, from Next 16, under Turbopack, its default, or webpack (`--webpack`). The C++ runs in the browser, so a client component calls it.':
        'Next.js hat keine Plugin-Liste, daher umschließt `crossbind()` seine Konfiguration, ab Next 16, unter Turbopack, dem Standard, oder webpack (`--webpack`). Das C++ läuft im Browser, daher ruft eine Client-Komponente es auf.',
    'Set up': 'Einrichtung',
    'A CommonJS config takes it the same way, `module.exports = crossbind(nextConfig)`, and a config that is a function stays one: `crossbind((phase) => ({ ... }))`. The App Router and the Pages Router take it alike.':
        'Eine CommonJS-Konfiguration nimmt es genauso an, `module.exports = crossbind(nextConfig)`, und eine Konfiguration, die eine Funktion ist, bleibt eine: `crossbind((phase) => ({ ... }))`. Der App Router und der Pages Router nehmen es gleichermaßen an.',
    'Call the C++ from a client component, `initNative()` in an effect:':
        'Rufe das C++ aus einer Client-Komponente auf, `initNative()` in einem Effekt:',
    'What the wrapper adds': 'Was der Wrapper hinzufügt',
    '`next build` puts `crossbind.js` and `crossbind.wasm` under `/_next/static/crossbind/`, which `next start` serves.':
        '`next build` legt `crossbind.js` und `crossbind.wasm` unter `/_next/static/crossbind/` ab, das `next start` ausliefert.',
    '`next dev` serves the debug glue under `/_crossbind/`, linked again after a C++ change as the page asks for it: reload the page.':
        '`next dev` liefert den Debug-Glue-Code unter `/_crossbind/` aus, nach einer C++-Änderung neu gelinkt, sobald die Seite ihn anfordert: Lade die Seite neu.',
    "A multithreaded page, with `target.runtime: 'mt'`, gets the isolation headers on every route, from `next dev` and `next start`. A static export (`output: 'export'`) has no server, so its host sends them: [Threads and workers](/guide/threads/#coop-coep).":
        "Eine Seite mit mehreren Threads, mit `target.runtime: 'mt'`, erhält die Isolations-Header auf jeder Route, von `next dev` und `next start`. Ein statischer Export (`output: 'export'`) hat keinen eigenen Server, daher sendet sie der Server, der ihn ausliefert: [Threads und Worker](/guide/threads/#coop-coep).",
    "Beside your own keys, the wrapper adds Turbopack's `rules` and `resolveAlias`, the `webpack` hook, under `next dev` a `rewrites` entry for `/_crossbind/:file`, the isolation `headers` for an `mt` build, and `compiler.runAfterProductionCompile`, which runs after yours.":
        'Neben deinen eigenen Schlüsseln fügt der Wrapper `rules` und `resolveAlias` von Turbopack hinzu, den `webpack`-Hook, unter `next dev` einen `rewrites`-Eintrag für `/_crossbind/:file`, die Isolations-`headers` für einen `mt`-Build und `compiler.runAfterProductionCompile`, das nach deinem läuft.',
    'C++ on the server, and apps': 'C++ auf dem Server und Apps',
    "The wrapper builds the browser's wasm. A route handler or a server component that needs C++ on the server uses a Node build: see [Node.js](/guide/node/). `crossbind app build` makes a desktop or mobile app of the site's static export, its C++ running natively in the app: see [Apps](/guide/apps/), and [The tool](/reference/cli/app/#tool) for how it runs Next.":
        'Der Wrapper baut das wasm des Browsers. Ein Route Handler oder eine Server-Komponente, die C++ auf dem Server braucht, verwendet einen Node-Build: siehe [Node.js](/guide/node/). `crossbind app build` macht aus dem statischen Export der Website eine Desktop- oder Mobil-App, deren C++ nativ in der App läuft: siehe [Apps](/guide/apps/) und [Das Tool](/reference/cli/app/#tool) dazu, wie es Next ausführt.',
    'Check it': 'Prüfen',
    '`npx next dev`: the C++ call returns, and the glue answers 200 at `/_crossbind/crossbind.js`.':
        '`npx next dev`: Der C++-Aufruf kehrt zurück, und der Glue-Code antwortet unter `/_crossbind/crossbind.js` mit 200.',
    '`npx next build`: `.next/static/crossbind/` holds `crossbind.js` and `crossbind.wasm`.':
        '`npx next build`: `.next/static/crossbind/` enthält `crossbind.js` und `crossbind.wasm`.',
    '`npx next start`: the same page works.': '`npx next start`: Dieselbe Seite funktioniert.',
    'Both again with `--webpack`, if the project builds with webpack.':
        'Beides erneut mit `--webpack`, wenn das Projekt mit webpack baut.',
    Pitfalls: 'Stolperfallen',
    '**A server component calling C++.** Call it from a client component, `initNative()` in an effect.':
        '**Eine Server-Komponente ruft C++ auf.** Rufe es aus einer Client-Komponente auf, `initNative()` in einem Effekt.',
    "**A new import under Turbopack.** Turbopack takes `cargo:` imports and dependencies' headers as the config loads: after adding one, restart `next dev`.":
        '**Ein neuer Import unter Turbopack.** Turbopack übernimmt `cargo:`-Importe und die Header-Dateien von Abhängigkeiten beim Laden der Konfiguration: Starte nach dem Hinzufügen eines Imports `next dev` neu.',
    '**Another host name.** Next refuses its `/_next/*` files to a dev server opened by a host name other than its own, as `127.0.0.1` for one on `localhost`: open the host it prints, or set `allowedDevOrigins`.':
        '**Ein anderer Hostname.** Next verweigert seine `/_next/*`-Dateien, wenn der Entwicklungsserver über einen anderen Hostnamen als seinen eigenen geöffnet wird, etwa `127.0.0.1` für einen auf `localhost`: Öffne den Host, den es ausgibt, oder setze `allowedDevOrigins`.',
    '**Next 15 or older.** `crossbind(nextConfig)` needs Next 16: its build hook and its dev output folder.':
        '**Next 15 oder älter.** `crossbind(nextConfig)` braucht Next 16: seinen Build-Hook und seinen Ausgabeordner für die Entwicklung.',
};
