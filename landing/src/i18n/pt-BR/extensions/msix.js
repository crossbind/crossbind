// The msix extension's page, its README (extensions/msix/README.md), in Brazilian Portuguese, keyed by its English.
export default {
    msix: 'msix',
    "A Windows app's MSIX package: for the Microsoft Store, which signs, hosts and updates it, or handed out, signed with the app's key.":
        'O pacote MSIX de um app de Windows: para a Microsoft Store, que o assina, hospeda e atualiza, ou para distribuir, assinado com a chave do app.',
    npm: 'npm',
    Source: 'Código-fonte',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Ela vem com `@crossbind/core-app-host`: não há nada para instalar nem listar.',
    Use: 'Uso',
    'For the Store, `app.windows.msix` in `crossbind.config.js` gives the identity Partner Center\'s Product identity page shows once the app\'s name is reserved as an "MSIX or PWA app":':
        'Para a Store, `app.windows.msix` no `crossbind.config.js` dá a identidade que a página Product identity do Partner Center mostra assim que o nome do app é reservado como um “MSIX or PWA app”:',
    "A Windows build then writes an `.msix` named after the app and its architecture beside the app's folder, unsigned, which Partner Center takes and the Store signs.":
        'Uma compilação para Windows então escreve, ao lado da pasta do app, um `.msix` com o nome do app e a arquitetura dele, sem assinatura, que o Partner Center recebe e a Store assina.',
    "A package to hand out instead, with `msix` in `app.installers` and no `app.windows.msix`, takes the app's id as its name and its publisher from the certificate of the app's signing key (`CROSSBIND_WINDOWS_SIGNING_*`), which signs it too. Windows installs it where that certificate is trusted.":
        'Já um pacote para distribuir, com `msix` em `app.installers` e sem `app.windows.msix`, recebe o id do app como nome e o editor do certificado da chave de assinatura do app (`CROSSBIND_WINDOWS_SIGNING_*`), que também o assina. O Windows o instala onde esse certificado é confiável.',
    "The version is `package.json`'s, as `1.2.3.0`. A prerelease such as `1.2.3-beta.1` stops the build, as the Store cannot tell it from the release.":
        'A versão é a do `package.json`, como `1.2.3.0`. Uma versão prévia como `1.2.3-beta.1` interrompe a compilação, já que a Store não consegue distingui-la da versão final.',
    "The logos come from `app.icon`, and the URL schemes and file types from `app.urlSchemes` and `app.fileTypes`. The app also opens by its executable's name, as an alias.":
        'Os logotipos vêm de `app.icon`, e os esquemas de URL e os tipos de arquivo, de `app.urlSchemes` e `app.fileTypes`. O app também abre pelo nome do executável, como um alias.',
    'An app from its package does not update itself: `updater.check()` rejects there, and the Store, or a newer package, updates it.':
        'Um app instalado a partir do pacote dele não se atualiza sozinho: `updater.check()` rejeita ali, e a Store, ou um pacote mais novo, o atualiza.',
    Platforms: 'Plataformas',
    'Windows 10 1809 and later, x64 and arm64.': 'Windows 10 1809 e posterior, x64 e arm64.',
    'Replace or leave out': 'Substituir ou deixar de fora',
    "An extension named `msix` with an installer takes its place, and `app: { without: ['msix'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "Uma extensão chamada `msix` com um instalador ocupa o lugar dela, e `app: { without: ['msix'] }` no `crossbind.config.js` a deixa de fora. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) diz o que um instalador oferece.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) tem todos os instaladores.',
};
