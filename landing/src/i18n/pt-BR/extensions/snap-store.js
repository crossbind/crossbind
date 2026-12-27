// The snap-store extension's page, its README (extensions/snap-store/README.md), in Brazilian Portuguese, keyed by its English.
export default {
    'snap-store': 'snap-store',
    "Sends a Linux app's snaps to a testing channel of the Snap Store, puts what the testers have out to everyone, and sends the app's page.":
        'Envia os snaps de um app de Linux para um canal de teste da Snap Store, disponibiliza para todos o que os testadores têm e envia a página do app.',
    npm: 'npm',
    Source: 'Código-fonte',
    Install: 'Instalação',
    "That installs both with the app's package manager and lists them in the app's `crossbind.config.js`:":
        'Isso instala as duas com o gerenciador de pacotes do app e as lista no `crossbind.config.js` do app:',
    Use: 'Uso',
    'An upload builds a snap for each architecture and puts it on a testing channel: `edge` unless `--channel` names `beta` or `candidate`. A release puts the newest snaps the testing channels have on `stable`, with no build, and `--rollout` gives them to a percent of the devices first. The page in `store/snap-store` goes with a release, or alone with `crossbind store snap-store --send`.':
        'Um envio compila um snap para cada arquitetura e o coloca em um canal de teste: `edge`, a menos que `--channel` indique `beta` ou `candidate`. Uma publicação coloca em `stable`, sem compilar, os snaps mais recentes dos canais de teste, e `--rollout` os entrega primeiro a uma porcentagem dos dispositivos. A página em `store/snap-store` vai com uma publicação, ou sozinha com `crossbind store snap-store --send`.',
    Platforms: 'Plataformas',
    'A Linux app, which [`snap()`](/extensions/snap/) packs.':
        'Um app de Linux, que [`snap()`](/extensions/snap/) empacota.',
    "[The guide](/guide/snap-store/) has what it needs, how it signs in and the page's files.":
        '[O guia](/guide/snap-store/) mostra do que ela precisa, como faz login e os arquivos da página.',
};
