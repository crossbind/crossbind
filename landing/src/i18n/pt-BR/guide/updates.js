// The guide's "Updates" page (src/guide/pages/updates.js) in Brazilian Portuguese, keyed by its English.
export default {
    Updates: 'Atualizações',
    'Update a desktop app as a whole, or the page of an app from a store, with updates that only your key signs.':
        'Atualize um app de desktop por inteiro, ou a página de um app de uma loja, com atualizações que só a sua chave assina.',
    'A desktop app can update itself from the address in `updater({ url })`, with updates signed by a key only you hold. The build writes each update beside the app, and your page decides when to install one. An app from a store updates through its store, but it can [take a new page](/guide/updates/#page-updates) from your server in between.':
        'Um app de desktop pode se atualizar a partir do endereço em `updater({ url })`, com atualizações assinadas por uma chave que só você tem. A compilação escreve cada atualização ao lado do app, e a sua página decide quando instalar uma. Um app de uma loja se atualiza pela loja dele, mas entre uma versão e outra pode [receber uma página nova](/guide/updates/#page-updates) do seu servidor.',
    'The key': 'A chave',
    "`crossbind add @crossbind/extension-updater` installs the updater and lists it, and `crossbind key create updater` makes the key pair. The public key goes in its call, beside the address of the update's manifest:":
        '`crossbind add @crossbind/extension-updater` instala o atualizador e o lista, e `crossbind key create updater` cria o par de chaves. A chave pública vai na chamada dele, ao lado do endereço do manifesto da atualização:',
    'The private key goes in `CROSSBIND_UPDATER_PRIVATE_KEY` where the app is built, and nowhere else: whoever has it can sign an update the app installs.':
        'A chave privada vai em `CROSSBIND_UPDATER_PRIVATE_KEY` onde o app é compilado, e em nenhum outro lugar: quem a tem pode assinar uma atualização que o app instala.',
    'What the build writes': 'O que a compilação escreve',
    "With the private key, `crossbind build` writes each desktop app's update beside the app, signed with Ed25519:":
        'Com a chave privada, o `crossbind build` escreve a atualização de cada app de desktop ao lado do app, assinada com Ed25519:',
    "`release/<name>-<platform>-<arch>.update.json`, the manifest: `package.json`'s version, the update's file and its signature.":
        '`release/<name>-<platform>-<arch>.update.json`, o manifesto: a versão do `package.json`, o arquivo da atualização e a assinatura dele.',
    'The update file: on macOS `release/<name>-darwin-<arch>.app.zip`, the signed and notarized app; on Linux the `.tar.gz` of the `tar-gz` installer; on Windows the setup program of the `nsis` installer. Keep those packagers out of `without`.':
        'O arquivo de atualização: no macOS, `release/<name>-darwin-<arch>.app.zip`, o app assinado e notarizado; no Linux, o `.tar.gz` do instalador `tar-gz`; no Windows, o programa de instalação do instalador `nsis`. Mantenha esses empacotadores fora de `without`.',
    'Upload both where `url` points, the file beside the manifest; `{platform}` is `darwin`, `linux` or `win32`, and `{arch}` is `x64` or `arm64`. A GitHub release works as it is: [GitHub Releases](/guide/github-releases/#updates) uploads them and gives the address.':
        'Envie os dois para onde `url` aponta, o arquivo ao lado do manifesto; `{platform}` é `darwin`, `linux` ou `win32`, e `{arch}` é `x64` ou `arm64`. Uma release do GitHub funciona como está: [GitHub Releases](/guide/github-releases/#updates) os envia e dá o endereço.',
    'Checking from the page': 'Verificando a partir da página',
    'The page checks for an update and installs it when it decides to, such as after its user agrees; the app never asks on its own:':
        'A página procura uma atualização e a instala quando decidir, como depois que quem usa o app concordar; o app nunca pergunta por conta própria:',
    "`updater.check()` resolves to `{ version }` when the manifest's version is newer than the app's (by semver), else `null`.":
        '`updater.check()` resolve para `{ version }` quando a versão do manifesto é mais nova que a do app (pelo semver), senão para `null`.',
    "`updater.install()` downloads the file and installs it only if the signature covers the app's id, platform, architecture, version and the file's SHA-512. The app then quits and opens the new version, so save what you need first; the promise rejects if installing fails.":
        '`updater.install()` baixa o arquivo e só o instala se a assinatura cobrir o id, a plataforma, a arquitetura e a versão do app e o SHA-512 do arquivo. O app então fecha e abre a nova versão, então salve o que precisar antes; a promise rejeita se a instalação falhar.',
    'One check or install runs at a time; another rejects meanwhile. A manifest over 64 KiB or a file over 2 GiB fails.':
        'Uma verificação ou instalação roda por vez; outra, nesse meio-tempo, rejeita. Um manifesto acima de 64 KiB ou um arquivo acima de 2 GiB falha.',
    'In development, `check()` works but `install()` replaces nothing.':
        'Em desenvolvimento, `check()` funciona, mas `install()` não substitui nada.',
    'The app\'s C++ calls the same by name, with `invoke("updater.check", …)` from `<crossbind/extension.h>`.':
        'O C++ do app chama o mesmo pelo nome, com `invoke("updater.check", …)` de `<crossbind/extension.h>`.',
    'How it installs': 'Como a instalação acontece',
    "**macOS:** the bundle in the zip takes the app's place, and opens.":
        '**macOS:** o bundle do zip ocupa o lugar do app e abre.',
    "**Linux:** the folder in the archive takes the app's place, and its executable opens.":
        '**Linux:** a pasta do arquivo compactado ocupa o lugar do app, e o executável dela abre.',
    '**Windows:** the setup program waits up to 30 seconds for the app to quit, installs the update and opens it; if the app does not quit, it opens the old one again.':
        '**Windows:** o programa de instalação espera até 30 segundos para o app fechar, instala a atualização e a abre; se o app não fechar, ele abre o antigo de novo.',
    'On macOS and Linux the swap happens in one step, which local file systems such as APFS and ext4 support; on a network share the update fails and the app stays as it is. An app updates only where its user can change it: a macOS app run from its disk image or download folder updates once moved to Applications, and a Linux app installed from its Debian package updates through the package manager.':
        'No macOS e no Linux, a troca acontece em um passo, o que sistemas de arquivos locais como APFS e ext4 suportam; em um compartilhamento de rede, a atualização falha e o app continua como está. Um app só se atualiza onde quem o usa pode alterá-lo: um app de macOS rodado a partir da imagem de disco ou da pasta de downloads se atualiza depois de movido para a pasta Aplicativos, e um app de Linux instalado a partir do pacote Debian se atualiza pelo gerenciador de pacotes.',
    'Who an update comes from': 'De quem vem uma atualização',
    'An app signed for its platform accepts updates only from its own signer, so the updater key alone cannot install anything else:':
        'Um app assinado para a plataforma dele só aceita atualizações de quem o assinou, então a chave do atualizador sozinha não consegue instalar outra coisa:',
    "**macOS:** the bundle in the zip must meet the requirement the app's own signature states; for a Developer ID, that names its identifier and team.":
        '**macOS:** o bundle do zip deve atender ao requisito que a própria assinatura do app declara; para um Developer ID, esse requisito indica o identificador e a equipe de desenvolvimento dele.',
    "**Windows:** the setup program must carry an Authenticode signature Windows trusts, whose certificate has the same common name as the app's. A common name is only a name: any authority Windows trusts may certify it for whoever it finds holds it, and Windows checks no revocation for it.":
        '**Windows:** o programa de instalação deve trazer uma assinatura Authenticode em que o Windows confia, cujo certificado tenha o mesmo nome comum (common name) que o do app. Um nome comum é só um nome: qualquer autoridade em que o Windows confia pode certificá-lo para quem ela constatar que o detém, e o Windows não verifica revogação para ele.',
    'A renewed certificate keeps the team and the common name, so its updates install. An app signed ad hoc or not at all, and a Linux app, accept any update the key signed. A Windows app signed with a certificate Windows does not trust, such as a self-signed one, installs no update and says why.':
        'Um certificado renovado mantém a equipe de desenvolvimento e o nome comum, então as atualizações dele são instaladas. Um app assinado ad hoc ou sem assinatura, e um app de Linux, aceitam qualquer atualização que a chave assinou. Um app de Windows assinado com um certificado em que o Windows não confia, como um autoassinado, não instala nenhuma atualização e diz por quê.',
    'Updating the page of a store app': 'Atualizar a página de um app de loja',
    'An app from the App Store, Google Play or another store can take a new page from your server without a new version in the store: its HTML, CSS, JavaScript and the files beside them. Its C++, its extensions and their options stay as the store installed them. Add `pageUrl` to the call before you send the app to the store, as an app without it never asks:':
        'Um app da App Store, do Google Play ou de outra loja pode receber uma página nova do seu servidor sem uma versão nova na loja: o HTML, o CSS, o JavaScript e os arquivos que os acompanham. O C++, as extensões e as opções delas ficam como a loja instalou. Adicione `pageUrl` à chamada antes de enviar o app à loja, pois um app sem ela nunca pergunta:',
    'An app that has no desktop version outside the stores needs no `url`. In the page, call `updater.ready()` once the page has drawn and its calls to the C++ answer, then look for an update:':
        'Um app sem versão de desktop fora das lojas não precisa de `url`. Na página, chame `updater.ready()` quando ela tiver sido desenhada e as chamadas dela ao C++ responderem, e então procure uma atualização:',
    '`updater.ready()` keeps an update. If its page does not call it within 10 seconds in front of the user, or in three starts, the app goes back to the page before and does not install that version again.':
        '`updater.ready()` mantém uma atualização. Se a página dela não a chamar em 10 segundos diante do usuário, ou em três inicializações, o app volta à página anterior e não instala essa versão de novo.',
    '`restart: false` shows the new page from the next start of the app. Without it every window shows the new page at once, so save what you need first.':
        '`restart: false` mostra a página nova a partir da próxima inicialização do app. Sem isso, cada janela mostra a página nova na hora, então salve antes o que você precisa.',
    'To send an update, raise the version in `package.json`, build the page for each platform with the private key set, and upload what is in `release/updates/` to where `pageUrl` points, the `.page-update` file last:':
        'Para enviar uma atualização, aumente a versão no `package.json`, compile a página para cada plataforma com a chave privada definida e envie o que está em `release/updates/` para onde `pageUrl` aponta, com o arquivo `.page-update` por último:',
    "Where `pageUrl` shows a bucket of Cloudflare R2, `crossbind updater upload` does the upload. Name the bucket in `updater()` as `uploadTo: 'https://<account>.r2.cloudflarestorage.com/<bucket>'`, and keep its access key with `crossbind config set UPDATER_ACCESS_KEY_ID` and `crossbind config set UPDATER_SECRET_ACCESS_KEY`.":
        "Se `pageUrl` mostra um bucket do Cloudflare R2, o `crossbind updater upload` cuida do envio. Informe o bucket em `updater()` como `uploadTo: 'https://<account>.r2.cloudflarestorage.com/<bucket>'` e guarde a chave de acesso dele com `crossbind config set UPDATER_ACCESS_KEY_ID` e `crossbind config set UPDATER_SECRET_ACCESS_KEY`.",
    'Do the same for each version you send to a store, so that its address answers from the first day. After a change of the C++, an extension or crossbind, the apps that are out do not take the update, and the command says so: send that change through the store.':
        'Faça o mesmo para cada versão que você envia a uma loja, para que o endereço dela responda desde o primeiro dia. Depois de uma mudança no C++, em uma extensão ou no crossbind, os apps já publicados não recebem a atualização, e o comando avisa: envie essa mudança pela loja.',
    "Use this for fixes, texts and small changes. Apple's App Review Guideline 2.5.2 does not allow an app to download code that adds or changes its features, so a new feature goes through the store. [Page updates](/reference/app/updates/#page-updates) has the files, the limits and which apps an update fits.":
        'Use isto para correções, textos e mudanças pequenas. A App Review Guideline 2.5.2 da Apple não permite que um app baixe código que adicione ou mude os recursos dele, então um recurso novo vai pela loja. [Atualizações da página](/reference/app/updates/#page-updates) traz os arquivos, os limites e os apps a que uma atualização serve.',
    'What the build checks': 'O que a compilação verifica',
    "`crossbind build` stops before compiling unless `url` is https (or http on localhost) and names a manifest, the public key is a valid one, the `package.json` version is semver, and the private key is the public key's pair.":
        'O `crossbind build` para antes de compilar, a menos que `url` seja https (ou http no localhost) e indique um manifesto, a chave pública seja válida, a versão do `package.json` seja semver e a chave privada seja o par da chave pública.',
    'The [updater](/extensions/updater/) extension does all of this; an app has it only where its config lists it. Full reference: [Updates](/reference/app/updates/).':
        'A extensão [updater](/extensions/updater/) faz tudo isso; um app só a tem onde a configuração dele a lista. Referência completa: [Atualizações](/reference/app/updates/).',
};
