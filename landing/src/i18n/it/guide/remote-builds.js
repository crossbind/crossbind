// The guide's "Remote builds" page (src/guide/pages/remote-builds.js) in Italian, keyed by its English.
export default {
    'Remote builds': 'Build remote',
    'Run the toolchain steps on crossbind cloud or on a runner of your own instead of the local Docker.':
        'Esegui i passaggi della toolchain su crossbind cloud o su un tuo runner invece che nel Docker locale.',
    'Each toolchain step of a build (compile, link, bindings, cargo, Conan) normally runs in a pinned Docker image on your machine. With `RUNNER=REMOTE` those steps run on a runner instead, crossbind cloud or one of your own, and your machine needs no Docker.':
        'Ogni passaggio della toolchain di una build (compilazione, linking, binding, cargo, Conan) normalmente gira in un’immagine Docker fissata sulla tua macchina. Con `RUNNER=REMOTE` questi passaggi girano invece su un runner, crossbind cloud o uno tuo, e la tua macchina non ha bisogno di Docker.',
    'When it helps': 'Quando è utile',
    '**A machine without Docker.** The build runs as usual; only its toolchain steps run elsewhere.':
        '**Una macchina senza Docker.** La build gira come al solito; solo i suoi passaggi della toolchain girano altrove.',
    '**One build machine for several people.** `crossbind runner start --host 0.0.0.0` serves the other machines on a network you trust.':
        '**Una sola macchina di build per più persone.** `crossbind runner start --host 0.0.0.0` serve le altre macchine su una rete di cui ti fidi.',
    '**CI.** Environment variables choose the runner per job, with nothing written to `~/.crossbind/config.json`.':
        '**CI.** Le variabili d’ambiente scelgono il runner per ogni job, senza scrivere nulla in `~/.crossbind/config.json`.',
    'iOS and macOS builds still compile with Xcode on the Mac under every runner; only their bridge steps go to the web runner. Your JavaScript never leaves the machine.':
        'Le build iOS e macOS compilano comunque con Xcode sul Mac con qualsiasi runner; solo i loro passaggi di bridge vanno al runner web. Il tuo JavaScript non lascia mai la macchina.',
    'Apps for Android, Linux and Windows are the exception: `crossbind app` builds them only in the local Docker, under `RUNNER=DOCKER_RUN` or `DOCKER_EXEC`.':
        'Le app per Android, Linux e Windows sono l’eccezione: `crossbind app` le compila solo nel Docker locale, con `RUNNER=DOCKER_RUN` o `DOCKER_EXEC`.',
    'crossbind cloud': 'crossbind cloud',
    'Sign in with Apple, Google or GitHub, and every toolchain image (web, android, linux and windows) builds on crossbind cloud:':
        'Accedi con Apple, Google o GitHub, e ogni immagine della toolchain (web, android, linux e windows) compila su crossbind cloud:',
    "`crossbind login` shows a code to enter on crossbind cloud's device page, [crossbind.dev/device](https://crossbind.dev/device/), where you sign in with Apple, Google or GitHub. Once you approve the code, the page shows a number to type at the terminal, which gets one try, so `crossbind login` needs a terminal. None of them is asked for a permission, and a GitHub account younger than 30 days signs in as a new account, with no build minutes until it is 30 days old. The token is kept in `~/.crossbind/credentials.json`, readable only by you, and stops working after 90 days unused. The cloud is used only while no runner address is set: setting one, for any image, keeps every image off the cloud.":
        '`crossbind login` mostra un codice da inserire nella pagina dei dispositivi di crossbind cloud, [crossbind.dev/device](https://crossbind.dev/device/), dove accedi con Apple, Google o GitHub. Una volta approvato il codice, la pagina mostra un numero da digitare nel terminale, con un solo tentativo, quindi `crossbind login` richiede un terminale. A nessuno di essi viene chiesta alcuna autorizzazione, e un account GitHub con meno di 30 giorni accede come un nuovo account, senza minuti di build finché non compie 30 giorni. Il token è conservato in `~/.crossbind/credentials.json`, leggibile solo da te, e smette di funzionare dopo 90 giorni di inutilizzo. Il cloud viene usato solo finché non è impostato alcun indirizzo di runner: impostarne uno, per qualsiasi immagine, tiene ogni immagine fuori dal cloud.',
    "**Time.** 60 build minutes a month per account, counted from a build's first step until a minute after its last. They reset on the 1st (UTC); `crossbind usage` shows them by image. An account made by signing in with Apple or Google gets them 30 days after it was made, or as soon as it links a GitHub account on its page.":
        '**Tempo.** 60 minuti di build al mese per account, contati dal primo passaggio di una build fino a un minuto dopo l’ultimo. Si azzerano il primo del mese (UTC); `crossbind usage` li mostra per immagine. Un account creato accedendo con Apple o Google li riceve 30 giorni dopo la creazione, o appena collega un account GitHub dalla sua pagina.',
    "**Shared caps.** Everyone's build time together is capped per day and per month. When your minutes or a cap run out, steps stop with a message; `CROSSBIND_RUNNER=DOCKER_RUN` builds in the local Docker instead.":
        '**Limiti condivisi.** Il tempo di build di tutti insieme ha un limite giornaliero e mensile. Quando finiscono i tuoi minuti o si raggiunge un limite, i passaggi si fermano con un messaggio; `CROSSBIND_RUNNER=DOCKER_RUN` compila invece nel Docker locale.',
    '**Isolation.** Each account gets a microVM of its own per image, stopped and wiped a minute after its last step.':
        '**Isolamento.** Ogni account riceve una propria microVM per immagine, fermata e cancellata un minuto dopo il suo ultimo passaggio.',
    '**Network.** A cloud runner downloads from crates.io, ConanCenter and GitHub and reaches nothing else, so a Conan recipe whose sources live on another host, or a step that uploads, fails there.':
        '**Rete.** Un runner cloud scarica da crates.io, ConanCenter e GitHub e non raggiunge nient’altro, quindi lì falliscono una ricetta Conan i cui sorgenti stanno su un altro server e un passaggio che carica dati.',
    '**Versions.** The cloud runs the toolchain images of the current crossbind release; a crossbind that pins other images stops with `toolchain mismatch` until you upgrade.':
        '**Versioni.** Il cloud esegue le immagini della toolchain della versione attuale di crossbind; un crossbind che fissa altre immagini si ferma con `toolchain mismatch` finché non lo aggiorni.',
    "The cloud keeps your GitHub id and name, or Apple's or Google's id for you, when you signed in, your tokens' hashes and how long your runners were up: no email, and none of your sources once a runner stops. `crossbind logout` revokes this machine's token (`--all` every machine's), and `crossbind account delete --yes` deletes the account; see [Privacy](/privacy/).":
        'Il cloud conserva il tuo ID e il nome di GitHub, oppure l’ID che Apple o Google ti assegna, quando hai eseguito l’accesso, gli hash dei tuoi token e per quanto tempo sono rimasti attivi i tuoi runner: nessuna e-mail, e nessuno dei tuoi sorgenti una volta fermato un runner. `crossbind logout` revoca il token di questa macchina (`--all` quello di ogni macchina), e `crossbind account delete --yes` elimina l’account; vedi [Privacy](/privacy/).',
    'A runner of your own': 'Un tuo runner',
    'A runner is the toolchain image your crossbind pins, plus a small server that ships inside the CLI. Start one in the local Docker to try it, or to build for other machines:':
        'Un runner è l’immagine della toolchain che il tuo crossbind fissa, più un piccolo server incluso nella CLI. Avviane uno nel Docker locale per provarlo, o per compilare per altre macchine:',
    '`runner start` prints the next three commands, with its token. It listens on `127.0.0.1`; `--host 0.0.0.0` opens it to other machines over plain HTTP, so keep it on a network you trust or put TLS in front of it. `--role android`, `linux` or `windows` starts the other images, on ports 8788 to 8790; `runner delete` removes a runner.':
        '`runner start` stampa i tre comandi successivi, con il suo token. Resta in ascolto su `127.0.0.1`; `--host 0.0.0.0` lo apre ad altre macchine tramite semplice HTTP, quindi tienilo su una rete di cui ti fidi o mettici davanti TLS. `--role android`, `linux` o `windows` avvia le altre immagini, sulle porte da 8788 a 8790; `runner delete` rimuove un runner.',
    'To run one elsewhere, `crossbind runner init <platform>` writes a deploy folder and prints its steps with a new token:':
        'Per eseguirne uno altrove, `crossbind runner init <platform>` scrive una cartella di distribuzione e stampa i suoi passaggi con un nuovo token:',
    'Writes `Dockerfile` and `fly.toml`. One `performance-4x` machine with 16 GB, stopped when idle.':
        'Scrive `Dockerfile` e `fly.toml`. Una macchina `performance-4x` con 16 GB, fermata quando è inattiva.',
    'Writes `Dockerfile`, `wrangler.jsonc` and `src/worker.js`. A `standard-4` container, or 1 to 4 vCPUs with `--vcpu`; it sleeps a minute after the last step.':
        'Scrive `Dockerfile`, `wrangler.jsonc` e `src/worker.js`. Un container `standard-4`, o da 1 a 4 vCPU con `--vcpu`; va in sospensione un minuto dopo l’ultimo passaggio.',
    'Writes `env.yaml`. 4 vCPU and 8 GiB, one instance, scaled to zero when idle.':
        'Scrive `env.yaml`. 4 vCPU e 8 GiB, un’istanza, ridotta a zero quando è inattiva.',
    'Writes `containerapp.yaml`. 4 vCPU and 8 GiB, one replica, scaled to zero about five minutes after the last request; it wakes slower than the others.':
        'Scrive `containerapp.yaml`. 4 vCPU e 8 GiB, una replica, ridotta a zero circa cinque minuti dopo l’ultima richiesta; si riattiva più lentamente delle altre.',
    'Only the Cloudflare deploy needs the local Docker: `wrangler deploy` builds the image there. Fly, Cloud Run and Azure start a machine for any request, even one without the token, so keep the address private; the Cloudflare Worker refuses such a request before the container wakes.':
        'Solo la distribuzione su Cloudflare richiede il Docker locale: `wrangler deploy` compila lì l’immagine. Fly, Cloud Run e Azure avviano una macchina per qualsiasi richiesta, anche senza il token, quindi tieni privato l’indirizzo; il Worker di Cloudflare rifiuta una richiesta del genere prima che il container si riattivi.',
    'How a build picks its runner': 'Come una build sceglie il suo runner',
    '`RUNNER` in `~/.crossbind/config.json` decides where every toolchain step runs, and the `CROSSBIND_RUNNER` environment variable overrides it for one shell or CI job. `crossbind.config.js` has no runner setting; a project that should always build remotely sets the variables in the script that runs the build.':
        '`RUNNER` in `~/.crossbind/config.json` decide dove gira ogni passaggio della toolchain, e la variabile d’ambiente `CROSSBIND_RUNNER` lo sostituisce per una shell o un job di CI. `crossbind.config.js` non ha un’impostazione per il runner; un progetto che deve compilare sempre in remoto imposta le variabili nello script che esegue la build.',
    'The default: a fresh container of the pinned image for each step.':
        'Il valore predefinito: un nuovo container dell’immagine fissata per ogni passaggio.',
    'In the long-lived container `crossbind docker create` made.':
        'Nel container di lunga durata creato da `crossbind docker create`.',
    'With the toolchain installed on the machine.': 'Con la toolchain installata sulla macchina.',
    "On a runner: the image's own address, else the shared one; with no address set at all, crossbind cloud.":
        'Su un runner: l’indirizzo proprio dell’immagine, altrimenti quello condiviso; senza alcun indirizzo impostato, crossbind cloud.',
    "Under `REMOTE` each toolchain image has its own address: a key of `~/.crossbind/config.json`, overridden by the environment variable of the same name with a `CROSSBIND_` prefix (`CROSSBIND_REMOTE_URL_WEB`). Tokens are secrets and never live in the file: each comes only from the variable paired with its address, so one image's token never reaches another image's runner.":
        'Con `REMOTE` ogni immagine della toolchain ha il proprio indirizzo: una chiave di `~/.crossbind/config.json`, sostituita dalla variabile d’ambiente con lo stesso nome e il prefisso `CROSSBIND_` (`CROSSBIND_REMOTE_URL_WEB`). I token sono segreti e non stanno mai nel file: ciascuno viene solo dalla variabile abbinata al suo indirizzo, così il token di un’immagine non raggiunge mai il runner di un’altra.',
    Address: 'Indirizzo',
    Token: 'Token',
    'Steps it takes': 'Passaggi che accetta',
    'wasm and wasi builds, and the bridge steps of every platform but android':
        'build wasm e wasi, e i passaggi di bridge di ogni piattaforma tranne android',
    'android builds and their bridge steps': 'build android e i loro passaggi di bridge',
    'linux and linuxmusl builds': 'build linux e linuxmusl',
    'win32 builds': 'build win32',
    'every image without an address of its own': 'ogni immagine senza un proprio indirizzo',
    'A step whose image has no address stops before anything is sent; it never falls back to the local Docker or to the cloud.':
        'Un passaggio la cui immagine non ha un indirizzo si ferma prima di inviare qualsiasi cosa; non ripiega mai sul Docker locale né sul cloud.',
    'A desktop build takes its bridges from the web image, so `-p linux` needs a web runner and a linux runner.':
        'Una build desktop prende i suoi bridge dall’immagine web, quindi `-p linux` richiede un runner web e un runner linux.',
    'Once per image, the build prints which runner its steps go to and which settings chose it.':
        'Una volta per immagine, la build stampa a quale runner vanno i suoi passaggi e quali impostazioni lo hanno scelto.',
    'For a single build, the environment does the same without touching `~/.crossbind/config.json`:':
        'Per una singola build, le variabili d’ambiente fanno lo stesso senza toccare `~/.crossbind/config.json`:',
    'What travels': 'Cosa viene trasferito',
    'Each step is its own request, made only when the build runs that step; a step skipped because nothing changed sends nothing.':
        'Ogni passaggio è una richiesta a sé, fatta solo quando la build esegue quel passaggio; un passaggio saltato perché nulla è cambiato non invia nulla.',
    "**Up:** the folders the step reads under `paths.base`: native sources and headers, the `.crossbind` cache, the output folder, the dependencies' prebuilt and header folders, crossbind's assets, and any file the command line names. JavaScript and TypeScript files, `.env` and `.env.*`, `.npmrc`, `.yarnrc`, `.yarnrc.yml`, `.netrc`, `node_modules` and `.git` never leave.":
        '**In uscita:** le cartelle che il passaggio legge sotto `paths.base`: sorgenti e file di intestazione nativi, la cache `.crossbind`, la cartella di output, le cartelle precompilate e dei file di intestazione delle dipendenze, le risorse di crossbind e qualsiasi file nominato dalla riga di comando. I file JavaScript e TypeScript, `.env` e `.env.*`, `.npmrc`, `.yarnrc`, `.yarnrc.yml`, `.netrc`, `node_modules` e `.git` non lasciano mai la macchina.',
    '**Once:** the runner keeps files by their hash and asks only for what it lacks, so an unchanged file never travels twice, and a cut-off upload resumes.':
        '**Una volta sola:** il runner conserva i file in base al loro hash e chiede solo ciò che gli manca, così un file invariato non viaggia mai due volte, e un caricamento interrotto riprende.',
    '**Down:** what the step created or changed in the cache and output folders, checked by hash; files it deleted are deleted locally too. Cargo `target` folders stay on the runner; only the release static libraries come back.':
        '**In entrata:** ciò che il passaggio ha creato o cambiato nelle cartelle della cache e di output, verificato tramite hash; anche i file che ha eliminato vengono eliminati in locale. Le cartelle `target` di Cargo restano sul runner; tornano solo le librerie statiche di release.',
    'Versions, security and limits': 'Versioni, sicurezza e limiti',
    'A runner serves the toolchain of the crossbind that started or generated it. After upgrading crossbind, run `runner delete` and `runner start` again, or rerun `runner init` and redeploy; until then builds stop with `toolchain mismatch`.':
        'Un runner serve la toolchain del crossbind che lo ha avviato o generato. Dopo aver aggiornato crossbind, esegui di nuovo `runner delete` e `runner start`, oppure riesegui `runner init` e ridistribuisci; fino ad allora le build si fermano con `toolchain mismatch`.',
    'A runner runs any command a token holder sends, with internet access, and keeps what earlier builds left: treat the token like a deploy key, and restart the runner after building something you do not trust.':
        'Un runner esegue qualsiasi comando gli invii chi possiede un token, con accesso a internet, e conserva ciò che hanno lasciato le build precedenti: tratta il token come una chiave di distribuzione e riavvia il runner dopo aver compilato qualcosa di cui non ti fidi.',
    'A runner token has at least 16 characters. The client follows no redirect and warns when an address is plain http to another machine.':
        'Un token del runner ha almeno 16 caratteri. Il client non segue i reindirizzamenti e avvisa quando un indirizzo è in semplice http verso un’altra macchina.',
    'A runner runs one step at a time, so concurrent builds queue. Its disk is a cache: a container started fresh takes its inputs again.':
        'Un runner esegue un passaggio alla volta, quindi le build simultanee si mettono in coda. Il suo disco è una cache: un container avviato da zero riceve di nuovo i suoi input.',
    "C and C++ outputs match a local build byte for byte. Rust archives built on an amd64 runner differ from ones built on arm64: a crate's metadata hash includes the machine that compiled it.":
        'Gli output C e C++ corrispondono byte per byte a una build locale. Gli archivi Rust compilati su un runner amd64 differiscono da quelli compilati su arm64: l’hash dei metadati di un crate include la macchina che lo ha compilato.',
    'Full reference, with the protocol: [remote-runner.md](https://github.com/crossbind/crossbind/blob/main/docs/api/remote-runner.md).':
        'Riferimento completo, con il protocollo: [remote-runner.md](https://github.com/crossbind/crossbind/blob/main/docs/api/remote-runner.md).',
};
