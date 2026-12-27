// The guide's "Files" page (src/guide/pages/files.js) in Italian, keyed by its English.
export default {
    'Where files live per runtime (OPFS, memory, the host disk) and how to open the files a user picks.':
        'Dove si trovano i file in ogni ambiente di esecuzione (OPFS, memoria, il disco della macchina) e come aprire i file scelti dall’utente.',
    "C++ wants paths. What a path means depends on where the module runs: the real disk in Node.js, an origin-private store or memory in the browser, and the isolate's memory on the edge.":
        'Il C++ vuole percorsi. Cosa significa un percorso dipende da dove gira il modulo: il disco reale in Node.js, un archivio privato dell’origine o la memoria nel browser, e la memoria dell’isolate sull’edge.',
    'The two browser roots': 'Le due radici del browser',
    'The Origin Private File System: files survive a reload. It needs `fs.opfs` on (the default in `mt` builds), the module in a worker, and a browser that supports it. An `st` build also needs [`-sJSPI`](/reference/bindings/cpp/#jspi).':
        'L’Origin Private File System: i file sopravvivono a un ricaricamento. Richiede `fs.opfs` attivo (il valore predefinito nelle build `mt`), il modulo in un worker e un browser che lo supporti. Una build `st` richiede anche [`-sJSPI`](/reference/bindings/cpp/#jspi).',
    "Memory: files last for the tab's session. Always there.":
        'Memoria: i file durano quanto la sessione della scheda. Sempre disponibile.',
    '`<app>` is `name` from `crossbind.config.js`. Browsers give OPFS its synchronous file access only in workers, so:':
        '`<app>` è `name` di `crossbind.config.js`. I browser danno a OPFS l’accesso sincrono ai file solo nei worker, quindi:',
    'OPFS requires useWorker: true': 'OPFS richiede useWorker: true',
    'Mounting `/opfs/...` on the page thread throws. Where the browser has no OPFS, blocks it, or lacks the JSPI an `st` build needs, the path falls back to `/memfs/` and the reason is logged: writes keep working but no longer persist.':
        'Montare `/opfs/...` sul thread della pagina lancia un errore. Dove il browser non ha OPFS, lo blocca o non ha il JSPI che serve a una build `st`, il percorso ripiega su `/memfs/` e il motivo viene registrato nel log: le scritture continuano a funzionare ma non sono più persistenti.',
    'Module helpers': 'Funzioni di supporto del modulo',
    'The virtual filesystem: `mkdirTree`, `writeFile`, `readFile` and the rest.':
        'Il file system virtuale: `mkdirTree`, `writeFile`, `readFile` e il resto.',
    'Returns `/opfs` or `/memfs`, for the current configuration.':
        'Restituisce `/opfs` o `/memfs`, in base alla configurazione attuale.',
    'Checks a path, falling back when OPFS is unavailable.':
        'Verifica un percorso, ripiegando quando OPFS non è disponibile.',
    'Creates `<start>/<app>/automounted/<random>` and returns it.':
        'Crea `<start>/<app>/automounted/<random>` e lo restituisce.',
    'Streams `File[]` into the filesystem and returns their paths.':
        'Trasferisce in streaming `File[]` nel file system e restituisce i loro percorsi.',
    "A file's contents as a `Uint8Array`.": 'Il contenuto di un file come `Uint8Array`.',
    'A recursive listing as `[{ path, size }]`.': 'Un elenco ricorsivo come `[{ path, size }]`.',
    'm.FS exists only after init': 'm.FS esiste solo dopo l’inizializzazione',
    'Use it after `initNative()` resolves, or in `onRuntimeInitialized`.':
        'Usalo quando la Promise di `initNative()` si è risolta, oppure in `onRuntimeInitialized`.',
    'Files the user picked': 'File scelti dall’utente',
    'A `File` from an `<input type=file>` has no path your C++ can open. `autoMountFiles` streams it in and returns paths that work, with no size limit beyond storage.':
        'Un `File` da un `<input type=file>` non ha un percorso che il tuo C++ possa aprire. `autoMountFiles` lo trasferisce in streaming e restituisce percorsi che funzionano, senza limiti di dimensione oltre allo spazio di archiviazione.',
    "Pass a second argument to mount into a known folder instead of a random one: `await m.autoMountFiles(files, '/opfs/myapp/uploads')`.":
        "Passa un secondo argomento per montare in una cartella nota invece che in una casuale: `await m.autoMountFiles(files, '/opfs/myapp/uploads')`.",
    'Getting results back to JavaScript': 'Restituire i risultati a JavaScript',
    'C++ writes to a path; JavaScript reads the bytes back:':
        'Il C++ scrive in un percorso; JavaScript rilegge i byte:',
    'Per-runtime cheat sheet': 'Promemoria per ambiente di esecuzione',
    "`/opfs` throws; `/memfs` lasts for the tab's session.":
        '`/opfs` lancia un errore; `/memfs` dura quanto la sessione della scheda.',
    "`/opfs` persists in `mt` builds and in `st` ones with `-sJSPI`, or falls back to `/memfs`; `/memfs` lasts for the tab's session.":
        '`/opfs` è persistente nelle build `mt` e in quelle `st` con `-sJSPI`, altrimenti ripiega su `/memfs`; `/memfs` dura quanto la sessione della scheda.',
    '`m.FS` reads and writes the real disk; `/memfs` is a folder in memory. `fsync` on a file of the disk returns once the system has the data, without forcing it to disk.':
        '`m.FS` legge e scrive sul disco reale; `/memfs` è una cartella in memoria. `fsync` su un file del disco ritorna quando il sistema ha i dati, senza forzarne la scrittura su disco.',
    '`m.FS` lives in memory and is gone with the isolate; there is no `/opfs`.':
        '`m.FS` sta in memoria e scompare con l’isolate; non c’è `/opfs`.',
    "C++ opens real files in the app's sandbox; there is no `m.FS`.":
        'Il C++ apre file reali nella sandbox dell’app; non c’è `m.FS`.',
    Pitfalls: 'Insidie',
    '**No worker, no OPFS.** Mounting `/opfs` on the page thread throws: keep the worker on (the browser default), or write under `/memfs/`.':
        '**Niente worker, niente OPFS.** Montare `/opfs` sul thread della pagina lancia un errore: tieni attivo il worker (l’impostazione predefinita del browser), oppure scrivi in `/memfs/`.',
    '**OPFS off.** An `/opfs/...` path throws too while OPFS is off, the default in `st` builds or with `fs: { opfs: false }`: `OPFS is disabled. Enable fs.opfs in config to mount under /opfs/.`':
        '**OPFS disattivato.** Anche un percorso `/opfs/...` lancia un errore mentre OPFS è disattivato, il valore predefinito nelle build `st` o con `fs: { opfs: false }`: `OPFS is disabled. Enable fs.opfs in config to mount under /opfs/.`',
    '**A path outside the app folder.** Writes to `/memfs/foo` work but sit outside `/memfs/<app>/`, which is cleaned up on terminate.':
        '**Un percorso fuori dalla cartella dell’app.** Le scritture in `/memfs/foo` funzionano ma restano fuori da `/memfs/<app>/`, che viene ripulita quando il modulo termina.',
    '**Expecting OPFS to cross origins.** It does not: files written by one origin are invisible to another.':
        '**Aspettarsi che OPFS attraversi le origini.** Non lo fa: i file scritti da un’origine sono invisibili a un’altra.',
    Files: 'File',
};
