// The guide's "Installers and signing" page (src/guide/pages/installers.js) in Brazilian Portuguese, keyed by its English.
export default {
    'Installers and signing': 'Instaladores e assinatura',
    'The disk image, Debian package, setup program and archives a desktop app build writes, and the keys that sign a macOS or Windows app.':
        'A imagem de disco, o pacote Debian, o programa de instalação e os arquivos compactados que a compilação de um app de desktop escreve, e as chaves que assinam um app de macOS ou de Windows.',
    "`crossbind build` writes a desktop app's installers beside it: a disk image on macOS, a Debian package, a tar.gz and, on request, a snap on Linux, and a setup program, a zip and, on request, an MSIX package on Windows. Keys in the environment sign macOS and Windows apps; without them the app still builds, and the build warns what its users will see.":
        'O `crossbind build` escreve os instaladores de um app de desktop ao lado dele: uma imagem de disco no macOS, um pacote Debian, um tar.gz e, se você pedir, um snap no Linux, e um programa de instalação, um zip e, se você pedir, um pacote MSIX no Windows. Chaves no ambiente assinam os apps de macOS e de Windows; sem elas, o app é compilado mesmo assim, e a compilação avisa o que quem usa o app vai ver.',
    'What each platform gets': 'O que cada plataforma recebe',
    '`release/<name>.dmg`: a disk image with the app beside a link to Applications, for its user to drag it there.':
        '`release/<name>.dmg`: uma imagem de disco com o app ao lado de um link para a pasta Aplicativos, para quem usa o app arrastá-lo até lá.',
    '`release/<name>-linux-<arch>.deb`: a Debian package that puts the app in `/usr/lib/<package>`, its command in `/usr/bin`, and its entry and icon in the menu.':
        '`release/<name>-linux-<arch>.deb`: um pacote Debian que coloca o app em `/usr/lib/<package>`, o comando dele em `/usr/bin` e a entrada e o ícone dele no menu.',
    "`release/<name>-linux-<arch>.tar.gz`: the app's folder, which unpacks anywhere its user can write.":
        '`release/<name>-linux-<arch>.tar.gz`: a pasta do app, que pode ser descompactada em qualquer lugar onde quem usa o app pode escrever.',
    '`release/<name>-linux-<arch>.snap`: a snap for the Snap Store, made only where `extensions` lists [`snap()`](/extensions/snap/).':
        '`release/<name>-linux-<arch>.snap`: um snap para a Snap Store, gerado só onde `extensions` lista [`snap()`](/extensions/snap/).',
    '`release/<name>-win32-<arch>-setup.exe`: a setup program that installs the app for the current user, without administrator rights, in `%LOCALAPPDATA%\\Programs\\<app name>`.':
        '`release/<name>-win32-<arch>-setup.exe`: um programa de instalação que instala o app para o usuário atual, sem direitos de administrador, em `%LOCALAPPDATA%\\Programs\\<app name>`.',
    "`release/<name>-win32-<arch>.zip`: the app's folder, signed.":
        '`release/<name>-win32-<arch>.zip`: a pasta do app, assinada.',
    "`release/<name>-win32-<arch>.msix`: an MSIX package, made only on request. With `msix({ name, publisher, publisherDisplayName })` it carries the identity the [Microsoft Store](/guide/winget-microsoft-store/#microsoft-store) gives the app and stays unsigned, as the Store signs it; with `msix()` in `extensions` it is for handing out, signed with the app's key.":
        '`release/<name>-win32-<arch>.msix`: um pacote MSIX, criado só quando pedido. Com `msix({ name, publisher, publisherDisplayName })`, ele leva a identidade que a [Microsoft Store](/guide/winget-microsoft-store/#microsoft-store) dá ao app e fica sem assinatura, já que quem o assina é a Store; com `msix()` em `extensions`, ele serve para você distribuir por conta própria, assinado com a chave do app.',
    "**The Debian package** depends on WebKitGTK 4.1 (2.40 or later), GTK 3 and the packages its extensions name in `linux.depends`; `apt install ./<name>-linux-<arch>.deb` installs them with it. Its name is `name` in lower case, with hyphens for underscores, and its maintainer and description come from `package.json`'s `author` and `description`. It is not signed: apt checks repositories, not packages.":
        '**O pacote Debian** depende do WebKitGTK 4.1 (2.40 ou posterior), do GTK 3 e dos pacotes que as extensões dele indicam em `linux.depends`; `apt install ./<name>-linux-<arch>.deb` os instala junto. O nome dele é `name` em minúsculas, com hífens no lugar de sublinhados, e o mantenedor e a descrição vêm de `author` e `description` do `package.json`. Ele não é assinado: o apt verifica repositórios, não pacotes.',
    "**The setup program** adds the app to the Start menu and to the apps list in Settings, whose Uninstall removes the app and keeps its data. Where the WebView2 Runtime is missing, it downloads Microsoft's installer and runs it after checking Microsoft's signature. While the app runs, an update or an uninstall asks to close it first. `/S` installs without a window.":
        '**O programa de instalação** adiciona o app ao menu Iniciar e à lista de apps em Configurações, cujo botão Desinstalar remove o app e mantém os dados dele. Quando o WebView2 Runtime está faltando, ele baixa o instalador da Microsoft e o executa depois de verificar a assinatura da Microsoft. Enquanto o app está rodando, uma atualização ou uma desinstalação pede para fechá-lo primeiro. `/S` instala sem janela.',
    "**The tar.gz and the zip** register neither the app's link schemes nor a menu entry.":
        '**O tar.gz e o zip** não registram os esquemas de link do app nem uma entrada no menu.',
    "The package, the shortcut and the folder take the app's name, so `crossbind build` stops before compiling on a `name` that makes no Debian name, or on an app name with any of `< > : / | ? *` or a space or dot at its end.":
        'O pacote, o atalho e a pasta recebem o nome do app, então o `crossbind build` para antes de compilar diante de um `name` que não forma um nome Debian, ou de um nome de app com algum destes caracteres, `< > : / | ? *`, ou com um espaço ou um ponto no final.',
    'Choosing installers': 'Escolhendo os instaladores',
    'A build runs every installer of its platform, with `without` listing any to skip.':
        'Uma compilação executa todos os instaladores da plataforma dela; `without` lista os que ela deve pular.',
    "That ships only a disk image and a Debian package. With the updater listed, keep `tar-gz` for Linux and `nsis` for Windows: they carry the app's [updates](/guide/updates/). Each installer is an [extension](/guide/using-extensions/), so one of your own can add a format such as AppImage.":
        'Isso entrega só uma imagem de disco e um pacote Debian. Com o atualizador listado, mantenha `tar-gz` para Linux e `nsis` para Windows: eles levam as [atualizações](/guide/updates/) do app. Cada instalador é uma [extensão](/guide/using-extensions/), então uma sua pode adicionar um formato como AppImage.',
    "The setup program and the MSIX package need the app's id, which `app({ id })` sets, as above; a new app from the template has one. Without it, the build leaves the setup program out and says so, and stops where `extensions` lists `msix()`.":
        'O programa de instalação e o pacote MSIX precisam do id do app, que `app({ id })` define, como acima; um app novo criado a partir do modelo já tem um. Sem ele, a compilação deixa de fora o programa de instalação e avisa isso, e para onde `extensions` lista `msix()`.',
    'Signing a macOS app': 'Assinando um app de macOS',
    'Without a key, the build signs a macOS app ad hoc, and it opens only on the Mac that built it. With a Developer ID identity, the build signs the app with it, in the hardened runtime. With an App Store Connect API key as well, Apple notarizes the app and the build staples the ticket before making the disk image, so the app opens on any Mac, offline too. The disk image itself stays unsigned.':
        'Sem uma chave, a compilação assina um app de macOS ad hoc, e ele só abre no Mac que o compilou. Com uma identidade Developer ID, a compilação assina o app com ela, no hardened runtime. Se também houver uma chave de API do App Store Connect, a Apple notariza o app e a compilação anexa o ticket a ele antes de criar a imagem de disco, então o app abre em qualquer Mac, até offline. A própria imagem de disco fica sem assinatura.',
    'A code signing identity in the keychain, by name or hash, such as `Developer ID Application: <name> (<team>)`.':
        'Uma identidade de assinatura de código no chaveiro, pelo nome ou pelo hash, como `Developer ID Application: <name> (<team>)`.',
    "The API key's `.p8` file, which App Store Connect gives once, or its text, as a CI secret holds it.":
        'O arquivo `.p8` da chave de API, que o App Store Connect entrega uma única vez, ou o texto dele, como um segredo de CI o guarda.',
    "The key's ID. Not needed while the file keeps the name App Store Connect gives it, `AuthKey_<key id>.p8`.":
        'O ID da chave. Não é necessário enquanto o arquivo mantiver o nome que o App Store Connect dá a ele, `AuthKey_<key id>.p8`.',
    "The issuer ID of the key's team.": 'O ID do emissor (issuer ID) da equipe de desenvolvimento da chave.',
    "On your own Mac, `crossbind config set APPLE_API_KEY <its .p8 file>` and `crossbind config set APPLE_API_ISSUER <its issuer ID>` keep the key in `~/.crossbind/config.json`, which takes the file's path and never the key's own text; a variable the environment sets wins over each.":
        'No seu próprio Mac, `crossbind config set APPLE_API_KEY <its .p8 file>` e `crossbind config set APPLE_API_ISSUER <its issuer ID>` guardam a chave em `~/.crossbind/config.json`, que recebe o caminho do arquivo e nunca o texto da própria chave; uma variável definida no ambiente prevalece sobre cada uma delas.',
    'The API key alone signs nothing, since it also serves [App Store](/guide/app-store/) uploads: without an identity the app is signed ad hoc. The build stops before compiling when the keychain lacks the identity, or when two of its identities share the name, as after a renewal.':
        'A chave de API sozinha não assina nada, já que ela também serve para os envios à [App Store](/guide/app-store/): sem uma identidade, o app é assinado ad hoc. A compilação para antes de compilar quando o chaveiro não tem a identidade, ou quando duas identidades dele têm o mesmo nome, como depois de uma renovação.',
    "Notarizing takes a few minutes; the build gives up after two hours, and a rejection stops it with Apple's log. A signed app that is not notarized opens on another Mac only after its user allows it in System Settings.":
        'A notarização leva alguns minutos; a compilação desiste depois de duas horas, e uma rejeição a interrompe com o log da Apple. Um app assinado que não foi notarizado só abre em outro Mac depois que quem o usa o permitir em Ajustes do Sistema.',
    'Signing a Windows app': 'Assinando um app de Windows',
    'Without a key, a Windows app and its setup program stay unsigned, so SmartScreen warns about them after a download. With a key in the environment, the build signs the app, the setup program and its uninstaller with Authenticode and a timestamp, using jsign.':
        'Sem uma chave, um app de Windows e o programa de instalação dele ficam sem assinatura, então o SmartScreen avisa sobre eles depois de um download. Com uma chave no ambiente, a compilação assina o app, o programa de instalação e o desinstalador dele com Authenticode e um carimbo de data/hora, usando o jsign.',
    'The key can be any that jsign takes: a cloud key service (Azure Artifact Signing, formerly Trusted Signing; Azure Key Vault; AWS or Google Cloud KMS; SSL.com eSigner) or a PKCS#12 file. Key files reach the container read-only, and passwords never appear on a command line:':
        'A chave pode ser qualquer uma que o jsign aceite: um serviço de chaves na nuvem (Azure Artifact Signing, antigo Trusted Signing; Azure Key Vault; AWS ou Google Cloud KMS; SSL.com eSigner) ou um arquivo PKCS#12. Os arquivos de chave chegam ao contêiner somente para leitura, e as senhas nunca aparecem em uma linha de comando:',
    "jsign's store type, such as `TRUSTEDSIGNING`, `AZUREKEYVAULT`, `AWS`, `GOOGLECLOUD`, `ESIGNER` or `PKCS12`.":
        'O tipo de armazenamento do jsign, como `TRUSTEDSIGNING`, `AZUREKEYVAULT`, `AWS`, `GOOGLECLOUD`, `ESIGNER` ou `PKCS12`.',
    "The key store: the service's endpoint or name, or the PKCS#12 file.":
        'O armazenamento de chaves: o endpoint ou o nome do serviço, ou o arquivo PKCS#12.',
    "The key's name in it.": 'O nome da chave nele.',
    "Its password, or the service's access token.": 'A senha dele, ou o token de acesso do serviço.',
    "The key's password, where it is not the store's.": 'A senha da chave, quando não é a do armazenamento.',
    'The certificate chain, as a `.p7b` file, for a cloud key that comes without one.':
        'A cadeia de certificados, como um arquivo `.p7b`, para uma chave na nuvem que vem sem ela.',
    'The timestamp server.': 'O servidor de carimbo de data/hora.',
    'With Azure Artifact Signing, for example:': 'Com o Azure Artifact Signing, por exemplo:',
    'A hardware token cannot sign: the container does not reach it. SmartScreen trusts a certificate as its downloads build a reputation, so the first downloads of a new certificate may still warn.':
        'Um token de hardware não consegue assinar: o contêiner não chega até ele. O SmartScreen passa a confiar em um certificado à medida que os downloads dele constroem uma reputação, então os primeiros downloads de um certificado novo ainda podem mostrar um aviso.',
    'Full reference: [Installers and signing](/reference/app/installers/).':
        'Referência completa: [Instaladores e assinatura](/reference/app/installers/).',
};
