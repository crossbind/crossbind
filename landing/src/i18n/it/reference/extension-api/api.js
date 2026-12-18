// The reference's "The api and doctor" page (src/reference/pages/extension-api/api.js) in Italian, keyed by its English.
export default {
    'Outputs and build services': 'Output e servizi di build',
    'An output declares how to make its files and what kind of file each one is.':
        'Un output dichiara come produrre i suoi file e di che tipo è ciascuno.',
    'An output declares how to make its files and what kind of file each one is. An extension uses the services passed into its callbacks.':
        'Un output dichiara come produrre i suoi file e di che tipo è ciascuno. Un’estensione usa i servizi passati alle sue callback.',
    'Output callbacks': 'Callback di un output',
    'The `outputs` map keys are the names selected by `-o`. An output that needs a web page sets `page: true`. The core asks the selected tool for the page before calling `assemble`. A development session serves the page separately.':
        'Le chiavi della mappa `outputs` sono i nomi selezionati da `-o`. Un output che ha bisogno di una pagina web imposta `page: true`. Il core chiede la pagina allo strumento selezionato prima di chiamare `assemble`. Una sessione di sviluppo serve la pagina separatamente.',
    '`build` and `assemble` return a map from produced files to their publication names. A plain name copies files individually into the output directory. Use this for an editable project where Xcode or Gradle adds files. This mode cannot publish symbolic links.':
        '`build` e `assemble` restituiscono una mappa dai file prodotti ai loro nomi di pubblicazione. Un nome semplice copia i file uno per uno nella directory di output. Usalo per un progetto modificabile a cui Xcode o Gradle aggiungono file. Questa modalità non può pubblicare collegamenti simbolici.',
    'An object such as `{ name, form, arch }` publishes the item as a unit. It preserves symbolic links. An unrelated file in an existing directory prevents replacement. Choose this for a self-contained bundle such as a macOS app.':
        'Un oggetto come `{ name, form, arch }` pubblica l’elemento come un’unità. Conserva i collegamenti simbolici. Un file estraneo in una directory esistente impedisce la sostituzione. Sceglilo per un bundle autonomo come un’app macOS.',
    'The output’s `product` describes properties such as the app identity. The [publisher](/reference/extension-api/publishers/) receives shared properties once and platform-specific values on each file.':
        'Il `product` dell’output descrive proprietà come l’identità dell’app. Il [modulo di pubblicazione](/reference/extension-api/publishers/) riceve le proprietà condivise una volta e i valori specifici di ogni piattaforma con ciascun file.',
    Diagnostics: 'Diagnostica',
    'Use `crossbind doctor` to check the project. A custom command receives its declared arguments and options. Use the supplied `run` service for programs and `settings` for machine settings. Shared build utilities are available from [crossbind/kit](/reference/config/crossbind-build/#tools-and-vendored-copies).':
        'Usa `crossbind doctor` per controllare il progetto. Un comando personalizzato riceve gli argomenti e le opzioni dichiarati. Usa il servizio `run` fornito per i programmi e `settings` per le impostazioni della macchina. Le utility di build condivise sono disponibili in [crossbind/kit](/reference/config/crossbind-build/#tools-and-vendored-copies).',
};
