// The guide's "Customizing a build" page (src/guide/pages/customizing-a-build.js) in Italian, keyed by its English.
export default {
    'Customizing a build': 'Personalizzare una build',
    "Change what crossbind builds: a setting per target, a dependency built your way, or a library's own recipe, starting with the least invasive.":
        'Cambia ciò che crossbind compila: un’impostazione per target, una dipendenza compilata a modo tuo o la ricetta di una libreria, partendo dalla meno invasiva.',
    'crossbind picks a default for every build flag, environment variable, path and toolchain. When one does not fit, change the least you can: a `targetSpecs` entry before a dependency override, and an override before a recipe of your own.':
        'crossbind sceglie un valore predefinito per ogni flag di build, variabile d’ambiente, percorso e toolchain. Quando uno non va bene, cambia il meno possibile: una voce di `targetSpecs` prima di un override di una dipendenza, e un override prima di una ricetta tua.',
    'Start with the least invasive': 'Partire dalla soluzione meno invasiva',
    'Each override makes the build differ from the default in a way that is easy to miss: a `crossbind.build.js` hook doing what `targetSpecs[].specs.binary.emccFlags` could do makes the project harder to keep and to reason about. In order of preference:':
        'Ogni override fa differire la build da quella predefinita in un modo facile da non notare: un hook di `crossbind.build.js` che fa ciò che `targetSpecs[].specs.binary.emccFlags` potrebbe fare rende il progetto più difficile da mantenere e da capire. In ordine di preferenza:',
    'No override: restate the constraint as a [target filter](/reference/config/overrides/#layer-1-target-filter-narrow-the-build-matrix).':
        'Nessun override: riformula il vincolo come [filtro di target](/reference/config/overrides/#layer-1-target-filter-narrow-the-build-matrix).',
    "`targetSpecs[].specs`, for a declarative change per target, the running module's environment variables included ([targetSpecs](/reference/config/crossbind-config/#target-specs)).":
        '`targetSpecs[].specs`, per una modifica dichiarativa per target, comprese le variabili d’ambiente del modulo in esecuzione ([targetSpecs](/reference/config/crossbind-config/#target-specs)).',
    "`crossbind.build.js` hooks, which a library's author writes to fetch its source and run its build ([below](#recipes)).":
        'Gli hook di `crossbind.build.js`, che l’autore di una libreria scrive per scaricarne il sorgente ed eseguirne la build ([sotto](#recipes)).',
    "`~/.crossbind/config.json`, for this machine's defaults.":
        '`~/.crossbind/config.json`, per i valori predefiniti di questa macchina.',
    'You want to': 'Vuoi',
    Use: 'Utilizzo',
    'Change something for every build': 'Cambiare qualcosa per ogni build',
    'Probably nothing: a `targetSpecs` entry with a precise filter':
        'Probabilmente niente: una voce di `targetSpecs` con un filtro preciso',
    'Change something for one platform, runtime or build type':
        'Cambiare qualcosa per una piattaforma, un runtime o un tipo di build',
    'A `targetSpecs` entry with that filter': 'Una voce di `targetSpecs` con quel filtro',
    'Pass an environment variable to the running module': 'Passare una variabile d’ambiente al modulo in esecuzione',
    '`targetSpecs[].specs.env`, a function where it depends on the state':
        '`targetSpecs[].specs.env`, una funzione quando dipende dallo stato',
    'Build a dependency another way, or leave it out': 'Compilare una dipendenza in un altro modo, o escluderla',
    '`overrides` or `without` in `crossbind.config.js` ([below](#dependencies))':
        '`overrides` o `without` in `crossbind.config.js` ([sotto](#dependencies))',
    'Patch the source of a library you wrap': 'Applicare una patch al sorgente di una libreria che incapsuli',
    '`replaceList` or `sourceReplaceList` in its `crossbind.build.js`':
        '`replaceList` o `sourceReplaceList` nel suo `crossbind.build.js`',
    'Set the Xcode team, or pick a runner other than Docker':
        'Impostare il team Xcode, o scegliere un runner diverso da Docker',
    'Every override point, with what it changes and an example: [Override points](/reference/config/overrides/).':
        'Ogni punto di override, con ciò che cambia e un esempio: [Punti di sostituzione](/reference/config/overrides/).',
    'Build a dependency your way': 'Compilare una dipendenza a modo tuo',
    "An app that needs a library, as `@crossbind/extension-zlib`, built otherwise than its published prebuilt (another version, more build flags, patched sources, a feature its prebuilt lacks), or left out or replaced, says so with `overrides` and `without` in its `crossbind.config.js`. crossbind then rebuilds the named libraries from source on every platform, wasm through the bundler plugins, Android through the React Native Gradle plugin and iOS through `pod install`, and links them instead of the prebuilt ones. Both are read in the project being built alone: a library's own config changes nothing for the app that links it.":
        'Un’app che ha bisogno di una libreria, come `@crossbind/extension-zlib`, compilata diversamente dalla sua versione precompilata pubblicata (un’altra versione, più flag di build, sorgenti con patch, una feature che la precompilata non ha), oppure esclusa o sostituita, lo dichiara con `overrides` e `without` nel suo `crossbind.config.js`. crossbind ricompila allora dai sorgenti le librerie indicate su ogni piattaforma, wasm tramite i plugin del bundler, Android tramite il plugin Gradle di React Native e iOS tramite `pod install`, e collega queste al posto di quelle precompilate. Entrambi vengono letti solo nel progetto in compilazione: la configurazione di una libreria non cambia nulla per l’app che la collega.',
    "A library's own features, as `gdal({ features: { jpeg2000: true, curl: false } })`, need no override: its call asks for them, and a prebuilt built otherwise rebuilds from source as one with a recipe override does ([Libraries](/reference/extension-api/libraries/#libraries)).":
        'Le feature di una libreria, come `gdal({ features: { jpeg2000: true, curl: false } })`, non richiedono alcun override: la sua chiamata le richiede, e una precompilata compilata diversamente viene ricompilata dai sorgenti come accade con un override della ricetta ([Librerie](/reference/extension-api/libraries/#libraries)).',
    "Overridable recipe keys: `nativeVersion`, `getURL`, `buildType`, `env`, `copyToSource`, `copyToDist`, `beforeRun`, `useIOSCMake`, `sourceReplaceList`, `getExtraLibs`, `replaceList` (append by default; `{ set: [...] }` to replace), `getBuildParams` (chained: receives the base recipe function first, then the recipe's own arguments, which it must pass on to `base`), `targetSpecs`, `export`.":
        'Chiavi della ricetta che si possono sovrascrivere: `nativeVersion`, `getURL`, `buildType`, `env`, `copyToSource`, `copyToDist`, `beforeRun`, `useIOSCMake`, `sourceReplaceList`, `getExtraLibs`, `replaceList` (aggiunge per impostazione predefinita; `{ set: [...] }` per sostituire), `getBuildParams` (concatenato: riceve prima la funzione della ricetta di base, poi gli argomenti della ricetta stessa, che deve passare a `base`), `targetSpecs`, `export`.',
    'One-off rebuilds without a file: `CROSSBIND_REBUILD_DEPS=all` (or a comma-separated name list) as an environment variable, or `crossbind build --rebuild-deps <names>`.':
        'Ricompilazioni una tantum senza un file: `CROSSBIND_REBUILD_DEPS=all` (o un elenco di nomi separati da virgole) come variabile d’ambiente, oppure `crossbind build --rebuild-deps <names>`.',
    "In a library's own build, an override or a `without` that changes a dependency is said at each build, and stops the build npm runs before publishing (`prepublishOnly`, `prepack`): its users would link the dependency as its recipe says. The old `crossbind.overrides.js` stops the build, naming where its entries go now.":
        'Nella build di una libreria, un override o un `without` che cambia una dipendenza viene segnalato a ogni build e ferma la build che npm esegue prima della pubblicazione (`prepublishOnly`, `prepack`): chi la usa collegherebbe la dipendenza come dice la sua ricetta. Il vecchio `crossbind.overrides.js` ferma la build, indicando dove vanno ora le sue voci.',
    'How a rebuild works': 'Come funziona una ricompilazione',
    "The build compiles the dependency from source into `<app>/.crossbind/deps/<name>/` and writes a `.crossbind-rebuild.json` marker, keyed by a hash of its name, `nativeVersion`, package version and override. A new release of the dependency's package rebuilds it, since its recipe can build the same upstream release otherwise, as one that adds a patch does.":
        'La build compila la dipendenza dai sorgenti in `<app>/.crossbind/deps/<name>/` e scrive un marcatore `.crossbind-rebuild.json`, la cui chiave è un hash del nome, di `nativeVersion`, della versione del pacchetto e dell’override. Una nuova release del pacchetto della dipendenza la ricompila, poiché la sua ricetta può compilare la stessa release upstream in un altro modo, come fa una che aggiunge una patch.',
    "Every config load takes a marker whose key still matches, and the dependency's paths switch to the rebuilt `dist`. This holds across processes: Android rebuilds as Gradle configures, and CMake's configure step picks the new paths up.":
        'Ogni caricamento della configurazione accetta un marcatore la cui chiave corrisponde ancora, e i percorsi della dipendenza passano al `dist` ricompilato. Questo vale tra processi diversi: Android ricompila mentre Gradle esegue la configurazione, e il passaggio di configurazione di CMake rileva i nuovi percorsi.',
    "The Android plugin passes a stamp of the rebuilt set to CMake (`-DCROSSBIND_DEPS_STAMP`), so changing the overrides runs CMake's configure again, with no `.cxx` folder to clean by hand.":
        'Il plugin Android passa a CMake un timbro dell’insieme ricompilato (`-DCROSSBIND_DEPS_STAMP`), così cambiare gli override esegue di nuovo la configurazione di CMake, senza alcuna cartella `.cxx` da pulire a mano.',
    'Rebuilds go target by target: adding a platform or an ABI later compiles only the missing targets. Builds of the same dependency at once wait for each other on a lock file (`<name>.lock`).':
        'Le ricompilazioni procedono target per target: aggiungere in seguito una piattaforma o un’ABI compila solo i target mancanti. Le build contemporanee della stessa dipendenza si attendono a vicenda su un file di lock (`<name>.lock`).',
    'Removing an override': 'Rimuovere un override',
    "An override that changes the recipe, anything beyond `rebuild: true`, changes the marker's key, so deleting it goes back to the prebuilt artifacts at the next build.":
        'Un override che cambia la ricetta, qualsiasi cosa oltre a `rebuild: true`, cambia la chiave del marcatore, quindi eliminarlo riporta agli artefatti precompilati alla build successiva.',
    'A bare `{ rebuild: true }` has the key of no override, as its output is the same, so its artifacts stay in use after you delete it. To bring the prebuilt ones back, drop the cache:':
        'Un semplice `{ rebuild: true }` ha la chiave di nessun override, poiché il suo output è lo stesso, quindi i suoi artefatti restano in uso dopo che lo elimini. Per riavere quelli precompilati, elimina la cache:',
    'Sharp edges': 'Insidie',
    '**Override functions are keyed by their source text.** A value they capture from outside does not change the key, so editing it keeps the old cache: write every value inside the function.':
        '**Le funzioni di override hanno come chiave il loro testo sorgente.** Un valore che catturano dall’esterno non cambia la chiave, quindi modificarlo mantiene la vecchia cache: scrivi ogni valore dentro la funzione.',
    'An incomplete rebuild, as one a killed build left or one without `dist/prebuilt/CMakeLists.txt`, counts as missing and builds again; a process that only reads it logs a line and falls back to the prebuilt artifacts.':
        'Una ricompilazione incompleta, come quella lasciata da una build interrotta o una senza `dist/prebuilt/CMakeLists.txt`, conta come mancante e viene compilata di nuovo; un processo che si limita a leggerla scrive una riga nel log e ripiega sugli artefatti precompilati.',
    'A dependency without a `crossbind.build` recipe, which publishes no source build, logs `using prebuilt` and is not rebuilt.':
        'Una dipendenza senza una ricetta `crossbind.build`, che non pubblica alcuna build dai sorgenti, scrive `using prebuilt` nel log e non viene ricompilata.',
    "**iOS takes overrides as the pods install:** the podspec's prepare command runs the rebuild and vendors the xcframework. After changing `overrides` or `without`, run `pod install` again, as an Xcode build alone keeps the previous artifacts.":
        '**iOS applica gli override durante l’installazione dei pod:** il comando di preparazione del podspec esegue la ricompilazione e include l’xcframework. Dopo aver cambiato `overrides` o `without`, esegui di nuovo `pod install`, perché una build di Xcode da sola mantiene gli artefatti precedenti.',
    "A library's recipe": 'La ricetta di una libreria',
    "A library's `crossbind.build.js` says how to fetch and build the upstream code it wraps; an app never writes one. In crossbind's own libraries each platform variant has one, at `extensions/<name>/<platform>/crossbind.build.js`, which imports or extends the shared recipe in `extensions/<name>/base/build.mjs`. The build merges its exports into `config.build` of the `crossbind.config.js` beside it.":
        'Il file `crossbind.build.js` di una libreria dice come scaricare e compilare il codice upstream che incapsula; un’app non ne scrive mai uno. Nelle librerie di crossbind ogni variante di piattaforma ne ha uno, in `extensions/<name>/<platform>/crossbind.build.js`, che importa o estende la ricetta condivisa in `extensions/<name>/base/build.mjs`. La build unisce le sue esportazioni in `config.build` del file `crossbind.config.js` che gli sta accanto.',
    'You need to': 'Devi',
    'Download an upstream tarball': 'Scaricare un tarball upstream',
    'Pass CMake or configure flags': 'Passare flag a CMake o a configure',
    'Patch source files between the download and the build':
        'Applicare patch ai file sorgente tra il download e la build',
    '`replaceList`, or `sourceReplaceList` per target in a `configure` build':
        '`replaceList`, oppure `sourceReplaceList` per target in una build `configure`',
    'Backport an upstream fix the pinned release lacks':
        'Riportare (backport) una correzione upstream che manca alla release fissata',
    'Start with the simplest hook that works: most libraries need only `getURL`, `buildType` and `getBuildParams`. zlib, the smallest:':
        'Inizia dall’hook più semplice che funziona: la maggior parte delle librerie richiede solo `getURL`, `buildType` e `getBuildParams`. zlib, la più piccola:',
    "An autotools build, as OpenSSL's, names its configure program and passes flags per platform:":
        'Una build autotools, come quella di OpenSSL, indica il suo programma configure e passa i flag per piattaforma:',
    "`replaceList` patches the extracted source once, for every target. A `configure` build can also patch each target's copy: `sourceReplaceList(target, depPaths)` runs after the source is copied into the target's build directory, and its `paths` are relative to that directory.":
        '`replaceList` applica la patch al sorgente estratto una sola volta, per ogni target. Una build `configure` può anche applicare patch alla copia di ogni target: `sourceReplaceList(target, depPaths)` viene eseguito dopo che il sorgente è stato copiato nella cartella di build del target, e i suoi `paths` sono relativi a quella cartella.',
    'Every hook, with its arguments: [crossbind.build.js](/reference/config/crossbind-build/), and the `state` and `target` they receive: [Build state and targets](/reference/config/build-state/). Making a library package of your own: [Publishing a library](/guide/publishing-a-library/).':
        'Ogni hook, con i suoi argomenti: [crossbind.build.js](/reference/config/crossbind-build/), e lo `state` e il `target` che ricevono: [Stato della build e target](/reference/config/build-state/). Creare un pacchetto di libreria tuo: [Pubblicazione dei pacchetti](/guide/publishing-a-library/).',
    'Anti-patterns': 'Anti-pattern',
    'Replacing the build runner with `build: async (state)` where `getBuildParams` would do: you re-implement what crossbind already does. Override flags first.':
        'Sostituire il runner della build con `build: async (state)` dove basterebbe `getBuildParams`: reimplementi ciò che crossbind fa già. Sovrascrivi prima i flag.',
    "A project's settings in `~/.crossbind/config.json`: it is this machine's, and CI does not have it. They go in `crossbind.config.js`.":
        'Le impostazioni di un progetto in `~/.crossbind/config.json`: appartiene a questa macchina, e la CI non lo ha. Vanno in `crossbind.config.js`.',
    'Emscripten flags in both `targetSpecs` and `getBuildParams`: pick one place.':
        'Flag di Emscripten sia in `targetSpecs` sia in `getBuildParams`: scegli un solo posto.',
    'Editing the extracted upstream source by hand instead of with `replaceList`: a `replaceList` patch holds across version bumps, a hand edit does not.':
        'Modificare a mano il sorgente upstream estratto invece di usare `replaceList`: una patch di `replaceList` regge tra un aggiornamento di versione e l’altro, una modifica a mano no.',
};
