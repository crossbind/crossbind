// The reference's "crossbind.build.js" page (src/reference/pages/config/crossbind-build.js) in Italian, keyed by its English.
export default {
    'Library recipes': 'Ricette delle librerie',
    'Describe how to build a library under library.recipe in the extension descriptor.':
        'Descrivi come compilare una libreria in library.recipe, nel descrittore dell’estensione.',
    'Describe how to build a library under `library.recipe` in the extension descriptor. Its paths start at the package root.':
        'Descrivi come compilare una libreria in `library.recipe`, nel descrittore dell’estensione. I suoi percorsi partono dalla radice del pacchetto.',
    'A local CMake library': 'Una libreria CMake locale',
    'Source trees': 'Alberi dei sorgenti',
    'A local directory or a download URL. A function can choose a source for a version or platform.':
        'Una directory locale o un URL di download. Una funzione può scegliere una sorgente per versione o per piattaforma.',
    'Required for a download. Pin the source version and verify the digest when updating it.':
        'Obbligatorio per un download. Fissa la versione dei sorgenti e verifica il digest quando la aggiorni.',
    'A local copy skips `.git`, `node_modules`, `.crossbind`, a `dist` next to a package.json, build, cache and output folders, the library’s own `outDir` and separate projects inside the package. A nested project has its own package.json and crossbind config. This also applies when the package is a subfolder of the source.':
        'Una copia locale salta `.git`, `node_modules`, `.crossbind`, un `dist` accanto a un package.json, le cartelle di build, di cache e di output, l’`outDir` della libreria stessa e i progetti separati all’interno del pacchetto. Un progetto annidato ha il proprio package.json e la propria configurazione crossbind. Questo vale anche quando il pacchetto è una sottocartella dei sorgenti.',
    'Prepare a copy': 'Preparare una copia',
    'Patch files applied to the prepared source.': 'File di patch applicati ai sorgenti preparati.',
    'Text changes, each with `files`, `find` and a string `replace`.':
        'Modifiche al testo, ciascuna con `files`, `find` e una stringa in `replace`.',
    'Map files from the package to paths inside the prepared source.':
        'Associa file del pacchetto a percorsi all’interno dei sorgenti preparati.',
    'Map files to destinations in the package.': 'Associa file a destinazioni nel pacchetto.',
    'Build the archive': 'Compilare l’archivio',
    'Arguments for the build system. A function can inspect the platform and the paths in `deps`.':
        'Argomenti per il sistema di build. Una funzione può esaminare la piattaforma e i percorsi in `deps`.',
    'Environment for the build tools.': 'Ambiente per gli strumenti di build.',
    'Use `cmake`, `configure` or `make` from `crossbind/kit`, or supply your own build function.':
        'Usa `cmake`, `configure` o `make` da `crossbind/kit`, oppure fornisci una tua funzione di build.',
    'The kit also provides `download`, `cacheDir`, `withLock`, `withLockSync`, `findFiles`, `writeIfChanged`, `copySource`, `joinPrograms`, `iconIco` and `iconPng`.':
        'Il kit fornisce anche `download`, `cacheDir`, `withLock`, `withLockSync`, `findFiles`, `writeIfChanged`, `copySource`, `joinPrograms`, `iconIco` e `iconPng`.',
    'Use `args` for project-specific configuration flags. Resolve dependency paths from `deps`, including packages supplied by package sources.':
        'Usa `args` per i flag di configurazione specifici del progetto. Risolvi i percorsi delle dipendenze da `deps`, compresi i pacchetti forniti dalle sorgenti di pacchetti.',
    Reuse: 'Riutilizzo',
    'Several targets may share one prepared tree. Changes to source or edits create a new tree. Once no target uses the old tree, the build can discard it.':
        'Più target possono condividere un unico albero preparato. Le modifiche ai sorgenti o alle modifiche al testo creano un nuovo albero. Quando nessun target usa più il vecchio albero, la build può scartarlo.',
    'Consumer builds': 'Build dei progetti che la usano',
    '[Override a recipe](/reference/config/overrides/#dependencies) to try a patch before publishing a new version.':
        '[Sostituisci una ricetta](/reference/config/overrides/#dependencies) per provare una patch prima di pubblicare una nuova versione.',
    Source: 'Codice sorgente',
};
