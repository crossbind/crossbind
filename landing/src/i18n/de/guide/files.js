// The guide's "Files" page (src/guide/pages/files.js) in German, keyed by its English.
export default {
    'Where files live per runtime (OPFS, memory, the host disk) and how to open the files a user picks.':
        'Wo Dateien je Laufzeitumgebung liegen (OPFS, Arbeitsspeicher, die Festplatte des Rechners) und wie du die Dateien öffnest, die jemand auswählt.',
    "C++ wants paths. What a path means depends on where the module runs: the real disk in Node.js, an origin-private store or memory in the browser, and the isolate's memory on the edge.":
        'C++ will Pfade. Was ein Pfad bedeutet, hängt davon ab, wo das Modul läuft: die echte Festplatte in Node.js, ein ursprungsprivater Speicher oder der Arbeitsspeicher im Browser und der Arbeitsspeicher des Isolates in Edge-Laufzeitumgebungen.',
    'The two browser roots': 'Die zwei Wurzeln im Browser',
    'The Origin Private File System: files survive a reload. It needs `fs.opfs` on (the default in `mt` builds), the module in a worker, and a browser that supports it. An `st` build also needs [`-sJSPI`](/reference/bindings/cpp/#jspi).':
        'Das Origin Private File System: Dateien überstehen ein Neuladen. Es braucht `fs.opfs` eingeschaltet (der Standard in `mt`-Builds), das Modul in einem Worker und einen Browser, der es unterstützt. Ein `st`-Build braucht außerdem [`-sJSPI`](/reference/bindings/cpp/#jspi).',
    "Memory: files last for the tab's session. Always there.":
        'Arbeitsspeicher: Dateien halten für die Sitzung des Tabs. Immer vorhanden.',
    '`<app>` is `name` from `crossbind.config.js`. Browsers give OPFS its synchronous file access only in workers, so:':
        '`<app>` ist `name` aus `crossbind.config.js`. Browser erlauben den synchronen Dateizugriff von OPFS nur in Workern, daher gilt:',
    'OPFS requires useWorker: true': 'OPFS erfordert useWorker: true',
    'Mounting `/opfs/...` on the page thread throws. Where the browser has no OPFS, blocks it, or lacks the JSPI an `st` build needs, the path falls back to `/memfs/` and the reason is logged: writes keep working but no longer persist.':
        'Das Einbinden von `/opfs/...` im Thread der Seite wirft einen Fehler. Wo der Browser kein OPFS hat, es blockiert oder ihm das JSPI fehlt, das ein `st`-Build braucht, weicht der Pfad auf `/memfs/` aus, und der Grund wird protokolliert: Schreibvorgänge funktionieren weiter, bleiben aber nicht mehr erhalten.',
    'Module helpers': 'Hilfsfunktionen des Moduls',
    'The virtual filesystem: `mkdirTree`, `writeFile`, `readFile` and the rest.':
        'Das virtuelle Dateisystem: `mkdirTree`, `writeFile`, `readFile` und der Rest.',
    'Returns `/opfs` or `/memfs`, for the current configuration.':
        'Gibt `/opfs` oder `/memfs` zurück, je nach aktueller Konfiguration.',
    'Checks a path, falling back when OPFS is unavailable.':
        'Prüft einen Pfad und weicht aus, wenn OPFS nicht verfügbar ist.',
    'Creates `<start>/<app>/automounted/<random>` and returns it.':
        'Erstellt `<start>/<app>/automounted/<random>` und gibt es zurück.',
    'Streams `File[]` into the filesystem and returns their paths.':
        'Streamt `File[]` in das Dateisystem und gibt ihre Pfade zurück.',
    "A file's contents as a `Uint8Array`.": 'Der Inhalt einer Datei als `Uint8Array`.',
    'A recursive listing as `[{ path, size }]`.': 'Eine rekursive Auflistung als `[{ path, size }]`.',
    'm.FS exists only after init': 'm.FS existiert erst nach der Initialisierung',
    'Use it after `initNative()` resolves, or in `onRuntimeInitialized`.':
        'Nutze es, nachdem `initNative()` aufgelöst ist, oder in `onRuntimeInitialized`.',
    'Files the user picked': 'Dateien, die jemand ausgewählt hat',
    'A `File` from an `<input type=file>` has no path your C++ can open. `autoMountFiles` streams it in and returns paths that work, with no size limit beyond storage.':
        'Ein `File` aus einem `<input type=file>` hat keinen Pfad, den dein C++ öffnen kann. `autoMountFiles` streamt es hinein und gibt Pfade zurück, die funktionieren, ohne Größengrenze außer dem verfügbaren Speicher.',
    "Pass a second argument to mount into a known folder instead of a random one: `await m.autoMountFiles(files, '/opfs/myapp/uploads')`.":
        "Übergib ein zweites Argument, um in einen bekannten Ordner statt in einen zufälligen einzubinden: `await m.autoMountFiles(files, '/opfs/myapp/uploads')`.",
    'Getting results back to JavaScript': 'Ergebnisse zurück nach JavaScript holen',
    'C++ writes to a path; JavaScript reads the bytes back:':
        'C++ schreibt in einen Pfad; JavaScript liest die Bytes zurück:',
    'Per-runtime cheat sheet': 'Spickzettel je Laufzeitumgebung',
    "`/opfs` throws; `/memfs` lasts for the tab's session.":
        '`/opfs` wirft einen Fehler; `/memfs` hält für die Sitzung des Tabs.',
    "`/opfs` persists in `mt` builds and in `st` ones with `-sJSPI`, or falls back to `/memfs`; `/memfs` lasts for the tab's session.":
        '`/opfs` bleibt in `mt`-Builds und in `st`-Builds mit `-sJSPI` erhalten oder weicht auf `/memfs` aus; `/memfs` hält für die Sitzung des Tabs.',
    '`m.FS` reads and writes the real disk; `/memfs` is a folder in memory. `fsync` on a file of the disk returns once the system has the data, without forcing it to disk.':
        '`m.FS` liest und schreibt die echte Festplatte; `/memfs` ist ein Ordner im Speicher. `fsync` auf einer Datei der Festplatte kehrt zurück, sobald das System die Daten hat, ohne sie auf die Festplatte zu zwingen.',
    '`m.FS` lives in memory and is gone with the isolate; there is no `/opfs`.':
        '`m.FS` liegt im Arbeitsspeicher und verschwindet mit dem Isolate; es gibt kein `/opfs`.',
    "C++ opens real files in the app's sandbox; there is no `m.FS`.":
        'C++ öffnet echte Dateien in der Sandbox der App; es gibt kein `m.FS`.',
    Pitfalls: 'Stolperfallen',
    '**No worker, no OPFS.** Mounting `/opfs` on the page thread throws: keep the worker on (the browser default), or write under `/memfs/`.':
        '**Kein Worker, kein OPFS.** Das Einbinden von `/opfs` im Thread der Seite wirft einen Fehler: Lass den Worker eingeschaltet (der Standard im Browser) oder schreibe unter `/memfs/`.',
    '**OPFS off.** An `/opfs/...` path throws too while OPFS is off, the default in `st` builds or with `fs: { opfs: false }`: `OPFS is disabled. Enable fs.opfs in config to mount under /opfs/.`':
        '**OPFS aus.** Ein `/opfs/...`-Pfad wirft ebenfalls einen Fehler, solange OPFS aus ist, der Standard in `st`-Builds oder mit `fs: { opfs: false }`: `OPFS is disabled. Enable fs.opfs in config to mount under /opfs/.`',
    '**A path outside the app folder.** Writes to `/memfs/foo` work but sit outside `/memfs/<app>/`, which is cleaned up on terminate.':
        '**Ein Pfad außerhalb des App-Ordners.** Schreibvorgänge nach `/memfs/foo` funktionieren, liegen aber außerhalb von `/memfs/<app>/`, das beim Beenden aufgeräumt wird.',
    '**Expecting OPFS to cross origins.** It does not: files written by one origin are invisible to another.':
        '**OPFS über Ursprünge hinweg erwarten.** Das geht nicht: Dateien, die ein Ursprung geschrieben hat, sind für einen anderen unsichtbar.',
    Files: 'Dateien',
};
