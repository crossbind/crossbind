// The guide's "Edge" page (src/guide/pages/edge.js) in German, keyed by its English.
export default {
    Edge: 'Edge',
    'Run C++ in Cloudflare Workers, or as a WASI HTTP component under wasmtime serve, Spin or wasmCloud.':
        'Führe C++ in Cloudflare Workers aus oder als WASI-HTTP-Komponente unter wasmtime serve, Spin oder wasmCloud.',
    'Two builds reach the edge. `-e edge` makes a single-threaded WebAssembly module and loader for a Cloudflare Worker. `-e http` makes a WASI HTTP component, a C++ request handler with no JavaScript, for `wasmtime serve`, Spin and wasmCloud.':
        'Zwei Builds zielen auf Edge-Laufzeitumgebungen. `-e edge` erzeugt ein WebAssembly-Modul mit einem Thread und einen Loader für einen Cloudflare Worker. `-e http` erzeugt eine WASI-HTTP-Komponente, einen Request-Handler in C++ ohne JavaScript, für `wasmtime serve`, Spin und wasmCloud.',
    'Cloudflare Workers': 'Cloudflare Workers',
    'Workers run JavaScript in V8 isolates, with no Web Workers and no `SharedArrayBuffer`, and there is no bundler plugin: the Worker imports the build output itself. Install the CLI and name the project, which names the output files:':
        'Workers führen JavaScript in V8-Isolates aus, ohne Web Worker und ohne `SharedArrayBuffer`, und es gibt kein Bundler-Plugin: Der Worker importiert die Build-Ausgabe selbst. Installiere die CLI und benenne das Projekt; sein Name benennt die Ausgabedateien:',
    'Without a bundler, the build binds every `.h` file in `src/native`, so a library is reached through a header of your own. Build; the loader and its wasm land in `dist`:':
        'Ohne Bundler macht der Build jede `.h`-Datei in `src/native` verfügbar, daher erreichst du eine Bibliothek über eine eigene Header-Datei. Baue; der Loader und seine wasm-Datei landen in `dist`:',
    '`Native` is a class in `src/native/native.h`. Workers cannot compile WebAssembly from bytes, so the Worker imports the `.wasm` as a module and `getWasmFunction` ([Runtime API](/guide/runtime-api/#options)) hands it to the loader. `initNative()` starts once per isolate.':
        '`Native` ist eine Klasse in `src/native/native.h`. Workers können WebAssembly nicht aus Bytes kompilieren, daher importiert der Worker die `.wasm`-Datei als Modul, und `getWasmFunction` ([Runtime-API](/guide/runtime-api/#options)) übergibt sie dem Loader. `initNative()` startet einmal je Isolate.',
    "Start it in the handler, not with a top-level `await`: Workers forbid random numbers in global scope, and Rust's standard library asks for some as the module starts. The build also writes `dist/edge/wasm.mjs`, which does both imports and exports `initNative` and every bound name; a package publishes it as its edge entry ([Publishing packages](/guide/publishing/#package-types)).":
        'Starte es im Handler, nicht mit einem `await` auf oberster Ebene: Workers verbieten Zufallszahlen im globalen Gültigkeitsbereich, und die Standardbibliothek von Rust fordert welche an, wenn das Modul startet. Der Build schreibt außerdem `dist/edge/wasm.mjs`, das beide Importe erledigt und `initNative` sowie jeden verfügbaren Namen exportiert; ein Paket veröffentlicht es als seinen Edge-Einstiegspunkt ([Pakete veröffentlichen](/guide/publishing/#package-types)).',
    'Wrangler bundles the `.wasm` import with no extra rules:':
        'Wrangler bündelt den `.wasm`-Import ohne zusätzliche Regeln:',
    'To start from a working Worker instead, `{create} -- {worker} Cloud "Cloudflare Worker"` scaffolds one.':
        'Um stattdessen mit einem funktionierenden Worker zu beginnen, legt `{create} -- {worker} Cloud "Cloudflare Worker"` einen an.',
    Limits: 'Grenzen',
    '**Single-threaded only.** `-r mt` and `useWorker` need Web Workers, which an isolate does not have.':
        '**Nur mit einem Thread.** `-r mt` und `useWorker` brauchen Web Worker, die ein Isolate nicht hat.',
    '**Files live in memory.** `m.FS` keeps them only as long as the isolate, and there is no OPFS. Keep durable data in a store such as R2 or KV and pass it in from JavaScript.':
        '**Dateien liegen im Arbeitsspeicher.** `m.FS` behält sie nur so lange wie das Isolate, und es gibt kein OPFS. Bewahre dauerhafte Daten in einem Speicher wie R2 oder KV auf und übergib sie aus JavaScript.',
    '**No header constants.** `#define` and `const` values bind only for names an app imports, and a Worker imports no header.':
        '**Keine Konstanten aus Header-Dateien.** Werte aus `#define` und `const` werden nur für Namen verfügbar, die eine App importiert, und ein Worker importiert keine Header-Datei.',
    "**Platform caps.** A free Worker gets 10 ms of CPU per request, and every plan caps a Worker's size; check your `.wasm` against yours.":
        '**Grenzen der Plattform.** Ein kostenloser Worker bekommt 10 ms CPU-Zeit pro Anfrage, und jeder Tarif begrenzt die Größe eines Workers; prüfe deine `.wasm`-Datei gegen deinen.',
    'WASI HTTP components': 'WASI-HTTP-Komponenten',
    '`-e http` links your C++ into a component that exports `wasi:http/handler@0.3.0` (the `wasi:http/service` world). There is no `main()` and no JavaScript: `src/native` defines the one function `<crossbind/http.h>` declares, and the host calls it for each request.':
        '`-e http` linkt dein C++ in eine Komponente, die `wasi:http/handler@0.3.0` exportiert (die World `wasi:http/service`). Es gibt kein `main()` und kein JavaScript: `src/native` definiert die eine Funktion, die `<crossbind/http.h>` deklariert, und der Host ruft sie für jede Anfrage auf.',
    'Spin 4 serves the same file from a manifest, with `spin up`:':
        'Spin 4 stellt dieselbe Datei aus einem Manifest bereit, mit `spin up`:',
    "wasmCloud's `wash dev` takes it as `build.component_path` in `.wash/config.yaml`. The build compiles like a [WASI command](/guide/executables/#wasi), and libraries link from their `-wasi` packages.":
        '`wash dev` von wasmCloud nimmt sie als `build.component_path` in `.wash/config.yaml` an. Der Build kompiliert wie ein [WASI-Befehl](/guide/executables/#wasi), und Bibliotheken werden aus ihren `-wasi`-Paketen gelinkt.',
    '`Request` carries `method`, `authority`, `path` and `query` as the client sent them, `headers` with lowercase names, and `body`, read whole before `handle` runs. `Response` is `status` (200 unless set), `headers` and `body`.':
        '`Request` enthält `method`, `authority`, `path` und `query`, wie der Client sie gesendet hat, `headers` mit Namen in Kleinbuchstaben und `body`, der vollständig gelesen wird, bevor `handle` läuft. `Response` besteht aus `status` (200, sofern nicht gesetzt), `headers` und `body`.',
    'An exception out of `handle` answers 500 and logs `crossbind: <method> <path> threw: <what>` to stderr.':
        'Eine Ausnahme aus `handle` antwortet mit 500 und schreibt `crossbind: <method> <path> threw: <what>` nach stderr.',
    'A host can reuse one instance for many requests, so static state outlives a request. Calls of `handle` never overlap, but one can run while an earlier response body is still being written.':
        'Ein Host kann eine Instanz für viele Anfragen wiederverwenden, daher überdauert statischer Zustand eine Anfrage. Aufrufe von `handle` überlappen sich nie, aber einer kann laufen, während ein früherer Antwort-Body noch geschrieben wird.',
    'Each request runs on a 1 MiB stack of its own; `-Wl,-z,stack-size=<bytes>` in `binary.wasiFlags` changes it.':
        'Jede Anfrage läuft auf einem eigenen Stack von 1 MiB; `-Wl,-z,stack-size=<bytes>` in `binary.wasiFlags` ändert ihn.',
    'Not there yet: outgoing requests (`wasi:http/client`), streamed request and response bodies, trailers, threads, Rust, and the data files and environment of dependencies such as PROJ, GDAL and OpenSSL, which no host passes to a component. The component also imports the `wasi:cli` environment, exit and terminal interfaces, so a host that offers only the `wasi:http/service` imports rejects it.':
        'Noch nicht vorhanden: ausgehende Anfragen (`wasi:http/client`), gestreamte Anfrage- und Antwort-Bodys, Trailer, Threads, Rust sowie die Datendateien und die Umgebung von Abhängigkeiten wie PROJ, GDAL und OpenSSL, die kein Host an eine Komponente übergibt. Die Komponente importiert außerdem die `wasi:cli`-Schnittstellen für Umgebung, Beenden und Terminal, daher lehnt ein Host sie ab, der nur die Importe von `wasi:http/service` anbietet.',
    '[examples/cloud-cloudflare-worker](https://github.com/crossbind/crossbind/tree/main/examples/cloud-cloudflare-worker) is a complete Worker; [e2e/cloud-wasi-http](https://github.com/crossbind/crossbind/tree/main/e2e/cloud-wasi-http) builds a component and tests it under `wasmtime serve` and Spin.':
        '[examples/cloud-cloudflare-worker](https://github.com/crossbind/crossbind/tree/main/examples/cloud-cloudflare-worker) ist ein vollständiger Worker; [e2e/cloud-wasi-http](https://github.com/crossbind/crossbind/tree/main/e2e/cloud-wasi-http) baut eine Komponente und testet sie unter `wasmtime serve` und Spin.',
};
