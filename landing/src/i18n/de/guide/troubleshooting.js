// The guide's "Troubleshooting" page (src/guide/pages/troubleshooting.js) in German, keyed by its English.
export default {
    Troubleshooting: 'Fehlerbehebung',
    'The errors people actually hit, and the standard fix for each.':
        'Die Fehler, die tatsächlich auftreten, und die übliche Lösung für jeden.',
    'Most failures have a standard fix that does not touch generated files. Read the error, find its layer (build, link, binding, runtime or hosting) and apply the smallest fix that layer offers.':
        'Die meisten Fehler haben eine übliche Lösung, die keine generierten Dateien anfasst. Lies den Fehler, finde seine Ebene (Build, Linken, Binding, Laufzeit oder Hosting) und wende die kleinste Lösung an, die diese Ebene bietet.',
    'Build errors': 'Build-Fehler',
    'ENOENT: no such file or directory … /dist/…': 'ENOENT: no such file or directory … /dist/…',
    'A dependency is not built yet. Build the whole graph (`npm install && npm run build`), or that dependency first: a filtered build of one package skips its dependencies.':
        'Eine Abhängigkeit ist noch nicht gebaut. Baue den ganzen Graphen (`npm install && npm run build`) oder zuerst diese Abhängigkeit: Ein gefilterter Build eines Pakets überspringt seine Abhängigkeiten.',
    'undefined symbol: <name>': 'undefined symbol: <name>',
    '**A missing library.** No library in `extensions` provides the symbol, or its package for this platform is not installed: `crossbind add` it, with `-p` for a platform the project does not build by default.':
        '**Eine fehlende Bibliothek.** Keine Bibliothek in `extensions` stellt das Symbol bereit, oder ihr Paket für diese Plattform ist nicht installiert: Füge sie mit `crossbind add` hinzu, mit `-p` für eine Plattform, die das Projekt standardmäßig nicht baut.',
    '**A symbol clash.** When two libraries export the same name, use an `edits` entry in the recipe to rename one set, or change the libraries selected for that platform.':
        '**Ein Symbolkonflikt.** Exportieren zwei Bibliotheken denselben Namen, benenne mit einem `edits`-Eintrag im Rezept die Symbole einer der beiden um oder ändere die für diese Plattform gewählten Bibliotheken.',
    'cannot find -l<libname>': 'cannot find -l<libname>',
    'The dependency built, but produced a different `.a` name than expected. Check `export.libName` in that package and confirm the file exists under its `dist/.../lib/`.':
        'Die Abhängigkeit wurde gebaut, hat aber einen anderen `.a`-Namen als erwartet erzeugt. Prüfe `export.libName` in diesem Paket und vergewissere dich, dass die Datei unter seinem `dist/.../lib/` existiert.',
    'CPU intrinsics that will not compile': 'CPU-Intrinsics, die sich nicht kompilieren lassen',
    'Upstream code using `__asm__`, `CPL_CPUID` or `<immintrin.h>` has no wasm equivalent. Gate it behind `#ifdef __wasm__` through a `edits` entry:':
        'Upstream-Code mit `__asm__`, `CPL_CPUID` oder `<immintrin.h>` hat keine Entsprechung in wasm. Kapsele ihn über einen `edits`-Eintrag mit `#ifdef __wasm__`:',
    'shared-memory is disallowed … not compiled with atomics':
        'shared-memory is disallowed … not compiled with atomics',
    "A multithreaded link pulled in a Rust archive built without atomics, almost always an old prebuilt of a Rust package. Rebuild that package's wasm output (after `rustup toolchain install nightly --component rust-src`), or update to a version whose `mt` prebuilt has them.":
        'Ein Link mit mehreren Threads hat ein Rust-Archiv eingebunden, das ohne Atomics gebaut wurde, fast immer eine alte vorkompilierte Bibliothek eines Rust-Pakets. Baue die wasm-Ausgabe dieses Pakets neu (nach `rustup toolchain install nightly --component rust-src`) oder aktualisiere auf eine Version, deren vorkompilierte `mt`-Bibliothek sie hat.',
    'RuntimeError: index out of bounds during the build': 'RuntimeError: index out of bounds während des Builds',
    "Emscripten itself ran out of memory while linking. Raise it with `linkFlags: ['-sINITIAL_MEMORY=512MB']`.":
        "Emscripten selbst ist beim Linken der Speicher ausgegangen. Erhöhe ihn mit `linkFlags: ['-sINITIAL_MEMORY=512MB']`.",
    'configure: error: cannot find … (an autotools library)':
        'configure: error: cannot find … (eine autotools-Bibliothek)',
    "A `configure` build of a package cannot find a dependency's header or library. List the dependency, and pass its folders from `getBuildParams`, as `--with-x=${depPaths.x.header}`. Check that the key is the dependency's short name: with a wrong one CMake and configure fall back to the system's headers without a word.":
        'Ein `configure`-Build eines Pakets findet die Header-Datei oder Bibliothek einer Abhängigkeit nicht. Liste die Abhängigkeit auf und übergib ihre Ordner aus `getBuildParams`, etwa `--with-x=${depPaths.x.header}`. Prüfe, ob der Schlüssel der Kurzname der Abhängigkeit ist: Mit einem falschen greifen CMake und configure kommentarlos auf die Header-Dateien des Systems zurück.',
    'Code signing fails on a build utility (iOS)': 'Codesignierung schlägt bei einem Build-Hilfsprogramm fehl (iOS)',
    "An upstream project builds and signs a tool of its own, and there is no developer certificate. For iOS targets, return `-DCMAKE_XCODE_ATTRIBUTE_CODE_SIGNING_ALLOWED=NO` and `-DCMAKE_XCODE_ATTRIBUTE_CODE_SIGNING_REQUIRED=NO` from the recipe's `getBuildParams`, as libjpeg-turbo's does for its SIMD coverage tool.":
        'Ein Upstream-Projekt baut und signiert ein eigenes Tool, und es gibt kein Entwicklerzertifikat. Gib für iOS-Ziele `-DCMAKE_XCODE_ATTRIBUTE_CODE_SIGNING_ALLOWED=NO` und `-DCMAKE_XCODE_ATTRIBUTE_CODE_SIGNING_REQUIRED=NO` aus `getBuildParams` des Rezepts zurück, wie es das Rezept von libjpeg-turbo für sein SIMD-Coverage-Tool tut.',
    'Binding errors': 'Binding-Fehler',
    'Cannot call … due to unbound types': 'Cannot call … due to unbound types',
    'The function binds, but its signature names a type the bridge does not know, so the call throws. The [binding rules](/guide/cpp/#rules) have the details:':
        'Die Funktion wird verfügbar, aber ihre Signatur nennt einen Typ, den die Bridge nicht kennt, daher wirft der Aufruf einen Fehler. Die [Regeln für Bindings](/guide/cpp/#rules) enthalten die Details:',
    'A template instantiation such as `Buffer<int>`: put a plain class over it.':
        'Eine Template-Instanziierung wie `Buffer<int>`: Lege eine einfache Klasse darüber.',
    '`std::pair`, `std::tuple`, `std::array`, `std::set`, `std::unordered_map` or `std::variant`: return a struct, or one of the [vectors and maps](/guide/cpp/#containers) that bind.':
        '`std::pair`, `std::tuple`, `std::array`, `std::set`, `std::unordered_map` oder `std::variant`: Gib ein Struct zurück oder einen der [Vektoren und Maps](/guide/cpp/#containers), die verfügbar werden.',
    'A vector of a class by value: return `std::vector<std::shared_ptr<MyClass>>`.':
        'Ein Vektor einer Klasse als Wert: Gib `std::vector<std::shared_ptr<MyClass>>` zurück.',
    '… is not a function': '… is not a function',
    'The name is missing from the object or from the module:': 'Der Name fehlt im Objekt oder im Modul:',
    'A method of a second base class: a class binds with its first base only.':
        'Eine Methode einer zweiten Basisklasse: Eine Klasse wird nur mit ihrer ersten Basisklasse verfügbar.',
    'A template, or a method inherited from one.': 'Ein Template oder eine davon geerbte Methode.',
    'A private member or an operator.': 'Ein privates Member oder ein Operator.',
    'A function or class declared only in the `.cpp` or in an anonymous namespace: the public surface has to be in the header.':
        'Eine Funktion oder Klasse, die nur in der `.cpp`-Datei oder in einem anonymen Namespace deklariert ist: Die öffentliche Schnittstelle muss in der Header-Datei stehen.',
    'A function of a library header that the app does not import by name: see [what a library header binds](/guide/cpp/#imports).':
        'Eine Funktion aus der Header-Datei einer Bibliothek, die die App nicht über ihren Namen importiert: siehe [was die Header-Datei einer Bibliothek verfügbar macht](/guide/cpp/#imports).',
    'An overload answers with an argument error': 'Eine Überladung antwortet mit einem Argumentfehler',
    'Overloads are told apart by their number of arguments, so of two with the same number only the first one declared binds, and a call meant for the other throws a `TypeError` such as `int takes a number, got "…"`. The build names each overload it left out: give it another name.':
        'Überladungen werden an der Zahl ihrer Argumente unterschieden, daher wird von zweien mit derselben Zahl nur die zuerst deklarierte verfügbar, und ein Aufruf, der der anderen gilt, wirft einen `TypeError` wie `int takes a number, got "…"`. Der Build nennt jede Überladung, die er ausgelassen hat: Gib ihr einen anderen Namen.',
    "BindingError: Cannot register public name '<Name>' twice":
        "BindingError: Cannot register public name '<Name>' twice",
    'Two registrations share one name in JavaScript. Every language registers into one namespace, so a C++ `class Counter` in one header and a Rust `pub struct Counter` in a `.rs` import collide, and the page stops as it starts. Rename one side. The other registration is often not where you expect: search every imported header, `.rs` file and `cargo:` crate for the name in the message.':
        'Zwei Registrierungen teilen sich in JavaScript einen Namen. Jede Sprache registriert in einen gemeinsamen Namensraum, daher kollidieren eine C++-`class Counter` in einer Header-Datei und ein Rust-`pub struct Counter` in einem `.rs`-Import, und die Seite bricht beim Start ab. Benenne eine der beiden um. Die andere Registrierung ist oft nicht dort, wo du sie erwartest: Durchsuche jede importierte Header-Datei, `.rs`-Datei und jedes `cargo:`-Crate nach dem Namen in der Meldung.',
    'SWIG fails to generate a binding': 'SWIG kann kein Binding generieren',
    'A `%feature` error or `Unable to find …` means the generated interface does not fit the header: write the `.i` file yourself, as [Custom bindings](/guide/custom-bindings/) shows.':
        'Ein `%feature`-Fehler oder `Unable to find …` bedeutet, dass das generierte Interface nicht zur Header-Datei passt: Schreib die `.i`-Datei selbst, wie [Eigene Bindings](/guide/custom-bindings/) zeigt.',
    'Runtime errors': 'Laufzeitfehler',
    'A multithreaded build on a host that does not send the isolation headers. Add COOP/COEP; see [Threads and workers](/guide/threads/#coop-coep).':
        'Ein Build mit mehreren Threads auf einem Server, der die Isolierungs-Header nicht sendet. Füge COOP/COEP hinzu; siehe [Threads und Worker](/guide/threads/#coop-coep).',
    'Mounting `/opfs/...` on the page thread. Use `initNative({ useWorker: true })`.':
        'Das Einbinden von `/opfs/...` im Thread der Seite. Nutze `initNative({ useWorker: true })`.',
    'OPFS is off: the default in `st` builds, or `fs: { opfs: false }`. Turn it on with `fs: { opfs: true }`, or write under `/memfs/...`.':
        'OPFS ist ausgeschaltet: der Standard in `st`-Builds oder `fs: { opfs: false }`. Schalte es mit `fs: { opfs: true }` ein oder schreibe unter `/memfs/...`.',
    'The C++ needed the network, a file under `/opfs`, a timer or a promise where it cannot wait: in a property, in `m.FS`, or in C++ that other C++ calls through JavaScript. Move that work into a function or a method that you `await`; see [C++ that waits](/reference/bindings/cpp/#jspi).':
        'Das C++ brauchte das Netzwerk, eine Datei unter `/opfs`, einen Timer oder ein Promise an einer Stelle, an der es nicht warten kann: in einer Eigenschaft, in `m.FS` oder in C++, das anderes C++ über JavaScript aufruft. Verschiebe diese Arbeit in eine Funktion oder Methode, die du mit `await` aufrufst; siehe [C++, das wartet](/reference/bindings/cpp/#jspi).',
    'They were written under `/memfs/`, which lasts for the session. Write them under `/opfs/<app>/` to keep them, in a worker with OPFS on; see [Files](/guide/files/).':
        'Sie wurden unter `/memfs/` geschrieben, das nur für die Sitzung besteht. Schreib sie unter `/opfs/<app>/`, um sie zu behalten, in einem Worker mit aktiviertem OPFS; siehe [Dateien](/guide/files/).',
    'The wasm heap hit its ceiling. Raise `-sINITIAL_MEMORY` or `-sMAXIMUM_MEMORY`, or stream the input instead of holding it all. Memory grows by default, so this usually means the design holds too much at once.':
        'Der wasm-Heap hat seine Obergrenze erreicht. Erhöhe `-sINITIAL_MEMORY` oder `-sMAXIMUM_MEMORY` oder streame die Eingabe, statt sie ganz zu halten. Speicher wächst standardmäßig, daher bedeutet das meist, dass der Entwurf zu viel auf einmal hält.',
    'A [binding rule](/guide/cpp/#rules) is broken, or the call came before `initNative()` resolved. Check the rules first, then the order.':
        'Eine [Binding-Regel](/guide/cpp/#rules) ist verletzt, oder der Aufruf kam, bevor `initNative()` aufgelöst war. Prüfe zuerst die Regeln, dann die Reihenfolge.',
    "In worker mode, construction returned a promise. Write `const c = await new X(...)`, and set `dts: 'promise'`. A module linked with [`-sJSPI`](/reference/bindings/cpp/#jspi) needs the `await` everywhere.":
        "Im Worker-Modus hat die Konstruktion ein Promise zurückgegeben. Schreibe `const c = await new X(...)` und setze `dts: 'promise'`. In einem mit [`-sJSPI`](/reference/bindings/cpp/#jspi) gelinkten Modul ist das `await` überall nötig.",
    'Calls hang forever with useWorker: true': 'Aufrufe hängen dauerhaft mit useWorker: true',
    'Either the worker never started (check the Network tab for the worker script), or the C++ in it is stuck in a loop (the Sources tab shows the worker).':
        'Entweder ist der Worker nie gestartet (prüfe im Tab „Network“, ob das Worker-Skript geladen wurde), oder das C++ darin steckt in einer Schleife fest (der Tab „Sources“ zeigt den Worker).',
    'Cross-cutting symptoms': 'Übergreifende Symptome',
    '**The streaming compile fails.** `wasm streaming compile failed` means either the host serves `.wasm` as `application/octet-stream` instead of `application/wasm`, or `mt` and `st` builds got mixed: clean and rebuild after switching.':
        '**Die Streaming-Kompilierung schlägt fehl.** `wasm streaming compile failed` bedeutet entweder, dass der Server `.wasm` als `application/octet-stream` statt als `application/wasm` ausliefert, oder dass `mt`- und `st`-Builds gemischt wurden: Räume nach dem Wechsel auf und baue neu.',
    '**The build succeeds but produces nothing.** Check that `platforms` and `output` select a compatible target and that the command line selects it too.':
        '**Der Build gelingt, erzeugt aber nichts.** Prüfe, dass `platforms` und `output` ein kompatibles Ziel wählen und dass auch die Befehlszeile es wählt.',
    '**Hot reload ignores a C++ change.** Restart the dev server, then check where `nativeDir` points: the plugins watch exactly those files.':
        '**Hot Reload ignoriert eine Änderung am C++.** Starte den Entwicklungsserver neu und prüfe dann, worauf `nativeDir` verweist: Die Plugins überwachen genau diese Dateien.',
    'When nothing above matches': 'Wenn nichts davon passt',
    'Check the [prerequisites](/guide/quick-start/#prerequisites): most odd build failures are a missing tool.':
        'Prüfe die [Voraussetzungen](/guide/quick-start/#prerequisites): Die meisten seltsamen Build-Fehler gehen auf ein fehlendes Tool zurück.',
    'Rerun the `crossbind` command with `DEBUG=1`: a failure prints its full error, stack and cause chain, which usually names the failing step.':
        'Führe den `crossbind`-Befehl erneut mit `DEBUG=1` aus: Ein Fehler gibt dann seine vollständige Meldung, seinen Stack und seine Ursachenkette aus, die meist den fehlschlagenden Schritt nennt.',
    'Reduce to the smallest reproducer: a fresh project with only the failing dependency.':
        'Reduziere auf das kleinste reproduzierbare Beispiel: ein frisches Projekt nur mit der fehlschlagenden Abhängigkeit.',
    'Search the error text in the source - error messages are unique enough to find where they are thrown.':
        'Suche den Fehlertext im Quellcode – Fehlermeldungen sind eindeutig genug, um zu finden, wo sie geworfen werden.',
    'File an issue when the error comes from the toolchain itself rather than from your configuration or the upstream library.':
        'Erstelle ein Issue, wenn der Fehler aus der Toolchain selbst kommt und nicht aus deiner Konfiguration oder der Upstream-Bibliothek.',
};
