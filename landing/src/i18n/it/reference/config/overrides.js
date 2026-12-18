// The reference's "Override points" page (src/reference/pages/config/overrides.js) in Italian, keyed by its English.
export default {
    'Changing a build': 'Modificare una build',
    'Use a command option for a single build, a project setting for a repeatable choice and a library override for a dependency.':
        'Usa un’opzione del comando per una singola build, un’impostazione del progetto per una scelta che si ripete e una sostituzione della libreria per una dipendenza.',
    'Select targets': 'Selezionare i target',
    'Measure performance with `-b release`. Debug builds use `-O0` and skip optimization. Explicit selections must have a job to run. A default list can cover several platforms and outputs. See [configuration](/reference/config/crossbind-config/#target).':
        'Misura le prestazioni con `-b release`. Le build di debug usano `-O0` e saltano l’ottimizzazione. Una selezione esplicita deve avere un job da eseguire. Un elenco predefinito può coprire più piattaforme e output. Vedi la [configurazione](/reference/config/crossbind-config/#target).',
    'Choose flags per target': 'Scegliere i flag per target',
    'Change a dependency': 'Modificare una dipendenza',
    'Each key of `overrides` names an extension. Write the field directly under that key, even for a [recipe](/reference/config/crossbind-build/) field. A function receives the original value in `own` together with the recipe context.':
        'Ogni chiave di `overrides` indica un’estensione. Scrivi il campo direttamente sotto quella chiave, anche per un campo della [ricetta](/reference/config/crossbind-build/). Una funzione riceve il valore originale in `own` insieme al contesto della ricetta.',
    'Changing a recipe, version, native folder, archive type or dependencies requests a source build. Relative override paths start in the project. Relative paths from the original recipe stay relative to its package.':
        'Cambiare la ricetta, la versione, la cartella nativa, il tipo di archivio o le dipendenze richiede una build dai sorgenti. I percorsi relativi di una sostituzione partono dal progetto. I percorsi relativi della ricetta originale restano relativi al suo pacchetto.',
    Defaults: 'Valori predefiniti',
    'Omit a setting to keep the extension’s default. In a function setting, return `null` to leave the target unchanged. Use [crossbind config](/reference/cli/config/) to set the runner for this machine.':
        'Ometti un’impostazione per mantenere il valore predefinito dell’estensione. In un’impostazione a funzione, restituisci `null` per lasciare invariato il target. Usa [crossbind config](/reference/cli/config/) per impostare il runner di questa macchina.',
    Source: 'Codice sorgente',
};
