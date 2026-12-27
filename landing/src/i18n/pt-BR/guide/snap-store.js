// The guide's "Snap Store" page (src/guide/pages/snap-store.js) in Brazilian Portuguese, keyed by its English.
export default {
    'Snap Store': 'Snap Store',
    'Release a Linux app in the Snap Store with one command, to its testers first and then to everyone, with its page kept in files.':
        'Lance um app de Linux na Snap Store com um único comando, primeiro para os testadores e depois para todos, com a página dele guardada em arquivos.',
    "`crossbind upload snap-store -p linux` builds the Linux app's snaps, x64 and arm64, and puts them out to the testers of a Snap Store channel, `edge` unless you name another; `crossbind release snap-store -p linux` then puts them out to everyone.":
        '`crossbind upload snap-store -p linux` compila os snaps do app de Linux, x64 e arm64, e os disponibiliza para os testadores de um canal da Snap Store, `edge` a menos que você indique outro; `crossbind release snap-store -p linux` então os disponibiliza para todos.',
    'What it needs': 'Do que ele precisa',
    'Both extensions: `crossbind add @crossbind/extension-snap @crossbind/extension-snap-store` installs and lists them.':
        'As duas extensões: `crossbind add @crossbind/extension-snap @crossbind/extension-snap-store` as instala e as lista.',
    "The snap's name, registered to your account on [the Store's page](https://dashboard.snapcraft.io/register-snap/). It is the `name` in `crossbind.config.js`, in lower case with a hyphen for each underscore and dot.":
        'O nome do snap, registrado para a sua conta na [página da loja](https://dashboard.snapcraft.io/register-snap/). É o `name` do `crossbind.config.js`, em minúsculas e com um hífen no lugar de cada sublinhado e ponto.',
    'A [sign-in](#sign-in) to that account.': 'Um [login](#sign-in) nessa conta.',
    'The upload checks all of it before the build, and `crossbind store snap-store` lists it at any time, with what each channel has now.':
        'O envio verifica tudo isso antes da compilação, e `crossbind store snap-store` lista tudo a qualquer momento, com o que cada canal tem agora.',
    'Signing in': 'Login',
    "The Snap Store takes uploads from an Ubuntu One account. The first upload in a terminal signs you in to it in your browser, on Ubuntu One's own page, so crossbind never sees your password. The browser has to run on the same machine. The system keychain keeps the sign-in, which lasts a year; `crossbind config delete SNAP_STORE_CREDENTIALS` removes it.":
        'A Snap Store aceita envios de uma conta do Ubuntu One. O primeiro envio em um terminal faz você entrar nela pelo navegador, na página do próprio Ubuntu One, então o crossbind nunca vê a sua senha. O navegador tem de rodar na mesma máquina. O chaveiro do sistema guarda o login, que vale por um ano; `crossbind config delete SNAP_STORE_CREDENTIALS` o remove.',
    'Channels and rollouts': 'Canais e lançamentos graduais',
    'The testing channel an upload puts the snaps on: `edge`, `beta` or `candidate`. A prerelease version, such as `1.2.3-beta.1`, goes to `edge` and `beta` alone.':
        'O canal de teste em que um envio coloca os snaps: `edge`, `beta` ou `candidate`. Uma versão de pré-lançamento, como `1.2.3-beta.1`, só vai para `edge` e `beta`.',
    'Testers get the app with `sudo snap install <name> --edge`. The Store checks each snap, and a person may look at the first one and at one with a new permission: the upload says so, and the snap goes out to its channel once it is let through.':
        'Os testadores obtêm o app com `sudo snap install <name> --edge`. A loja verifica cada snap, e uma pessoa pode analisar o primeiro e os que pedem uma permissão nova: o envio avisa, e o snap sai no canal dele assim que for aprovado.',
    '`crossbind release snap-store` puts the newest snaps the testing channels have on `stable`, with no build, after the [page](#page). `--rollout 10` gives them to that percent of the devices first, and a release with a higher `--rollout`, or none, raises it.':
        '`crossbind release snap-store` envia primeiro a [página](#page) e depois coloca em `stable`, sem compilar, os snaps mais recentes dos canais de teste. `--rollout 10` os entrega primeiro a essa porcentagem dos dispositivos, e uma publicação com um `--rollout` maior, ou sem ele, a aumenta.',
    "The app's page": 'A página do app',
    "The first snap brings its title, summary and description to the page. A release or `crossbind store snap-store --send` adds the app's icon where the page has none. `store/snap-store` holds the rest, in one language, as the Snap Store shows a page in one:":
        'O primeiro snap leva o título, o resumo e a descrição dele para a página. Um lançamento ou `crossbind store snap-store --send` adiciona o ícone do app quando a página não tem nenhum. `store/snap-store` tem o resto, em um só idioma, já que a Snap Store mostra cada página em apenas um:',
    '`crossbind store snap-store --send` sends what differs from the page the Store has, and a release sends it too. What the folder leaves out stays as the Store has it. Images are PNG or JPEG, and one the Store would refuse stops the command before anything goes.':
        '`crossbind store snap-store --send` envia o que difere da página que a loja tem, e uma publicação também envia. O que a pasta deixa de fora continua como a loja tem. As imagens são PNG ou JPEG, e uma que a loja recusaria interrompe o comando antes de qualquer envio.',
    Permissions: 'Permissões',
    "The user turns on the camera and the microphone of a snap, as [`snap()`](/extensions/snap/#permissions) says. The Store's reviewers can turn one on from the start for an app that needs it: ask in [the Store's forum](https://forum.snapcraft.io/c/store-requests/19).":
        'O usuário ativa a câmera e o microfone de um snap, como explica [`snap()`](/extensions/snap/#permissions). Os revisores da loja podem ativar um deles desde o início para um app que precise: peça no [fórum da loja](https://forum.snapcraft.io/c/store-requests/19).',
    'From CI': 'Na CI',
    "CI asks nothing, so it takes the sign-in from `CROSSBIND_SNAP_STORE_CREDENTIALS`, a secret that holds what this command of Canonical's snapcraft prints:":
        'A CI não pergunta nada, então pega o login de `CROSSBIND_SNAP_STORE_CREDENTIALS`, um segredo com o que este comando do snapcraft, a ferramenta da Canonical, imprime:',
    "The snaps build in crossbind's linux image, so any Linux runner with Docker uploads them. A release builds nothing and runs anywhere.":
        'Os snaps são compilados na imagem linux do crossbind, então qualquer executor Linux com Docker os envia. Uma publicação não compila nada e roda em qualquer lugar.',
    'The [snap-store](/extensions/snap-store/) extension is this publisher; an extension of yours with that name replaces it ([Extensions](/guide/using-extensions/#replace)). Full reference: [Stores](/reference/app/stores/).':
        'A extensão [snap-store](/extensions/snap-store/) é este publicador; uma extensão sua com esse nome o substitui ([Extensões](/guide/using-extensions/#replace)). Referência completa: [Lojas](/reference/app/stores/).',
};
