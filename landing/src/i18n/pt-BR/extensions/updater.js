// The updater extension's page, its README (extensions/updater/README.md), in Brazilian Portuguese, keyed by its English.
export default {
    updater: 'updater',
    "A desktop app's own updates, each checked against its Ed25519 signature.":
        'As atualizações próprias de um app de desktop, cada uma verificada pela assinatura Ed25519 dela.',
    npm: 'npm',
    Source: 'Código-fonte',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Ela vem com `@crossbind/core-app-host`: não há nada para instalar nem listar.',
    Use: 'Uso',
    '`updater.install` downloads the version `updater.check` found, installs it once its signature holds, then quits the app and opens the new one.':
        '`updater.install` baixa a versão que `updater.check` encontrou, instala-a assim que a assinatura dela é válida e então fecha o app e abre o novo.',
    Options: 'Opções',
    "`app.updater` turns it on: `{ url, publicKey }`, the address of the manifest an update is listed in and the Ed25519 public key that checks it. `npx crossbind app key updater` makes the key pair; a build with the private key in `CROSSBIND_UPDATER_PRIVATE_KEY` writes each platform's update and its signed manifest beside the app.":
        '`app.updater` a ativa: `{ url, publicKey }`, o endereço do manifesto em que uma atualização é listada e a chave pública Ed25519 que a verifica. `npx crossbind app key updater` cria o par de chaves; uma compilação com a chave privada em `CROSSBIND_UPDATER_PRIVATE_KEY` escreve ao lado do app a atualização de cada plataforma e o manifesto assinado dela.',
    Platforms: 'Plataformas',
    'macOS, Linux and Windows. A Linux app updates itself from what `tar-gz` makes, and a Windows app from what `nsis` makes. An iOS or Android app updates through its store, and a Windows app installed from its MSIX package through Windows: `updater.check()` rejects there.':
        'macOS, Linux e Windows. Um app de Linux se atualiza a partir do que a `tar-gz` gera, e um app de Windows, a partir do que a `nsis` gera. Um app de iOS ou de Android se atualiza pela loja dele, e um app de Windows instalado a partir do pacote MSIX dele, pelo Windows: ali, `updater.check()` rejeita.',
    'Replace or leave out': 'Substituir ou deixar de fora',
    "It holds the role `updater`. An extension with `replaces: 'updater'` takes it; `app: { without: ['updater'] }` in `crossbind.config.js` leaves it out. Its update goes with it. Leaving it out while `app.updater` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Ela ocupa o papel `updater`. Uma extensão com `replaces: 'updater'` o assume; `app: { without: ['updater'] }` no `crossbind.config.js` a deixa de fora. A atualização dela também sai. Deixá-la de fora enquanto `app.updater` está definido interrompe a compilação. [O guia](/guide/extensions/#replace) mostra como, e [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions), o que uma substituta responde.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates) has the manifest and where to put it.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates) tem o manifesto e onde colocá-lo.',
    'It carries Monocypher 4.0.3 (BSD-2-Clause or CC0-1.0), whose Ed25519 and SHA-512 check an update, in `native/monocypher/`; provenance in its README.':
        'Ela traz o Monocypher 4.0.3 (BSD-2-Clause ou CC0-1.0), cujos Ed25519 e SHA-512 verificam uma atualização, em `native/monocypher/`; a procedência está no README dele.',
};
