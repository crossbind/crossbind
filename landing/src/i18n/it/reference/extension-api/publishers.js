// The reference's "Publishers, installers, commands and keys" page (src/reference/pages/extension-api/publishers.js) in Italian, keyed by its English.
export default {
    'Publishers, packagers and commands': 'Moduli di pubblicazione, packager e comandi',
    'A publisher declares the files it accepts.': 'Un modulo di pubblicazione dichiara i file che accetta.',
    'A publisher declares the files it accepts. Crossbind finds the path from each output through any packagers that can make the requested form.':
        'Un modulo di pubblicazione dichiara i file che accetta. crossbind trova il percorso da ogni output attraverso i packager in grado di produrre la forma richiesta.',
    'What a store takes': 'Cosa accetta uno store',
    'Use platform names for one call per platform, `any` for a single call across platforms or `project` to receive the project itself.':
        'Usa nomi di piattaforma per una chiamata per piattaforma, `any` per un’unica chiamata per tutte le piattaforme o `project` per ricevere il progetto stesso.',
    'Request a form from one output. If two outputs qualify, use `-o` to select one. Omit the form to receive all matching files.':
        'Richiedi una forma da un output. Se due output sono idonei, usa `-o` per selezionarne uno. Ometti la forma per ricevere tutti i file corrispondenti.',
    'Declare options for the upload command.': 'Dichiara le opzioni del comando di caricamento.',
    'Validate the request before building. A returned session is available to the upload.':
        'Convalida la richiesta prima della build. Una sessione restituita è disponibile per il caricamento.',
    'Send the selected files or the project.': 'Invia i file selezionati o il progetto.',
    'A project upload': 'Un caricamento di progetto',
    'A call groups one version. Crossbind rejects different versions and conflicting filenames before sending files.':
        'Una chiamata raggruppa una versione. crossbind rifiuta versioni diverse e nomi di file in conflitto prima di inviare i file.',
    '`files` contains each file’s path, form, architecture and product. `product` at the call level contains the facts shared by the whole group.':
        '`files` contiene percorso, forma, architettura e prodotto di ogni file. `product` al livello della chiamata contiene i dati condivisi dall’intero gruppo.',
    'A packager': 'Un packager',
    'Declare `packager.from` as a map of platforms to input forms. `makes` names the resulting form. The `make` callback receives the file, platform, architecture, product and work directory and returns the files it produced. An installer is one use of a packager.':
        'Dichiara `packager.from` come una mappa dalle piattaforme alle forme di input. `makes` indica la forma risultante. La callback `make` riceve il file, la piattaforma, l’architettura, il prodotto e la cartella di lavoro e restituisce i file che ha prodotto. Un installer è un uso di un packager.',
    'Extension commands': 'Comandi delle estensioni',
    'An extension named `notes` exposes that command as `crossbind notes open todo.md --theme dark`. Missing arguments, extra words and unknown options stop the command.':
        'Un’estensione chiamata `notes` espone quel comando come `crossbind notes open todo.md --theme dark`. Argomenti mancanti, parole in più e opzioni sconosciute fermano il comando.',
    "With `platform: true` the command works for one platform, which `-p` names. `run` also gets `output(name)`, a release of one of the project’s outputs: `await output('app')` gives its `product`, the facts a publisher gets, and `page()`, which builds its page and resolves to the folder.":
        "Con `platform: true` il comando lavora per una sola piattaforma, quella indicata da `-p`. `run` riceve anche `output(name)`, una build di release di uno degli output del progetto: `await output('app')` fornisce il suo `product`, i dati che riceve un publisher, e `page()`, che ne compila la pagina e restituisce la cartella.",
    'Settings and keys': 'Impostazioni e chiavi',
    'A setting declares `help` and may supply a default or mark a path or secret. Use `keys` to describe how to create or import a key. The core saves declared settings and puts secrets in the system keychain when available. See [crossbind config](/reference/cli/config/).':
        'Un’impostazione dichiara `help` e può fornire un valore predefinito o indicare un percorso o un secret. Usa `keys` per descrivere come creare o importare una chiave. Il core salva le impostazioni dichiarate e mette i secret nel portachiavi di sistema quando è disponibile. Vedi [crossbind config](/reference/cli/config/).',
    Installers: 'Installer',
};
