// The cpp extension's page, its README (extensions/cpp/README.md), in Italian, keyed by its English.
export default {
    cpp: 'cpp',
    'C and C++ headers, as crossbind binds them through SWIG, with the settings a library gives its own.':
        'File di intestazione C e C++, come crossbind li espone a JavaScript tramite SWIG, con le impostazioni che una libreria dà ai propri.',
    npm: 'npm',
    Source: 'Codice sorgente',
    "That installs it with the project's package manager and lists it in `crossbind.config.js`, where it takes where the project's headers are and what it binds:":
        'Questo la installa con il gestore di pacchetti del progetto e la elenca in `crossbind.config.js`, dove riceve dove sono i file di intestazione del progetto e cosa espone:',
    "A library that ships headers brings it from its own `crossbind.extension.js`, with what SWIG needs to read them, which reaches that library's headers alone: a project that imports only its libraries' headers installs nothing.":
        'Una libreria che distribuisce file di intestazione la porta dal proprio `crossbind.extension.js`, con ciò di cui SWIG ha bisogno per leggerli, che vale solo per i file di intestazione di quella libreria: un progetto che importa solo i file di intestazione delle sue librerie non installa nulla.',
    Use: 'Utilizzo',
    "The project's own headers bind every function and class, a library's header what the app imports of it, and a SWIG module (`.i`) beside a header what it says. [crossbind-config.md](https://github.com/crossbind/crossbind/blob/main/docs/api/crossbind-config.md#c-and-c-headers) lists every setting, and [cpp-binding-rules.md](https://github.com/crossbind/crossbind/blob/main/docs/api/cpp-binding-rules.md) what binds.":
        'I file di intestazione del progetto espongono ogni funzione e classe, quello di una libreria ciò che l’app ne importa, e un modulo SWIG (`.i`) accanto a un file di intestazione ciò che indica. [crossbind-config.md](https://github.com/crossbind/crossbind/blob/main/docs/api/crossbind-config.md#c-and-c-headers) elenca ogni impostazione, e [cpp-binding-rules.md](https://github.com/crossbind/crossbind/blob/main/docs/api/cpp-binding-rules.md) cosa viene esposto.',
    Platforms: 'Piattaforme',
    "Every platform crossbind builds. On a Mac, `@crossbind/bridge-tools` runs SWIG and the preprocessor for every bridge but Android's, and the toolchain images run them for the rest. `crossbind doctor` checks that the bridge tools load.":
        'Ogni piattaforma per cui crossbind compila. Su un Mac, `@crossbind/bridge-tools` esegue SWIG e il preprocessore per ogni bridge tranne quello di Android, e le immagini della toolchain li eseguono per il resto. `crossbind doctor` verifica che i bridge tools si carichino.',
};
