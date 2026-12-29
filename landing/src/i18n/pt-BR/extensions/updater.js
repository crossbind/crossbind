// The updater extension's page, its README (extensions/updater/README.md), in Brazilian Portuguese, keyed by its English.
export default {
    updater: 'updater',
    "An app's own updates, whole or of its page alone, each checked against its Ed25519 signature.":
        'As atualizações próprias de um app, inteiro ou só da página dele, cada uma verificada pela assinatura Ed25519 dela.',
    npm: 'npm',
    Source: 'Código-fonte',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`, with the address of the manifest an update is listed in and the Ed25519 public key that checks it:":
        'Isso a instala com o gerenciador de pacotes do app e a lista no `crossbind.config.js` do app, com o endereço do manifesto em que uma atualização é listada e a chave pública Ed25519 que a verifica:',
    Use: 'Uso',
    '`updater.install` downloads the version `updater.check` found, installs it once its signature holds, then quits the app and opens the new one.':
        '`updater.install` baixa a versão que `updater.check` encontrou, instala-a assim que a assinatura dela é válida e então fecha o app e abre o novo.',
    'With `pageUrl` beside `publicKey`, an app from a store takes a new page without a new version there. `npx crossbind updater build` makes that update, `npx crossbind updater upload` puts it into the Cloudflare R2 bucket `uploadTo` names, and the page keeps it with `updater.ready()`. [The guide](/guide/updates/#page-updates) has the steps.':
        'Com `pageUrl` ao lado de `publicKey`, um app de uma loja recebe uma página nova sem uma versão nova lá. `npx crossbind updater build` cria essa atualização, `npx crossbind updater upload` a envia para o bucket do Cloudflare R2 que `uploadTo` informa, e a página a mantém com `updater.ready()`. [O guia](/guide/updates/#page-updates) tem os passos.',
    "`npx crossbind key create updater` makes the key pair; a build with the private key in `CROSSBIND_UPDATER_PRIVATE_KEY` writes each platform's update and its signed manifest beside the app.":
        '`npx crossbind key create updater` cria o par de chaves; uma compilação com a chave privada em `CROSSBIND_UPDATER_PRIVATE_KEY` grava ao lado do app a atualização de cada plataforma e o manifesto assinado dela.',
    Platforms: 'Plataformas',
    'macOS, Linux and Windows. A Linux app updates itself from what `tar-gz` makes, and a Windows app from what `nsis` makes. An iOS or Android app updates through its store, and a Windows app installed from its MSIX package through Windows: `updater.check()` rejects there, unless the app takes updates of its page.':
        'macOS, Linux e Windows. Um app de Linux se atualiza a partir do que a `tar-gz` gera, e um app de Windows, a partir do que a `nsis` gera. Um app de iOS ou de Android se atualiza pela loja dele, e um app de Windows instalado a partir do pacote MSIX dele, pelo Windows: ali, `updater.check()` rejeita, a menos que o app receba atualizações da página dele.',
    'The Mac App Store, the Microsoft Store and the Snap Store update their apps themselves: in the builds they get, updater takes updates of the page alone. GitHub Releases reads its url to warn where the app would not update from the newest release.':
        'A Mac App Store, a Microsoft Store e a Snap Store atualizam elas mesmas os apps delas: nas compilações que recebem, o atualizador só recebe atualizações da página. O GitHub Releases lê a url dele para avisar onde o app não se atualizaria a partir da release mais recente.',
    '[The reference](/reference/app/updates/) has the manifest and where to put it.':
        '[A referência](/reference/app/updates/) tem o manifesto e onde colocá-lo.',
    'It carries Monocypher 4.0.3 (BSD-2-Clause or CC0-1.0), whose Ed25519 and SHA-512 check an update, in `native/monocypher/`; provenance in its README.':
        'Ela traz o Monocypher 4.0.3 (BSD-2-Clause ou CC0-1.0), cujos Ed25519 e SHA-512 verificam uma atualização, em `native/monocypher/`; a procedência está no README dele.',
};
