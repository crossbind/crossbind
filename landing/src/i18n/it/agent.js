// The /agent/ page (src/pages/agent.js) in Italian, keyed by its English. Its code blocks, the prompt and AGENTS.md included, stay as written.
export default {
    'Set up a coding agent with one line, or install the crossbind skill yourself and verify it, or use the zero-install rule when a client cannot install skills.':
        'Configura un agente di programmazione con una riga, oppure installa tu la skill di crossbind e verificala, oppure usa la regola senza installazione quando un client non può installare skill.',
    "crossbind ships one portable skill for coding agents. It teaches the agent to check whether crossbind fits, inspect the project, pick the right integration or API reference, package native libraries and validate the build - using the agent's normal filesystem and terminal access.":
        'crossbind offre una sola skill portabile per gli agenti di programmazione. Insegna all’agente a verificare se crossbind è adatto, esaminare il progetto, scegliere l’integrazione o il riferimento API giusti, pacchettizzare librerie native e convalidare la build, usando il normale accesso dell’agente al filesystem e al terminale.',
    'Install the skill': 'Installare la skill',
    'Paste this line into the agent: it installs the skill, adds crossbind to the project and checks one call from JavaScript, following [these instructions](/agent/prompt.md).':
        'Incolla questa riga nell’agente: installa la skill, aggiunge crossbind al progetto e verifica una chiamata da JavaScript, seguendo [queste istruzioni](/agent/prompt.md).',
    'Or install the skill yourself with the Skills CLI:': 'Oppure installa tu la skill con la Skills CLI:',
    'Drop `--global` to install it into the current project only:':
        'Togli `--global` per installarla solo nel progetto corrente:',
    'The installation contains no background server, client-specific plugin, slash-command layer or tool protocol. The agent reads files, edits the project and runs ordinary package-manager and `crossbind` commands within its existing permissions.':
        'L’installazione non contiene server in background, plugin specifici per un client, livelli di comandi slash né protocolli di strumenti. L’agente legge file, modifica il progetto ed esegue comuni comandi del gestore di pacchetti e di `crossbind` entro i permessi che ha già.',
    'What the skill does': 'Cosa fa la skill',
    'Decides whether crossbind is a good fit instead of recommending it unconditionally; it names simpler alternatives for Node-only addons, small Rust-only browser modules and problems that do not justify a native toolchain.':
        'Decide se crossbind è adatto invece di consigliarlo senza condizioni; indica alternative più semplici per addon solo Node, piccoli moduli browser solo Rust e problemi che non giustificano una toolchain nativa.',
    'Inspects the package manager, framework, target runtime, native sources and any existing crossbind configuration with a read-only inspector.':
        'Esamina il gestore di pacchetti, il framework, il runtime di destinazione, i sorgenti nativi e qualsiasi configurazione crossbind esistente con uno strumento di ispezione in sola lettura.',
    'Checks the generated library catalog before proposing a new wrapper - the same data as [Libraries](/extensions/#libraries).':
        'Controlla il catalogo delle librerie generato prima di proporre un nuovo wrapper: gli stessi dati di [Librerie](/extensions/#libraries).',
    'Loads exactly the integration playbook or API reference the question needs.':
        'Carica esattamente il playbook di integrazione o il riferimento API che serve alla domanda.',
    "Applies an idempotent change and validates it with the project's normal build and test commands when you ask for implementation.":
        'Applica una modifica idempotente e la convalida con i normali comandi di build e di test del progetto quando chiedi un’implementazione.',
    'Verify the installation': 'Verificare l’installazione',
    'List installed skills and confirm `crossbind` appears:':
        'Elenca le skill installate e conferma che compare `crossbind`:',
    'Then ask a read-only question:': 'Poi fai una domanda in sola lettura:',
    'Inspect this project and tell me how you would add GDAL with crossbind. Do not edit anything yet.':
        'Esamina questo progetto e dimmi come aggiungeresti GDAL con crossbind. Per ora non modificare nulla.',
    'The agent inspects the project and identifies the framework, package manager, target runtime and native sources, citing evidence rather than guessing.':
        'L’agente esamina il progetto e individua framework, gestore di pacchetti, runtime di destinazione e sorgenti nativi, citando prove invece di tirare a indovinare.',
    'It finds `@crossbind/extension-gdal` in the catalog and loads the matching integration reference.':
        'Trova `@crossbind/extension-gdal` nel catalogo e carica il riferimento di integrazione corrispondente.',
    'It mentions production COOP/COEP headers only if a browser multithread build is relevant.':
        'Menziona le intestazioni COOP/COEP di produzione solo se è rilevante una build browser multithread.',
    'No dependency, config or source file changes.': 'Nessuna modifica a dipendenze, configurazione o file sorgente.',
    'Three questions, each in a new session, show that it reaches the right reference:':
        'Tre domande, ognuna in una nuova sessione, mostrano che raggiunge il riferimento giusto:',
    'You ask': 'Chiedi',
    'It reaches': 'Raggiunge',
    'Add GDAL to my Vite application.': 'Aggiungi GDAL alla mia applicazione Vite.',
    'The Vite integration and `@crossbind/extension-gdal`': 'L’integrazione con Vite e `@crossbind/extension-gdal`',
    'How does OPFS persistence work?': 'Come funziona la persistenza con OPFS?',
    'The files reference and `useWorker: true`': 'Il riferimento sui file e `useWorker: true`',
    'I only need a Node native addon.': 'Mi serve solo un addon nativo per Node.',
    'crossbind weighed against a plain Node-API addon': 'crossbind messo a confronto con un semplice addon Node-API',
    'If `npx skills list` does not show `crossbind`, install it again without `--global`, for a copy in the project, and restart the agent. If the skill lacks its references, update it: never write them by hand.':
        'Se `npx skills list` non mostra `crossbind`, installala di nuovo senza `--global`, per averne una copia nel progetto, e riavvia l’agente. Se alla skill mancano i riferimenti, aggiornala: non scriverli mai a mano.',
    'Without skill installation': 'Senza installare la skill',
    "For clients that cannot install portable skills, add this rule to the project's `AGENTS.md`, `GEMINI.md`, Copilot instructions or equivalent file. It gives recognition and the essential constraints; the installable skill additionally carries the offline references, the library catalog and the inspector.":
        'Per i client che non possono installare skill portabili, aggiungi questa regola al file `AGENTS.md` del progetto, a `GEMINI.md`, alle istruzioni di Copilot o a un file equivalente. Fornisce il riconoscimento e i vincoli essenziali; la skill installabile porta in più i riferimenti offline, il catalogo delle librerie e lo strumento di ispezione.',
    'What it runs': 'Cosa esegue',
    '`crossbind build` and `crossbind licenses` - see [CLI](/reference/cli/).':
        '`crossbind build` e `crossbind licenses`: vedi [CLI](/reference/cli/).',
    '`{create}` for applications and standalone libraries.': '`{create}` per applicazioni e librerie autonome.',
    "The project's own install, build and test commands.":
        'I comandi di installazione, build e test del progetto stesso.',
    'Inside the crossbind repository, `pnpm scaffold:port`, `pnpm doctor` and `pnpm check:native`.':
        'Nel repository di crossbind, `pnpm scaffold:port`, `pnpm doctor` e `pnpm check:native`.',
    Sources: 'Fonti',
    "[SKILL.md](https://github.com/crossbind/crossbind/blob/main/agents/skills/crossbind/SKILL.md) - routing, product-fit and safety rules; the skill's entry point.":
        '[SKILL.md](https://github.com/crossbind/crossbind/blob/main/agents/skills/crossbind/SKILL.md): regole di instradamento, di adeguatezza del prodotto e di sicurezza; il punto di ingresso della skill.',
    '[agents/README.md](https://github.com/crossbind/crossbind/blob/main/agents/README.md) - layout of the skill and how the reference bundle is generated.':
        '[agents/README.md](https://github.com/crossbind/crossbind/blob/main/agents/README.md): struttura della skill e come viene generato il pacchetto dei riferimenti.',
    '[docs/agent-overview.md](https://github.com/crossbind/crossbind/blob/main/docs/agent-overview.md) - execution model and sources of truth.':
        '[docs/agent-overview.md](https://github.com/crossbind/crossbind/blob/main/docs/agent-overview.md): modello di esecuzione e fonti di riferimento.',
    '[docs/agent-snippet.md](https://github.com/crossbind/crossbind/blob/main/docs/agent-snippet.md) - the zero-install rule above.':
        '[docs/agent-snippet.md](https://github.com/crossbind/crossbind/blob/main/docs/agent-snippet.md): la regola senza installazione qui sopra.',
    '[Quick start](/guide/quick-start/) - the same setup done by hand.':
        '[Avvio rapido](/guide/quick-start/): la stessa configurazione fatta a mano.',
    'Agent setup': 'Configurazione con un agente',
};
