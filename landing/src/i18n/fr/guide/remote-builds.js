// The guide's "Remote builds" page (src/guide/pages/remote-builds.js) in French, keyed by its English.
export default {
    'Remote builds': 'Builds distants',
    'Run the toolchain steps on crossbind cloud or on a runner of your own instead of the local Docker.':
        'Exécutez les étapes de la toolchain sur crossbind cloud ou sur votre propre runner plutôt qu’avec Docker en local.',
    'Each toolchain step of a build (compile, link, bindings, cargo, Conan) normally runs in a pinned Docker image on your machine. With `RUNNER=REMOTE` those steps run on a runner instead, crossbind cloud or one of your own, and your machine needs no Docker.':
        'Chaque étape de la toolchain d’un build (compilation, édition de liens, bindings, cargo, Conan) s’exécute normalement dans une image Docker épinglée sur votre machine. Avec `RUNNER=REMOTE`, ces étapes s’exécutent à la place sur un runner, crossbind cloud ou le vôtre, et votre machine n’a pas besoin de Docker.',
    'When it helps': 'Quand c’est utile',
    '**A machine without Docker.** The build runs as usual; only its toolchain steps run elsewhere.':
        '**Une machine sans Docker.** Le build se déroule comme d’habitude\u202f; seules ses étapes de toolchain s’exécutent ailleurs.',
    '**One build machine for several people.** `crossbind runner start --host 0.0.0.0` serves the other machines on a network you trust.':
        '**Une seule machine de build pour plusieurs personnes.** `crossbind runner start --host 0.0.0.0` sert les autres machines d’un réseau de confiance.',
    '**CI.** Environment variables choose the runner per job, with nothing written to `~/.crossbind/config.json`.':
        '**CI.** Des variables d’environnement choisissent le runner pour chaque job, sans rien écrire dans `~/.crossbind/config.json`.',
    'iOS and macOS builds still compile with Xcode on the Mac under every runner; only their bridge steps go to the web runner. Your JavaScript never leaves the machine.':
        'Les builds iOS et macOS se compilent toujours avec Xcode sur le Mac, quel que soit le runner\u202f; seules leurs étapes de bridge partent vers le runner web. Votre JavaScript ne quitte jamais la machine.',
    'Apps for Android, Linux and Windows are the exception: `crossbind app` builds them only in the local Docker, under `RUNNER=DOCKER_RUN` or `DOCKER_EXEC`.':
        'Les apps pour Android, Linux et Windows font exception\u00a0: `crossbind app` ne les crée qu’avec Docker en local, avec `RUNNER=DOCKER_RUN` ou `DOCKER_EXEC`.',
    'crossbind cloud': 'crossbind cloud',
    'Sign in with Apple, Google or GitHub, and every toolchain image (web, android, linux and windows) builds on crossbind cloud:':
        'Connectez-vous avec Apple, Google ou GitHub, et les builds de chaque image de toolchain (web, android, linux et windows) s’exécutent sur crossbind cloud\u00a0:',
    "`crossbind login` shows a code to enter on crossbind cloud's device page, [crossbind.dev/device](https://crossbind.dev/device/), where you sign in with Apple, Google or GitHub. Once you approve the code, the page shows a number to type at the terminal, which gets one try, so `crossbind login` needs a terminal. None of them is asked for a permission, and a GitHub account younger than 30 days signs in as a new account, with no build minutes until it is 30 days old. The token is kept in `~/.crossbind/credentials.json`, readable only by you, and stops working after 90 days unused. The cloud is used only while no runner address is set: setting one, for any image, keeps every image off the cloud.":
        '`crossbind login` affiche un code à saisir sur la page de l’appareil de crossbind cloud, [crossbind.dev/device](https://crossbind.dev/device/), où vous vous connectez avec Apple, Google ou GitHub. Une fois le code approuvé, la page affiche un nombre à taper dans le terminal, avec un seul essai\u00a0: `crossbind login` a donc besoin d’un terminal. Aucune autorisation n’est demandée à aucun d’eux, et un compte GitHub de moins de 30 jours se connecte comme un nouveau compte, sans minutes de build jusqu’à ce qu’il ait 30 jours. Le jeton est conservé dans `~/.crossbind/credentials.json`, lisible uniquement par vous, et cesse de fonctionner après 90 jours sans utilisation. Le cloud n’est utilisé que tant qu’aucune adresse de runner n’est définie\u00a0: en définir une, pour n’importe quelle image, tient toutes les images à l’écart du cloud.',
    "**Time.** 60 build minutes a month per account, counted from a build's first step until a minute after its last. They reset on the 1st (UTC); `crossbind usage` shows them by image. An account made by signing in with Apple or Google gets them 30 days after it was made, or as soon as it links a GitHub account on its page.":
        '**Temps.** 60 minutes de build par mois et par compte, comptées de la première étape d’un build jusqu’à une minute après la dernière. Elles repartent de zéro le 1er de chaque mois (UTC)\u202f; `crossbind usage` les affiche par image. Un compte créé par une connexion avec Apple ou Google les obtient 30 jours après sa création, ou dès qu’il associe un compte GitHub sur sa page.',
    "**Shared caps.** Everyone's build time together is capped per day and per month. When your minutes or a cap run out, steps stop with a message; `CROSSBIND_RUNNER=DOCKER_RUN` builds in the local Docker instead.":
        '**Plafonds partagés.** Le temps de build cumulé de tous les comptes est plafonné par jour et par mois. Quand vos minutes ou un plafond sont épuisés, les étapes s’arrêtent avec un message\u202f; `CROSSBIND_RUNNER=DOCKER_RUN` compile alors avec Docker en local.',
    '**Isolation.** Each account gets a microVM of its own per image, stopped and wiped a minute after its last step.':
        '**Isolation.** Chaque compte dispose de sa propre microVM par image, arrêtée et effacée une minute après sa dernière étape.',
    '**Network.** A cloud runner downloads from crates.io, ConanCenter and GitHub and reaches nothing else, so a Conan recipe whose sources live on another host, or a step that uploads, fails there.':
        '**Réseau.** Un runner du cloud télécharge depuis crates.io, ConanCenter et GitHub et n’accède à rien d’autre\u00a0: une recette Conan dont les sources sont sur un autre serveur, ou une étape qui envoie des fichiers, y échoue donc.',
    '**Versions.** The cloud runs the toolchain images of the current crossbind release; a crossbind that pins other images stops with `toolchain mismatch` until you upgrade.':
        '**Versions.** Le cloud exécute les images de toolchain de la version actuelle de crossbind\u202f; un crossbind qui épingle d’autres images s’arrête avec `toolchain mismatch` tant que vous ne l’avez pas mis à jour.',
    "The cloud keeps your GitHub id and name, or Apple's or Google's id for you, when you signed in, your tokens' hashes and how long your runners were up: no email, and none of your sources once a runner stops. `crossbind logout` revokes this machine's token (`--all` every machine's), and `crossbind account delete --yes` deletes the account; see [Privacy](/privacy/).":
        'Le cloud conserve votre identifiant et votre nom GitHub, ou l’identifiant qu’Apple ou Google vous attribue, la date de vos connexions, les empreintes de vos jetons et la durée d’activité de vos runners\u00a0: aucune adresse e-mail, et aucune de vos sources une fois un runner arrêté. `crossbind logout` révoque le jeton de cette machine (`--all`, celui de toutes les machines), et `crossbind account delete --yes` supprime le compte\u202f; consultez [Confidentialité](/privacy/).',
    'A runner of your own': 'Votre propre runner',
    'A runner is the toolchain image your crossbind pins, plus a small server that ships inside the CLI. Start one in the local Docker to try it, or to build for other machines:':
        'Un runner, c’est l’image de toolchain qu’épingle votre crossbind, plus un petit serveur fourni avec la CLI. Lancez-en un avec Docker en local pour l’essayer, ou pour compiler pour d’autres machines\u00a0:',
    '`runner start` prints the next three commands, with its token. It listens on `127.0.0.1`; `--host 0.0.0.0` opens it to other machines over plain HTTP, so keep it on a network you trust or put TLS in front of it. `--role android`, `linux` or `windows` starts the other images, on ports 8788 to 8790; `runner delete` removes a runner.':
        '`runner start` affiche les trois commandes suivantes, avec son jeton. Il écoute sur `127.0.0.1`\u202f; `--host 0.0.0.0` l’ouvre aux autres machines en HTTP simple\u00a0: gardez-le donc sur un réseau de confiance ou placez-le derrière TLS. `--role android`, `linux` ou `windows` lance les autres images, sur les ports 8788 à 8790\u202f; `runner delete` supprime un runner.',
    'To run one elsewhere, `crossbind runner init <platform>` writes a deploy folder and prints its steps with a new token:':
        'Pour en exécuter un ailleurs, `crossbind runner init <platform>` écrit un dossier à déployer et affiche ses étapes avec un nouveau jeton\u00a0:',
    'Writes `Dockerfile` and `fly.toml`. One `performance-4x` machine with 16 GB, stopped when idle.':
        'Écrit `Dockerfile` et `fly.toml`. Une machine `performance-4x` avec 16\u00a0GB, arrêtée quand elle est inactive.',
    'Writes `Dockerfile`, `wrangler.jsonc` and `src/worker.js`. A `standard-4` container, or 1 to 4 vCPUs with `--vcpu`; it sleeps a minute after the last step.':
        'Écrit `Dockerfile`, `wrangler.jsonc` et `src/worker.js`. Un conteneur `standard-4`, ou de 1 à 4 vCPU avec `--vcpu`\u202f; il se met en veille une minute après la dernière étape.',
    'Writes `env.yaml`. 4 vCPU and 8 GiB, one instance, scaled to zero when idle.':
        'Écrit `env.yaml`. 4 vCPU et 8\u00a0GiB, une instance, réduite à zéro en cas d’inactivité.',
    'Writes `containerapp.yaml`. 4 vCPU and 8 GiB, one replica, scaled to zero about five minutes after the last request; it wakes slower than the others.':
        'Écrit `containerapp.yaml`. 4 vCPU et 8\u00a0GiB, un réplica, réduit à zéro environ cinq minutes après la dernière requête\u202f; il se réveille plus lentement que les autres.',
    'Only the Cloudflare deploy needs the local Docker: `wrangler deploy` builds the image there. Fly, Cloud Run and Azure start a machine for any request, even one without the token, so keep the address private; the Cloudflare Worker refuses such a request before the container wakes.':
        'Seul le déploiement Cloudflare a besoin de Docker en local\u00a0: `wrangler deploy` y construit l’image. Fly, Cloud Run et Azure démarrent une machine pour toute requête, même sans jeton\u00a0: gardez donc l’adresse privée\u202f; le Cloudflare Worker, lui, refuse une telle requête avant que le conteneur ne se réveille.',
    'How a build picks its runner': 'Comment un build choisit son runner',
    '`RUNNER` in `~/.crossbind/config.json` decides where every toolchain step runs, and the `CROSSBIND_RUNNER` environment variable overrides it for one shell or CI job. `crossbind.config.js` has no runner setting; a project that should always build remotely sets the variables in the script that runs the build.':
        '`RUNNER` dans `~/.crossbind/config.json` décide où s’exécute chaque étape de toolchain, et la variable d’environnement `CROSSBIND_RUNNER` le remplace pour un shell ou un job de CI. `crossbind.config.js` n’a pas de réglage de runner\u202f; un projet qui doit toujours compiler à distance définit les variables dans le script qui lance le build.',
    'The default: a fresh container of the pinned image for each step.':
        'Par défaut\u00a0: un nouveau conteneur de l’image épinglée pour chaque étape.',
    'In the long-lived container `crossbind docker create` made.':
        'Dans le conteneur durable créé par `crossbind docker create`.',
    'With the toolchain installed on the machine.': 'Avec la toolchain installée sur la machine.',
    "On a runner: the image's own address, else the shared one; with no address set at all, crossbind cloud.":
        'Sur un runner\u00a0: l’adresse propre à l’image, sinon l’adresse commune\u202f; sans aucune adresse définie, crossbind cloud.',
    "Under `REMOTE` each toolchain image has its own address: a key of `~/.crossbind/config.json`, overridden by the environment variable of the same name with a `CROSSBIND_` prefix (`CROSSBIND_REMOTE_URL_WEB`). Tokens are secrets and never live in the file: each comes only from the variable paired with its address, so one image's token never reaches another image's runner.":
        'Avec `REMOTE`, chaque image de toolchain a sa propre adresse\u00a0: une clé de `~/.crossbind/config.json`, remplacée par la variable d’environnement du même nom avec le préfixe `CROSSBIND_` (`CROSSBIND_REMOTE_URL_WEB`). Les jetons sont des secrets et ne figurent jamais dans le fichier\u00a0: chacun provient uniquement de la variable associée à son adresse, si bien que le jeton d’une image n’atteint jamais le runner d’une autre image.',
    Address: 'Adresse',
    Token: 'Jeton',
    'Steps it takes': 'Étapes prises en charge',
    'wasm and wasi builds, and the bridge steps of every platform but android':
        'builds wasm et wasi, et étapes de bridge de toutes les plateformes sauf android',
    'android builds and their bridge steps': 'builds android et leurs étapes de bridge',
    'linux and linuxmusl builds': 'builds linux et linuxmusl',
    'win32 builds': 'builds win32',
    'every image without an address of its own': 'toute image sans adresse propre',
    'A step whose image has no address stops before anything is sent; it never falls back to the local Docker or to the cloud.':
        'Une étape dont l’image n’a pas d’adresse s’arrête avant tout envoi\u202f; elle ne se rabat jamais sur Docker en local ni sur le cloud.',
    'A desktop build takes its bridges from the web image, so `-p linux` needs a web runner and a linux runner.':
        'Un build de bureau prend ses bridges dans l’image web\u00a0: `-p linux` a donc besoin d’un runner web et d’un runner linux.',
    'Once per image, the build prints which runner its steps go to and which settings chose it.':
        'Une fois par image, le build affiche vers quel runner partent ses étapes et quels réglages l’ont choisi.',
    'For a single build, the environment does the same without touching `~/.crossbind/config.json`:':
        'Pour un seul build, l’environnement fait de même sans toucher à `~/.crossbind/config.json`\u00a0:',
    'What travels': 'Ce qui transite',
    'Each step is its own request, made only when the build runs that step; a step skipped because nothing changed sends nothing.':
        'Chaque étape est une requête distincte, faite uniquement quand le build exécute cette étape\u202f; une étape ignorée parce que rien n’a changé n’envoie rien.',
    "**Up:** the folders the step reads under `paths.base`: native sources and headers, the `.crossbind` cache, the output folder, the dependencies' prebuilt and header folders, crossbind's assets, and any file the command line names. JavaScript and TypeScript files, `.env` and `.env.*`, `.npmrc`, `.yarnrc`, `.yarnrc.yml`, `.netrc`, `node_modules` and `.git` never leave.":
        '**À l’aller\u00a0:** les dossiers que l’étape lit sous `paths.base`\u00a0: sources natives et fichiers d’en-tête, le cache `.crossbind`, le dossier de sortie, les dossiers de bibliothèques précompilées et de fichiers d’en-tête des dépendances, les ressources de crossbind, et tout fichier que nomme la ligne de commande. Les fichiers JavaScript et TypeScript, `.env` et `.env.*`, `.npmrc`, `.yarnrc`, `.yarnrc.yml`, `.netrc`, `node_modules` et `.git` ne quittent jamais la machine.',
    '**Once:** the runner keeps files by their hash and asks only for what it lacks, so an unchanged file never travels twice, and a cut-off upload resumes.':
        '**Une seule fois\u00a0:** le runner garde les fichiers selon leur empreinte et ne demande que ce qui lui manque\u00a0: un fichier inchangé ne transite donc jamais deux fois, et un envoi interrompu reprend où il s’était arrêté.',
    '**Down:** what the step created or changed in the cache and output folders, checked by hash; files it deleted are deleted locally too. Cargo `target` folders stay on the runner; only the release static libraries come back.':
        '**Au retour\u00a0:** ce que l’étape a créé ou modifié dans les dossiers de cache et de sortie, vérifié par empreinte\u202f; les fichiers qu’elle a supprimés le sont aussi en local. Les dossiers `target` de Cargo restent sur le runner\u202f; seules les bibliothèques statiques de production reviennent.',
    'Versions, security and limits': 'Versions, sécurité et limites',
    'A runner serves the toolchain of the crossbind that started or generated it. After upgrading crossbind, run `runner delete` and `runner start` again, or rerun `runner init` and redeploy; until then builds stop with `toolchain mismatch`.':
        'Un runner sert la toolchain du crossbind qui l’a lancé ou généré. Après une mise à jour de crossbind, exécutez de nouveau `runner delete` puis `runner start`, ou relancez `runner init` et redéployez\u202f; d’ici là, les builds s’arrêtent avec `toolchain mismatch`.',
    'A runner runs any command a token holder sends, with internet access, and keeps what earlier builds left: treat the token like a deploy key, and restart the runner after building something you do not trust.':
        'Un runner exécute toute commande qu’envoie quiconque détient le jeton, avec un accès à Internet, et garde ce qu’ont laissé les builds précédents\u00a0: traitez le jeton comme une clé de déploiement, et redémarrez le runner après avoir compilé quelque chose en quoi vous n’avez pas confiance.',
    'A runner token has at least 16 characters. The client follows no redirect and warns when an address is plain http to another machine.':
        'Un jeton de runner compte au moins 16 caractères. Le client ne suit aucune redirection et avertit quand une adresse est en http simple vers une autre machine.',
    'A runner runs one step at a time, so concurrent builds queue. Its disk is a cache: a container started fresh takes its inputs again.':
        'Un runner exécute une étape à la fois\u00a0: les builds simultanés sont donc mis en file d’attente. Son disque est un cache\u00a0: un conteneur redémarré à neuf reçoit de nouveau ses entrées.',
    "C and C++ outputs match a local build byte for byte. Rust archives built on an amd64 runner differ from ones built on arm64: a crate's metadata hash includes the machine that compiled it.":
        'Les sorties C et C++ sont identiques octet pour octet à celles d’un build local. Les bibliothèques statiques Rust compilées sur un runner amd64 diffèrent de celles compilées sur arm64\u00a0: l’empreinte des métadonnées d’une crate inclut la machine qui l’a compilée.',
    'Full reference, with the protocol: [remote-runner.md](https://github.com/crossbind/crossbind/blob/main/docs/api/remote-runner.md).':
        'Référence complète, avec le protocole\u00a0: [remote-runner.md](https://github.com/crossbind/crossbind/blob/main/docs/api/remote-runner.md).',
};
