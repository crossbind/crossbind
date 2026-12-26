// What the playground service answers with (tooling/cloud-contracts/playground.js) and what its compiler says of a project it
// will not take (tooling/playground/compiler/validate.js), in Italian, keyed by the English they send. A message that names
// a number stays English.
export default {
    'Send JSON.': 'Invia JSON.',
    'The body is not JSON.': 'Il corpo non è JSON.',
    'The compiler is restarting; try again in a moment.': 'Il compilatore si sta riavviando; riprova tra un momento.',
    'The compiler is busy; try again in a moment.': 'Il compilatore è occupato; riprova tra un momento.',
    'The compiler failed; try again later.': 'Errore del compilatore; riprova più tardi.',
    'The playground has run out of compiles for today; it opens again tomorrow.':
        'Il Playground ha esaurito le compilazioni di oggi; riapre domani.',
    'The playground is paused; the examples on this page still run.':
        'Il Playground è sospeso; gli esempi in questa pagina funzionano comunque.',
    'Compiles are accepted from the playground page only.':
        'Le compilazioni sono accettate solo dalla pagina del Playground.',
    'This account was deleted; sign in again to make a new one.':
        'Questo account è stato eliminato; accedi di nuovo per crearne uno nuovo.',
    'This account or network may not compile here.': 'Questo account o questa rete non può compilare qui.',
    'This account was signed out everywhere; sign in again.':
        'Questo account è stato disconnesso ovunque; accedi di nuovo.',
    'The browser check did not pass; reload the page and try again.':
        'La verifica del browser non è stata superata; ricarica la pagina e riprova.',
    'Sign out from the playground page.': 'Esci dalla pagina del Playground.',
    'crossbind cloud answers over https alone.': 'crossbind cloud risponde solo tramite https.',
    'Too many requests from this network; try again in a minute.':
        'Troppe richieste da questa rete; riprova tra un minuto.',
    'Not found.': 'Non trovato.',
    'Send {"files": {"main.js": "...", "native/<name>.h": "..."}, "packages": ["..."]}.':
        'Invia {"files": {"main.js": "...", "native/<name>.h": "..."}, "packages": ["..."]}.',
    'Each file must be text.': 'Ogni file deve essere testo.',
    'Send "packages" as a list of package ids.': 'Invia "packages" come elenco di ID di pacchetti.',
    'Send {"files": {...}, "packages": [...]} and nothing else.':
        'Invia {"files": {...}, "packages": [...]} e nient’altro.',
    'Nothing to bind: add a header or a Rust file under native/, or a package main.js imports.':
        'Niente da esporre: aggiungi un file di intestazione o un file Rust in native/, oppure un pacchetto che main.js importa.',
};
