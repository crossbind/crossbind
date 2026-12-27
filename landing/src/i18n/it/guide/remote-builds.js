// The guide's "Remote builds" page (src/guide/pages/remote-builds.js) in Italian, keyed by its English.
export default {
    'Use HTTPS for `CROSSBIND_REMOTE_URL`. HTTP is allowed only on `localhost`, `127.0.0.1` and `[::1]`.':
        'Usa HTTPS per `CROSSBIND_REMOTE_URL`. HTTP è consentito solo su `localhost`, `127.0.0.1` e `[::1]`.',
    'Remote builds': 'Build remote',
    'Run toolchain commands on crossbind cloud or on a server you operate.':
        'Esegui i comandi della toolchain su crossbind cloud o su un server che gestisci tu.',
    'Run toolchain commands on crossbind cloud or on a server you operate. Crossbind cloud includes 60 build minutes a month per account. Select a runner in the environment or in [machine settings](/reference/cli/config/).':
        'Esegui i comandi della toolchain su crossbind cloud o su un server che gestisci tu. crossbind cloud include 60 minuti di build al mese per account. Seleziona un runner nell’ambiente o nelle [impostazioni della macchina](/reference/cli/config/).',
    'Where compilation runs': 'Dove avviene la compilazione',
    'Docker runs container steps by default. macOS and iOS steps that use Xcode still run on your Mac. A runner changes where a tool runs and leaves the project’s outputs in the usual folder.':
        'Docker esegue i passaggi in container per impostazione predefinita. I passaggi macOS e iOS che usano Xcode continuano a essere eseguiti sul tuo Mac. Un runner cambia dove viene eseguito uno strumento e lascia gli output del progetto nella solita cartella.',
    'Crossbind cloud': 'Crossbind cloud',
    'Use `CROSSBIND_CLOUD_TOKEN` for a cloud token in CI. Keep it in the job’s secret settings.':
        'Usa `CROSSBIND_CLOUD_TOKEN` per un token del cloud nella CI. Conservalo nelle impostazioni dei secret del job.',
    'Your own server': 'Il tuo server',
    'Keep the token generated at startup. For a hosted service, [crossbind remote init](/reference/cli/runner/) writes deployment files. Set `CROSSBIND_REMOTE_URL` to the server address and `CROSSBIND_REMOTE_TOKEN` to its token. For several servers, supply comma-separated addresses and tokens in matching order. Give each server its own token.':
        'Conserva il token generato all’avvio. Per un servizio ospitato, [crossbind remote init](/reference/cli/runner/) scrive i file di distribuzione. Imposta `CROSSBIND_REMOTE_URL` sull’indirizzo del server e `CROSSBIND_REMOTE_TOKEN` sul suo token. Per più server, fornisci indirizzi e token separati da virgole nello stesso ordine. Dai a ogni server il suo token.',
    'Reuse a local container': 'Riutilizzare un container locale',
    '[docker-exec](/reference/cli/docker/) reuses a container in the workspace. Deleting it also interrupts any other projects currently using it.':
        '[docker-exec](/reference/cli/docker/) riutilizza un container nel workspace. Eliminarlo interrompe anche gli altri progetti che lo stanno usando.',
    'What travels': 'Cosa viene trasferito',
    'A remote build sends what its steps read: from the workspace, the source, header, build and output folders of the project and its dependencies, and the package that holds each file a command names; from outside the workspace, each package linked in, whole. JavaScript and TypeScript files, `node_modules`, `.git` and credential files such as `.env`, `.npmrc` and `.netrc` stay on the machine. Keep other private files out of those folders, and use a runner you trust.':
        'Una build remota invia ciò che leggono i suoi passaggi: dal workspace, le cartelle di sorgenti, file di intestazione, build e output del progetto e delle sue dipendenze, e il pacchetto che contiene ogni file nominato da un comando; dall’esterno del workspace, ogni pacchetto collegato, per intero. I file JavaScript e TypeScript, `node_modules`, `.git` e i file di credenziali come `.env`, `.npmrc` e `.netrc` restano sulla macchina. Tieni gli altri file privati fuori da quelle cartelle e usa un runner di cui ti fidi.',
    'See [runner limits](/reference/cli/runner/#limits) for image versions, concurrency and file transfers.':
        'Vedi i [limiti del runner](/reference/cli/runner/#limits) per le versioni delle immagini, la concorrenza e i trasferimenti di file.',
};
