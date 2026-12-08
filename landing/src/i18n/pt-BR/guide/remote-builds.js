// The guide's "Remote builds" page (src/guide/pages/remote-builds.js) in Brazilian Portuguese, keyed by its English.
export default {
    'Remote builds': 'Compilações remotas',
    'Run the toolchain steps on crossbind cloud or on a runner of your own instead of the local Docker.':
        'Rode as etapas da toolchain no crossbind cloud ou em um executor seu, em vez do Docker local.',
    'Each toolchain step of a build (compile, link, bindings, cargo, Conan) normally runs in a pinned Docker image on your machine. With `RUNNER=REMOTE` those steps run on a runner instead, crossbind cloud or one of your own, and your machine needs no Docker.':
        'Cada etapa da toolchain de uma compilação (compilação, vinculação, bindings, cargo, Conan) normalmente roda em uma imagem Docker fixada na sua máquina. Com `RUNNER=REMOTE`, essas etapas rodam em um executor, o crossbind cloud ou um seu, e a sua máquina não precisa de Docker.',
    'When it helps': 'Quando ajuda',
    '**A machine without Docker.** The build runs as usual; only its toolchain steps run elsewhere.':
        '**Uma máquina sem Docker.** A compilação roda como de costume; só as etapas da toolchain rodam em outro lugar.',
    '**One build machine for several people.** `crossbind runner start --host 0.0.0.0` serves the other machines on a network you trust.':
        '**Uma máquina de compilação para várias pessoas.** `crossbind runner start --host 0.0.0.0` atende as outras máquinas em uma rede em que você confia.',
    '**CI.** Environment variables choose the runner per job, with nothing written to `~/.crossbind/config.json`.':
        '**CI.** Variáveis de ambiente escolhem o executor por job, sem nada escrito em `~/.crossbind/config.json`.',
    'iOS and macOS builds still compile with Xcode on the Mac under every runner; only their bridge steps go to the web runner. Your JavaScript never leaves the machine.':
        'As compilações de iOS e macOS continuam compilando com o Xcode no Mac com qualquer executor; só as etapas de ponte delas vão para o executor web. O seu JavaScript nunca sai da máquina.',
    'Apps for Android, Linux and Windows are the exception: `crossbind app` builds them only in the local Docker, under `RUNNER=DOCKER_RUN` or `DOCKER_EXEC`.':
        'Os apps de Android, Linux e Windows são a exceção: o `crossbind app` só os compila no Docker local, com `RUNNER=DOCKER_RUN` ou `DOCKER_EXEC`.',
    'crossbind cloud': 'crossbind cloud',
    'Sign in with Apple, Google or GitHub, and every toolchain image (web, android, linux and windows) builds on crossbind cloud:':
        'Entre com a Apple, o Google ou o GitHub, e todas as imagens da toolchain (web, android, linux e windows) compilam no crossbind cloud:',
    "`crossbind login` shows a code to enter on crossbind cloud's device page, [crossbind.dev/device](https://crossbind.dev/device/), where you sign in with Apple, Google or GitHub. Once you approve the code, the page shows a number to type at the terminal, which gets one try, so `crossbind login` needs a terminal. None of them is asked for a permission, and a GitHub account younger than 30 days signs in as a new account, with no build minutes until it is 30 days old. The token is kept in `~/.crossbind/credentials.json`, readable only by you, and stops working after 90 days unused. The cloud is used only while no runner address is set: setting one, for any image, keeps every image off the cloud.":
        '`crossbind login` mostra um código para digitar na página de dispositivos do crossbind cloud, [crossbind.dev/device](https://crossbind.dev/device/), onde você entra com a Apple, o Google ou o GitHub. Depois que você aprova o código, a página mostra um número para digitar no terminal, que tem uma única tentativa; por isso, o `crossbind login` precisa de um terminal. Nenhuma permissão é pedida a nenhum deles, e uma conta do GitHub com menos de 30 dias entra como uma conta nova, sem minutos de compilação até completar 30 dias. O token fica guardado em `~/.crossbind/credentials.json`, legível só por você, e para de funcionar depois de 90 dias sem uso. A nuvem só é usada enquanto nenhum endereço de executor estiver definido: definir um, para qualquer imagem, mantém todas as imagens fora da nuvem.',
    "**Time.** 60 build minutes a month per account, counted from a build's first step until a minute after its last. They reset on the 1st (UTC); `crossbind usage` shows them by image. An account made by signing in with Apple or Google gets them 30 days after it was made, or as soon as it links a GitHub account on its page.":
        '**Tempo.** 60 minutos de compilação por mês por conta, contados da primeira etapa de uma compilação até um minuto depois da última. Eles são zerados no dia 1º (UTC); `crossbind usage` os mostra por imagem. Uma conta criada ao entrar com a Apple ou o Google os recebe 30 dias depois de criada, ou assim que vincular uma conta do GitHub na página dela.',
    "**Shared caps.** Everyone's build time together is capped per day and per month. When your minutes or a cap run out, steps stop with a message; `CROSSBIND_RUNNER=DOCKER_RUN` builds in the local Docker instead.":
        '**Limites compartilhados.** O tempo de compilação de todo mundo junto tem um limite por dia e por mês. Quando os seus minutos ou um limite se esgotam, as etapas param com uma mensagem; `CROSSBIND_RUNNER=DOCKER_RUN` compila no Docker local no lugar.',
    '**Isolation.** Each account gets a microVM of its own per image, stopped and wiped a minute after its last step.':
        '**Isolamento.** Cada conta ganha uma microVM própria por imagem, parada e apagada um minuto depois da última etapa.',
    '**Network.** A cloud runner downloads from crates.io, ConanCenter and GitHub and reaches nothing else, so a Conan recipe whose sources live on another host, or a step that uploads, fails there.':
        '**Rede.** Um executor na nuvem baixa do crates.io, do ConanCenter e do GitHub e não acessa mais nada, então uma receita do Conan cujo código-fonte fica em outro servidor, ou uma etapa que envia arquivos, falha ali.',
    '**Versions.** The cloud runs the toolchain images of the current crossbind release; a crossbind that pins other images stops with `toolchain mismatch` until you upgrade.':
        '**Versões.** A nuvem roda as imagens da toolchain da versão atual do crossbind; um crossbind que fixa outras imagens para com `toolchain mismatch` até você atualizar.',
    "The cloud keeps your GitHub id and name, or Apple's or Google's id for you, when you signed in, your tokens' hashes and how long your runners were up: no email, and none of your sources once a runner stops. `crossbind logout` revokes this machine's token (`--all` every machine's), and `crossbind account delete --yes` deletes the account; see [Privacy](/privacy/).":
        'A nuvem guarda o seu ID e o seu nome no GitHub, ou o ID que a Apple ou o Google dá a você, quando você entrou, os hashes dos seus tokens e por quanto tempo os seus executores ficaram ligados: nenhum e-mail, e nada do seu código-fonte depois que um executor para. `crossbind logout` revoga o token desta máquina (`--all`, o de todas as máquinas), e `crossbind account delete --yes` exclui a conta; veja [Privacidade](/privacy/).',
    'A runner of your own': 'Um executor seu',
    'A runner is the toolchain image your crossbind pins, plus a small server that ships inside the CLI. Start one in the local Docker to try it, or to build for other machines:':
        'Um executor é a imagem da toolchain que o seu crossbind fixa, mais um pequeno servidor que vem dentro da CLI. Inicie um no Docker local para experimentar, ou para compilar para outras máquinas:',
    '`runner start` prints the next three commands, with its token. It listens on `127.0.0.1`; `--host 0.0.0.0` opens it to other machines over plain HTTP, so keep it on a network you trust or put TLS in front of it. `--role android`, `linux` or `windows` starts the other images, on ports 8788 to 8790; `runner delete` removes a runner.':
        '`runner start` imprime os três próximos comandos, com o token dele. Ele escuta em `127.0.0.1`; `--host 0.0.0.0` o abre para outras máquinas por HTTP simples, então mantenha-o em uma rede em que você confia ou coloque TLS na frente dele. `--role android`, `linux` ou `windows` inicia as outras imagens, nas portas 8788 a 8790; `runner delete` remove um executor.',
    'To run one elsewhere, `crossbind runner init <platform>` writes a deploy folder and prints its steps with a new token:':
        'Para rodar um em outro lugar, `crossbind runner init <platform>` escreve uma pasta de implantação e imprime os passos dela com um novo token:',
    'Writes `Dockerfile` and `fly.toml`. One `performance-4x` machine with 16 GB, stopped when idle.':
        'Escreve `Dockerfile` e `fly.toml`. Uma máquina `performance-4x` com 16 GB, parada quando ociosa.',
    'Writes `Dockerfile`, `wrangler.jsonc` and `src/worker.js`. A `standard-4` container, or 1 to 4 vCPUs with `--vcpu`; it sleeps a minute after the last step.':
        'Escreve `Dockerfile`, `wrangler.jsonc` e `src/worker.js`. Um contêiner `standard-4`, ou de 1 a 4 vCPUs com `--vcpu`; ele hiberna um minuto depois da última etapa.',
    'Writes `env.yaml`. 4 vCPU and 8 GiB, one instance, scaled to zero when idle.':
        'Escreve `env.yaml`. 4 vCPUs e 8 GiB, uma instância, reduzida a zero quando ociosa.',
    'Writes `containerapp.yaml`. 4 vCPU and 8 GiB, one replica, scaled to zero about five minutes after the last request; it wakes slower than the others.':
        'Escreve `containerapp.yaml`. 4 vCPUs e 8 GiB, uma réplica, reduzida a zero cerca de cinco minutos depois da última requisição; ela acorda mais devagar que as outras.',
    'Only the Cloudflare deploy needs the local Docker: `wrangler deploy` builds the image there. Fly, Cloud Run and Azure start a machine for any request, even one without the token, so keep the address private; the Cloudflare Worker refuses such a request before the container wakes.':
        'Só a implantação na Cloudflare precisa do Docker local: o `wrangler deploy` compila a imagem ali. Fly, Cloud Run e Azure iniciam uma máquina para qualquer requisição, mesmo uma sem o token, então mantenha o endereço privado; o Cloudflare Worker recusa uma requisição assim antes de o contêiner acordar.',
    'How a build picks its runner': 'Como uma compilação escolhe o executor',
    '`RUNNER` in `~/.crossbind/config.json` decides where every toolchain step runs, and the `CROSSBIND_RUNNER` environment variable overrides it for one shell or CI job. `crossbind.config.js` has no runner setting; a project that should always build remotely sets the variables in the script that runs the build.':
        '`RUNNER` em `~/.crossbind/config.json` decide onde cada etapa da toolchain roda, e a variável de ambiente `CROSSBIND_RUNNER` o substitui para um shell ou um job de CI. O `crossbind.config.js` não tem configuração de executor; um projeto que deve sempre compilar remotamente define as variáveis no script que roda a compilação.',
    'The default: a fresh container of the pinned image for each step.':
        'O padrão: um contêiner novo da imagem fixada para cada etapa.',
    'In the long-lived container `crossbind docker create` made.':
        'No contêiner de longa duração que o `crossbind docker create` criou.',
    'With the toolchain installed on the machine.': 'Com a toolchain instalada na máquina.',
    "On a runner: the image's own address, else the shared one; with no address set at all, crossbind cloud.":
        'Em um executor: o endereço próprio da imagem, senão o compartilhado; sem nenhum endereço definido, o crossbind cloud.',
    "Under `REMOTE` each toolchain image has its own address: a key of `~/.crossbind/config.json`, overridden by the environment variable of the same name with a `CROSSBIND_` prefix (`CROSSBIND_REMOTE_URL_WEB`). Tokens are secrets and never live in the file: each comes only from the variable paired with its address, so one image's token never reaches another image's runner.":
        'Com `REMOTE`, cada imagem da toolchain tem o próprio endereço: uma chave de `~/.crossbind/config.json`, substituída pela variável de ambiente de mesmo nome com o prefixo `CROSSBIND_` (`CROSSBIND_REMOTE_URL_WEB`). Os tokens são segredos e nunca ficam no arquivo: cada um vem só da variável pareada com o endereço dele, então o token de uma imagem nunca chega ao executor de outra.',
    Address: 'Endereço',
    Token: 'Token',
    'Steps it takes': 'Etapas que recebe',
    'wasm and wasi builds, and the bridge steps of every platform but android':
        'compilações wasm e wasi, e as etapas de ponte de todas as plataformas, menos android',
    'android builds and their bridge steps': 'compilações android e as etapas de ponte delas',
    'linux and linuxmusl builds': 'compilações linux e linuxmusl',
    'win32 builds': 'compilações win32',
    'every image without an address of its own': 'todas as imagens sem endereço próprio',
    'A step whose image has no address stops before anything is sent; it never falls back to the local Docker or to the cloud.':
        'Uma etapa cuja imagem não tem endereço para antes de qualquer coisa ser enviada; ela nunca recai no Docker local nem na nuvem.',
    'A desktop build takes its bridges from the web image, so `-p linux` needs a web runner and a linux runner.':
        'Uma compilação de desktop pega as pontes da imagem web, então `-p linux` precisa de um executor web e de um executor linux.',
    'Once per image, the build prints which runner its steps go to and which settings chose it.':
        'Uma vez por imagem, a compilação imprime para qual executor as etapas dela vão e quais configurações o escolheram.',
    'For a single build, the environment does the same without touching `~/.crossbind/config.json`:':
        'Para uma única compilação, as variáveis de ambiente fazem o mesmo sem mexer em `~/.crossbind/config.json`:',
    'What travels': 'O que trafega',
    'Each step is its own request, made only when the build runs that step; a step skipped because nothing changed sends nothing.':
        'Cada etapa é uma requisição própria, feita só quando a compilação roda essa etapa; uma etapa pulada porque nada mudou não envia nada.',
    "**Up:** the folders the step reads under `paths.base`: native sources and headers, the `.crossbind` cache, the output folder, the dependencies' prebuilt and header folders, crossbind's assets, and any file the command line names. JavaScript and TypeScript files, `.env` and `.env.*`, `.npmrc`, `.yarnrc`, `.yarnrc.yml`, `.netrc`, `node_modules` and `.git` never leave.":
        '**Ida:** as pastas que a etapa lê em `paths.base`: o código-fonte nativo e os arquivos de cabeçalho, o cache `.crossbind`, a pasta de saída, as pastas de pré-compilados e de arquivos de cabeçalho das dependências, os arquivos do crossbind e qualquer arquivo que a linha de comando cite. Arquivos JavaScript e TypeScript, `.env` e `.env.*`, `.npmrc`, `.yarnrc`, `.yarnrc.yml`, `.netrc`, `node_modules` e `.git` nunca saem.',
    '**Once:** the runner keeps files by their hash and asks only for what it lacks, so an unchanged file never travels twice, and a cut-off upload resumes.':
        '**Uma vez:** o executor guarda os arquivos pelo hash e só pede o que falta, então um arquivo que não mudou nunca trafega duas vezes, e um envio interrompido é retomado.',
    '**Down:** what the step created or changed in the cache and output folders, checked by hash; files it deleted are deleted locally too. Cargo `target` folders stay on the runner; only the release static libraries come back.':
        '**Volta:** o que a etapa criou ou mudou nas pastas de cache e de saída, verificado pelo hash; os arquivos que ela excluiu são excluídos localmente também. As pastas `target` do Cargo ficam no executor; só as bibliotecas estáticas de produção voltam.',
    'Versions, security and limits': 'Versões, segurança e limites',
    'A runner serves the toolchain of the crossbind that started or generated it. After upgrading crossbind, run `runner delete` and `runner start` again, or rerun `runner init` and redeploy; until then builds stop with `toolchain mismatch`.':
        'Um executor serve a toolchain do crossbind que o iniciou ou gerou. Depois de atualizar o crossbind, rode `runner delete` e `runner start` de novo, ou rode `runner init` de novo e reimplante; até lá, as compilações param com `toolchain mismatch`.',
    'A runner runs any command a token holder sends, with internet access, and keeps what earlier builds left: treat the token like a deploy key, and restart the runner after building something you do not trust.':
        'Um executor roda qualquer comando que quem tem o token enviar, com acesso à internet, e guarda o que compilações anteriores deixaram: trate o token como uma chave de implantação e reinicie o executor depois de compilar algo em que você não confia.',
    'A runner token has at least 16 characters. The client follows no redirect and warns when an address is plain http to another machine.':
        'Um token de executor tem pelo menos 16 caracteres. O cliente não segue redirecionamentos e avisa quando um endereço é http simples para outra máquina.',
    'A runner runs one step at a time, so concurrent builds queue. Its disk is a cache: a container started fresh takes its inputs again.':
        'Um executor roda uma etapa por vez, então compilações simultâneas entram na fila. O disco dele é um cache: um contêiner iniciado do zero recebe as entradas de novo.',
    "C and C++ outputs match a local build byte for byte. Rust archives built on an amd64 runner differ from ones built on arm64: a crate's metadata hash includes the machine that compiled it.":
        'As saídas de C e C++ batem byte a byte com as de uma compilação local. As bibliotecas estáticas Rust compiladas em um executor amd64 diferem das compiladas em arm64: o hash de metadados de um crate inclui a máquina que o compilou.',
    'Full reference, with the protocol: [remote-runner.md](https://github.com/crossbind/crossbind/blob/main/docs/api/remote-runner.md).':
        'Referência completa, com o protocolo: [remote-runner.md](https://github.com/crossbind/crossbind/blob/main/docs/api/remote-runner.md).',
};
