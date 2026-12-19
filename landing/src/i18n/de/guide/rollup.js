// The guide's "Rollup" page (src/guide/pages/rollup.js) in German, keyed by its English.
export default {
    Rollup: 'Rollup',
    'Build a library or a tool with Rollup or Rolldown and crossbind(): headers as modules, a watch of the native sources, and the glue beside the bundle.':
        'Baue eine Bibliothek oder ein Tool mit Rollup oder Rolldown und crossbind(): Header-Dateien als Module, eine Überwachung der nativen Quellen und der Glue-Code neben dem Bundle.',
    "For a library or a tool you bundle with Rollup or Rolldown directly. An app wants [Vite](/guide/vite/) instead, which runs Rollup's plugin hooks, crossbind's among them, with a dev server and the isolation headers.":
        'Für eine Bibliothek oder ein Tool, das du direkt mit Rollup oder Rolldown bündelst. Eine App nimmt besser [Vite](/guide/vite/), das die Plugin-Hooks von Rollup ausführt, darunter die von crossbind, mit einem Entwicklungsserver und den Isolations-Headern.',
    'Set up': 'Einrichtung',
    'Rolldown takes the same `crossbind()` in `rolldown.config.js`. It resolves packages itself, so it needs no node-resolve plugin.':
        'Rolldown nimmt dasselbe `crossbind()` in `rolldown.config.js` an. Es löst Pakete selbst auf und braucht daher kein node-resolve-Plugin.',
    'What the plugin does': 'Was das Plugin tut',
    "Leaves `/crossbind.js`, the glue, out of the bundle, which loads it as it runs, and resolves `cargo:` imports and dependencies' headers to their files.":
        'Lässt `/crossbind.js`, den Glue-Code, aus dem Bundle heraus, das ihn zur Laufzeit lädt, und löst `cargo:`-Importe und die Header-Dateien von Abhängigkeiten zu ihren Dateien auf.',
    'Turns each header and `.rs` file into the JavaScript of its bindings.':
        'Wandelt jede Header-Datei und jede `.rs`-Datei in das JavaScript ihrer Bindings um.',
    "Builds the dependencies, and adds the native sources, `nativeDir`, to Rollup's watch.":
        'Baut die Abhängigkeiten und fügt die nativen Quellen, `nativeDir`, zur Überwachung von Rollup hinzu.',
    'Links the wasm, and emits `crossbind.js`, `crossbind.wasm` and `crossbind.data.txt` as assets of the bundle.':
        'Linkt das wasm und gibt `crossbind.js`, `crossbind.wasm` und `crossbind.data.txt` als Assets des Bundles aus.',
    'Plain Rollup has no base path, so the bundle loads them from the site root. It has no dev server either: `rollup -c -w` builds the wasm again when a native file changes, and nothing reloads a page.':
        'Reines Rollup hat keinen Basispfad, daher lädt das Bundle sie aus dem Stammverzeichnis der Website. Es hat auch keinen Entwicklungsserver: `rollup -c -w` baut das wasm erneut, wenn sich eine native Datei ändert, und nichts lädt eine Seite neu.',
    "As an app's page": 'Als Seite einer App',
    "For an [app](/guide/apps/), `crossbind build` runs `rollup -c` or `rolldown -c`. Include a Rolldown config file to select Rolldown. If both configs exist, set `page: 'rolldown'` or `page: 'rollup'`. See [Page tool](/reference/cli/app/#tool) for the commands each tool runs.":
        "Für eine [App](/guide/apps/) führt `crossbind build` `rollup -c` oder `rolldown -c` aus. Lege eine Rolldown-Konfigurationsdatei an, um Rolldown zu wählen. Gibt es beide Konfigurationen, setze `page: 'rolldown'` oder `page: 'rollup'`. Welche Befehle jedes Tool ausführt, steht unter [Seiten-Tool](/reference/cli/app/#tool).",
    '`crossbind app dev` serves the page and runs the build command again when a file changes. If the build fails, the app keeps showing the last working page.':
        '`crossbind app dev` liefert die Seite aus und führt den Build-Befehl erneut aus, wenn sich eine Datei ändert. Schlägt der Build fehl, zeigt die App weiter die letzte funktionierende Seite.',
    "The app receives the entire `output.dir` folder or the folder containing `output.file`. Files left over from earlier builds go into the app too. Use a clean folder for the page and keep the app outside it with `outDir: 'release'`.":
        "Die App erhält den gesamten Ordner `output.dir` oder den Ordner, der `output.file` enthält. Dateien aus früheren Builds landen ebenfalls in der App. Verwende einen sauberen Ordner für die Seite und halte die App mit `outDir: 'release'` außerhalb davon.",
    Threads: 'Threads',
    "A library built with `threading: 'mt'` needs the isolation headers wherever it runs, and Rollup only writes the bundle: the app that uses it sends them ([Threads and workers](/guide/threads/#coop-coep)).":
        "Eine mit `threading: 'mt'` gebaute Bibliothek braucht die Isolations-Header überall, wo sie läuft, und Rollup schreibt nur das Bundle: Die App, die sie verwendet, sendet sie ([Threads und Worker](/guide/threads/#coop-coep)).",
    'Check it': 'Prüfen',
    '`npx rollup -c` runs without errors, and `dist/` holds your bundle, `crossbind.js` and `crossbind.wasm`.':
        '`npx rollup -c` läuft ohne Fehler, und `dist/` enthält dein Bundle, `crossbind.js` und `crossbind.wasm`.',
    'With `-w`, editing a `.cpp` file builds again.':
        'Mit `-w` löst eine Änderung an einer `.cpp`-Datei einen neuen Build aus.',
    'A project that uses the library calls it: `await initNative()`, then the function.':
        'Ein Projekt, das die Bibliothek verwendet, ruft sie auf: `await initNative()`, dann die Funktion.',
    Pitfalls: 'Stolperfallen',
    '**Native sources elsewhere.** The watch takes `nativeDir`, `src/native` unless set: sources moved elsewhere need it set, or their edits build nothing.':
        '**Native Quellen anderswo.** Die Überwachung nimmt `nativeDir`, ohne Angabe `src/native`: Verschobene Quellen brauchen die Einstellung, sonst lösen ihre Änderungen keinen Build aus.',
    '**An IIFE or UMD library for Node.** The loader expects standard modules: use `esm` or `cjs`.':
        '**Eine IIFE- oder UMD-Bibliothek für Node.** Der Loader erwartet Standardmodule: Verwende `esm` oder `cjs`.',
    '**The glue bundled into the library.** The plugin leaves `/crossbind.js` out, so the project that uses the library loads the built one: do not bundle it.':
        '**Der Glue-Code im Bundle der Bibliothek.** Das Plugin lässt `/crossbind.js` heraus, damit das Projekt, das die Bibliothek verwendet, den gebauten lädt: Bündle ihn nicht.',
};
