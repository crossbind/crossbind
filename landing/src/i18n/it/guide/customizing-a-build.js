// The guide's "Customizing a build" page (src/guide/pages/customizing-a-build.js) in Italian, keyed by its English.
export default {
    'Customizing a build': 'Personalizzare una build',
    'Start with one command, then move repeatable choices into the project.':
        'Inizia con un comando, poi sposta nel progetto le scelte che si ripetono.',
    'Start with one command, then move repeatable choices into the project. Look at the [configuration reference](/reference/config/crossbind-config/) for the complete set of settings.':
        'Inizia con un comando, poi sposta nel progetto le scelte che si ripetono. Consulta il [riferimento della configurazione](/reference/config/crossbind-config/) per l’insieme completo delle impostazioni.',
    'Select one build': 'Selezionare una build',
    'For a setting that varies with the target, write a function. Return the whole list for that target. A compiler can reuse an object across outputs, so select by platform or build type in `compileFlags`.':
        'Per un’impostazione che varia con il target, scrivi una funzione. Restituisci l’intera lista per quel target. Un compilatore può riutilizzare un oggetto tra output diversi, quindi in `compileFlags` seleziona per piattaforma o per tipo di build.',
    'Choose dependencies': 'Scegliere le dipendenze',
    'Install a library with `crossbind add`. To choose a dependency per platform, make `extensions` a function of `{ platform }`. Use `without` to leave out a named extension brought in by another package.':
        'Installa una libreria con `crossbind add`. Per scegliere una dipendenza per piattaforma, rendi `extensions` una funzione di `{ platform }`. Usa `without` per escludere un’estensione con nome portata da un altro pacchetto.',
    'Change a recipe': 'Modificare una ricetta',
    'Set [overrides](/reference/config/overrides/) to patch one library in this project. Rebuild after changing the recipe. Use `crossbind clean-deps` to discard locally rebuilt dependencies when you return to the published archives.':
        'Imposta le [sostituzioni](/reference/config/overrides/) per applicare una patch a una libreria in questo progetto. Ricompila dopo aver modificato la ricetta. Usa `crossbind clean-deps` per scartare le dipendenze ricompilate in locale quando torni agli archivi pubblicati.',
    'Keep the settings separate': 'Tenere separate le impostazioni',
    'Use `outDir` for files and `output` for the kind of build. Put C++ options on [cpp()](/reference/extension-options/cpp/), bundler arguments after `--` and runtime options in [initNative](/reference/js/init-native/).':
        'Usa `outDir` per i file e `output` per il tipo di build. Metti le opzioni C++ su [cpp()](/reference/extension-options/cpp/), gli argomenti del bundler dopo `--` e le opzioni di runtime in [initNative](/reference/js/init-native/).',
};
