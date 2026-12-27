// The snap extension's page, its README (extensions/snap/README.md), in Brazilian Portuguese, keyed by its English.
export default {
    snap: 'snap',
    "A Linux app's snap, strictly confined, for the Snap Store.":
        'O snap de um app de Linux, com confinamento estrito, para a Snap Store.',
    npm: 'npm',
    Source: 'Código-fonte',
    Use: 'Uso',
    "A Linux build then writes a `.snap` named after the app and its architecture beside the app's folder. It holds the app alone: WebKitGTK and GTK come from the GNOME runtime snap, which snapd installs with it.":
        'Uma compilação de Linux escreve então um `.snap`, com o nome do app e da arquitetura dele, ao lado da pasta do app. Ele contém só o app: o WebKitGTK e o GTK vêm do snap de runtime do GNOME, que o snapd instala junto.',
    'Try it on a Linux machine with `sudo snap install --dangerous ./my-app-linux-x64.snap`, then send it to the Snap Store with [`snapStore()`](/guide/snap-store/).':
        'Teste-o em uma máquina Linux com `sudo snap install --dangerous ./my-app-linux-x64.snap` e depois envie-o para a Snap Store com [`snapStore()`](/guide/snap-store/).',
    'The Store updates the app. It keeps a prerelease, such as `1.2.3-beta.1`, to its `edge` and `beta` channels.':
        'A loja atualiza o app. Ela mantém uma versão de pré-lançamento, como `1.2.3-beta.1`, só nos canais `edge` e `beta`.',
    Permissions: 'Permissões',
    "A snap reaches only what its plugs name. The app gets its windows, sound, network, sign-in and the user's files without asking. `plugs` adds others by [snapd's names](https://snapcraft.io/docs/supported-interfaces), as `camera` and `audio-record`. The user turns those two on, in the system's settings or with `sudo snap connect my-app:camera`, and opens the app again.":
        'Um snap só alcança o que os plugs dele nomeiam. O app recebe as janelas, o som, a rede, o login e os arquivos do usuário sem perguntar. `plugs` adiciona outros pelos [nomes deles no snapd](https://snapcraft.io/docs/supported-interfaces), como `camera` e `audio-record`. O usuário ativa esses dois nos ajustes do sistema ou com `sudo snap connect my-app:camera` e abre o app de novo.',
    Platforms: 'Plataformas',
    'Linux, x64 and arm64.': 'Linux, x64 e arm64.',
    'Replace or leave out': 'Substituir ou deixar de fora',
    "An extension named `snap` with an installer takes its place, and `without: ['snap']` in `crossbind.config.js` leaves it out. [The reference](/reference/extension-api/publishers/#installers) says what one gives.":
        "Uma extensão chamada `snap` com um instalador ocupa o lugar dela, e `without: ['snap']` no `crossbind.config.js` a deixa de fora. [A referência](/reference/extension-api/publishers/#installers) diz o que um instalador oferece.",
};
