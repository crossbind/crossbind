// The guide's "Files" page (src/guide/pages/files.js) in French, keyed by its English.
export default {
    'Where files live per runtime (OPFS, memory, the host disk) and how to open the files a user picks.':
        'Où se trouvent les fichiers selon l’environnement d’exécution (OPFS, mémoire, disque de la machine) et comment ouvrir les fichiers choisis dans la page.',
    "C++ wants paths. What a path means depends on where the module runs: the real disk in Node.js, an origin-private store or memory in the browser, and the isolate's memory on the edge.":
        'Le C++ veut des chemins. Ce que désigne un chemin dépend de l’endroit où s’exécute le module\u00a0: le vrai disque dans Node.js, un stockage privé de l’origine ou la mémoire dans le navigateur, et la mémoire de l’isolate dans les environnements edge.',
    'The two browser roots': 'Les deux racines du navigateur',
    'The Origin Private File System: files survive a reload. It needs `fs.opfs` on (the default in `mt` builds), the module in a worker, and a browser that supports it. An `st` build also needs [`-sJSPI`](/reference/bindings/cpp/#jspi).':
        'Le système de fichiers d’origine privé (OPFS)\u00a0: les fichiers survivent à un rechargement. Il faut l’option `fs.opfs` activée (par défaut dans les builds `mt`), le module dans un worker et un navigateur qui le prend en charge. Un build `st` a aussi besoin de [`-sJSPI`](/reference/bindings/cpp/#jspi).',
    "Memory: files last for the tab's session. Always there.":
        'La mémoire\u00a0: les fichiers durent le temps de la session de l’onglet. Toujours disponible.',
    '`<app>` is `name` from `crossbind.config.js`. Browsers give OPFS its synchronous file access only in workers, so:':
        '`<app>` est la valeur `name` de `crossbind.config.js`. Les navigateurs ne donnent à OPFS son accès synchrone aux fichiers que dans les workers, donc\u00a0:',
    'OPFS requires useWorker: true': 'OPFS exige useWorker: true',
    'Mounting `/opfs/...` on the page thread throws. Where the browser has no OPFS, blocks it, or lacks the JSPI an `st` build needs, the path falls back to `/memfs/` and the reason is logged: writes keep working but no longer persist.':
        'Monter `/opfs/...` sur le thread de la page lève une exception. Là où le navigateur n’a pas OPFS, le bloque, ou n’a pas le JSPI dont un build `st` a besoin, le chemin se replie sur `/memfs/` et la raison est écrite dans le journal\u00a0: les écritures fonctionnent toujours, mais ne persistent plus.',
    'Module helpers': 'Utilitaires du module',
    'The virtual filesystem: `mkdirTree`, `writeFile`, `readFile` and the rest.':
        'Le système de fichiers virtuel\u00a0: `mkdirTree`, `writeFile`, `readFile` et les autres.',
    'Returns `/opfs` or `/memfs`, for the current configuration.':
        'Renvoie `/opfs` ou `/memfs`, selon la configuration en cours.',
    'Checks a path, falling back when OPFS is unavailable.':
        'Vérifie un chemin, avec un repli quand OPFS n’est pas disponible.',
    'Creates `<start>/<app>/automounted/<random>` and returns it.':
        'Crée `<start>/<app>/automounted/<random>` et le renvoie.',
    'Streams `File[]` into the filesystem and returns their paths.':
        'Copie en flux les `File[]` dans le système de fichiers et renvoie leurs chemins.',
    "A file's contents as a `Uint8Array`.": 'Le contenu d’un fichier sous forme de tableau `Uint8Array`.',
    'A recursive listing as `[{ path, size }]`.': 'Une liste récursive au format `[{ path, size }]`.',
    'm.FS exists only after init': 'm.FS n’existe qu’après l’initialisation',
    'Use it after `initNative()` resolves, or in `onRuntimeInitialized`.':
        'Utilisez-le une fois résolue la promesse renvoyée par `initNative()`, ou dans `onRuntimeInitialized`.',
    'Files the user picked': 'Fichiers choisis dans la page',
    'A `File` from an `<input type=file>` has no path your C++ can open. `autoMountFiles` streams it in and returns paths that work, with no size limit beyond storage.':
        'Un `File` issu d’un `<input type=file>` n’a pas de chemin que votre C++ puisse ouvrir. `autoMountFiles` le copie en flux et renvoie des chemins utilisables, sans autre limite de taille que celle du stockage.',
    "Pass a second argument to mount into a known folder instead of a random one: `await m.autoMountFiles(files, '/opfs/myapp/uploads')`.":
        "Passez un second argument pour monter les fichiers dans un dossier connu plutôt que dans un dossier aléatoire\u00a0: `await m.autoMountFiles(files, '/opfs/myapp/uploads')`.",
    'Getting results back to JavaScript': 'Récupérer les résultats en JavaScript',
    'C++ writes to a path; JavaScript reads the bytes back:':
        'Le C++ écrit dans un chemin\u202f; JavaScript relit les octets\u00a0:',
    'Per-runtime cheat sheet': 'Aide-mémoire par environnement',
    "`/opfs` throws; `/memfs` lasts for the tab's session.":
        '`/opfs` lève une exception\u202f; `/memfs` dure le temps de la session de l’onglet.',
    "`/opfs` persists in `mt` builds and in `st` ones with `-sJSPI`, or falls back to `/memfs`; `/memfs` lasts for the tab's session.":
        '`/opfs` persiste dans les builds `mt` et dans les builds `st` avec `-sJSPI`, ou se replie sur `/memfs`\u202f; `/memfs` dure le temps de la session de l’onglet.',
    '`m.FS` reads and writes the real disk; `/memfs` is a folder in memory. `fsync` on a file of the disk returns once the system has the data, without forcing it to disk.':
        '`m.FS` lit et écrit sur le vrai disque\u202f; `/memfs` est un dossier en mémoire. `fsync` sur un fichier du disque rend la main une fois que le système a les données, sans forcer leur écriture sur le disque.',
    '`m.FS` lives in memory and is gone with the isolate; there is no `/opfs`.':
        '`m.FS` vit en mémoire et disparaît avec l’isolate\u202f; il n’y a pas de `/opfs`.',
    "C++ opens real files in the app's sandbox; there is no `m.FS`.":
        'Le C++ ouvre de vrais fichiers dans le bac à sable de l’app\u202f; il n’y a pas de `m.FS`.',
    Pitfalls: 'Pièges',
    '**No worker, no OPFS.** Mounting `/opfs` on the page thread throws: keep the worker on (the browser default), or write under `/memfs/`.':
        '**Pas de worker, pas d’OPFS.** Monter `/opfs` sur le thread de la page lève une exception\u00a0: gardez le worker activé (par défaut dans le navigateur), ou écrivez sous `/memfs/`.',
    '**OPFS off.** An `/opfs/...` path throws too while OPFS is off, the default in `st` builds or with `fs: { opfs: false }`: `OPFS is disabled. Enable fs.opfs in config to mount under /opfs/.`':
        '**OPFS désactivé.** Un chemin `/opfs/...` lève lui aussi une exception tant qu’OPFS est désactivé, ce qui est le cas par défaut dans les builds `st` ou avec `fs: { opfs: false }`\u00a0: `OPFS is disabled. Enable fs.opfs in config to mount under /opfs/.`',
    '**A path outside the app folder.** Writes to `/memfs/foo` work but sit outside `/memfs/<app>/`, which is cleaned up on terminate.':
        '**Un chemin hors du dossier de l’app.** Les écritures dans `/memfs/foo` fonctionnent, mais se trouvent hors de `/memfs/<app>/`, qui est nettoyé à l’arrêt.',
    '**Expecting OPFS to cross origins.** It does not: files written by one origin are invisible to another.':
        '**Croire qu’OPFS se partage entre origines.** Ce n’est pas le cas\u00a0: les fichiers écrits par une origine sont invisibles pour une autre.',
    Files: 'Fichiers',
};
