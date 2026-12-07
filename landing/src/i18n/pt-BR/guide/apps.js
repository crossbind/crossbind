// The guide's "Apps" page (src/guide/pages/apps.js) in Brazilian Portuguese, keyed by its English.
export default {
    Apps: 'Apps',
    'Build a page and the C++ or Rust it imports into an app for macOS, Linux, Windows, iOS and Android, with no Node.js and no browser engine inside.':
        'Compile uma página e o C++ ou o Rust que ela importa em um app para macOS, Linux, Windows, iOS e Android, sem Node.js e sem motor de navegador dentro.',
    "crossbind builds a page and the native code it imports into an app for macOS, Linux, Windows, iOS and Android. The page runs in the system webview; the C++ and Rust run natively in the app's own process, with no Node.js and no browser engine of its own.":
        'O crossbind compila uma página e o código nativo que ela importa em um app para macOS, Linux, Windows, iOS e Android. A página roda na webview do sistema; o C++ e o Rust rodam de forma nativa no próprio processo do app, sem Node.js e sem um motor de navegador próprio.',
    Setup: 'Configuração',
    'Start from the template:': 'Comece pelo modelo:',
    'Or, in an existing project, install the app host, list it as `app()` in `extensions` and set the runtime environment to `app`:':
        'Ou, em um projeto existente, instale o host do app, liste-o como `app()` em `extensions` e defina o ambiente de execução como `app`:',
    "The tool's config has [`crossbind()`](/guide/bundler-plugins/), as for the browser, and `crossbind app` runs that tool: Vite, Rsbuild, Rspack, webpack, Next.js (its static export), Rollup or Rolldown. An esbuild or Bun script, which no config file shows, runs as `app({ build })` in `crossbind.config.js` names it. C++ goes in `src/native`, and the page imports its headers as a web page does:":
        'A configuração da ferramenta tem o [`crossbind()`](/guide/bundler-plugins/), como no navegador, e `crossbind app` roda essa ferramenta: Vite, Rsbuild, Rspack, webpack, Next.js (a exportação estática dele), Rollup ou Rolldown. Um script de esbuild ou de Bun, que nenhum arquivo de configuração mostra, roda com o comando que `app({ build })` indica no `crossbind.config.js`. O C++ fica em `src/native`, e a página importa os arquivos de cabeçalho dele como uma página web faz:',
    "Every call, `new` and property read returns a promise, as in a browser [worker](/guide/threading/). An object lives in the app's process while the page holds its handle, and an error keeps its own fields, such as `code`.":
        'Toda chamada, todo `new` e toda leitura de propriedade retornam uma promise, como em um [worker](/guide/threading/) do navegador. Um objeto vive no processo do app enquanto a página mantém o handle dele, e um erro mantém os próprios campos, como `code`.',
    'Develop and build': 'Desenvolva e compile',
    "Opens this machine's app on the tool's dev server, or on crossbind's own for Rollup, Rolldown and an `app({ build })` command, which have none. Editing the page reloads it; editing native code rebuilds the app and opens it again. The page's console shows in the terminal.":
        'Abre o app desta máquina no servidor de desenvolvimento da ferramenta, ou no do próprio crossbind para Rollup, Rolldown e um comando `app({ build })`, que não têm um. Editar a página a recarrega; editar o código nativo recompila o app e o abre de novo. O console da página aparece no terminal.',
    'Writes the app and what installs it: `dist/<name>.app` and its `.dmg` on macOS; a folder, its `.tar.gz` and its `.deb` on Linux.':
        'Escreve o app e o que o instala: `dist/<name>.app` e o `.dmg` dele no macOS; uma pasta, o `.tar.gz` e o `.deb` dela no Linux.',
    'The Linux app for x64 and arm64, from a Mac too.': 'O app de Linux para x64 e arm64, também a partir de um Mac.',
    'The Windows app for x64 and arm64, each with its `.zip` and `-setup.exe`, from a Mac or Linux too.':
        'O app de Windows para x64 e arm64, cada um com o `.zip` e o `-setup.exe` dele, também a partir de um Mac ou do Linux.',
    'Opens the app in the iOS Simulator on the dev server.':
        'Abre o app no Simulator do iOS, no servidor de desenvolvimento.',
    "Opens the app on the connected iPhone or iPad, signed by Xcode for the app's team (a free Personal Team works). The phone reaches the dev server through its cable.":
        'Abre o app no iPhone ou no iPad conectado, assinado pelo Xcode para a equipe de desenvolvimento do app (uma Personal Team gratuita serve). O celular alcança o servidor de desenvolvimento pelo cabo.',
    "Writes the app's Xcode project, `dist/<name>-ios/`.": 'Escreve o projeto Xcode do app, `dist/<name>-ios/`.',
    'Installs the app on the attached Android device or emulator and opens it on the dev server.':
        'Instala o app no dispositivo Android ou no emulador conectado e o abre no servidor de desenvolvimento.',
    "Writes the app's Gradle project and its release `.apk`, and an `.aab` with an upload key.":
        'Escreve o projeto Gradle do app e o `.apk` de produção dele, e um `.aab` com uma chave de upload.',
    "The template has an npm script for each: `npm run dev`, `npm run build:windows`, `npm run dev:android` and so on. macOS apps build with Xcode's command line tools, iOS apps with Xcode. Linux, Windows and Android apps build in crossbind's Docker images on this machine, under the default runner or `RUNNER=DOCKER_EXEC`; a [remote](/guide/remote-builds/) or local runner cannot build them.":
        'O modelo tem um script npm para cada um: `npm run dev`, `npm run build:windows`, `npm run dev:android` e assim por diante. Os apps de macOS são compilados com as ferramentas de linha de comando do Xcode, e os de iOS, com o Xcode. Os apps de Linux, Windows e Android são compilados nas imagens Docker do crossbind nesta máquina, com o executor padrão ou com `RUNNER=DOCKER_EXEC`; um executor [remoto](/guide/remote-builds/) ou local não consegue compilá-los.',
    "One project can also be a web page. Leave `target.runtimeEnv` out of `crossbind.config.js` and list a WebAssembly build of each dependency: `crossbind app build` then makes the app and the tool's own build, as `vite build`, the web page. `process.env.CROSSBIND_APP_PLATFORM` tells them apart: it is undefined on the web, so the web build leaves out the apps' code.":
        'Um projeto também pode ser uma página web. Deixe `target.runtimeEnv` fora do `crossbind.config.js` e liste uma compilação WebAssembly de cada dependência: o `crossbind app build` então cria o app, e a compilação da própria ferramenta, como `vite build`, cria a página web. `process.env.CROSSBIND_APP_PLATFORM` distingue os dois: ele é indefinido na web, então a compilação web deixa de fora o código dos apps.',
    'What the app does for the page': 'O que o app faz pela página',
    "The page imports the app's own functions from `crossbind/app`, and the app's C++ reaches them by name with `invoke()` from `<crossbind/extension.h>`:":
        'A página importa as funções do próprio app de `crossbind/app`, e o C++ do app as alcança pelo nome com `invoke()` de `<crossbind/extension.h>`:',
    "**Files:** open and message dialogs everywhere, save dialogs on the desktop, and the app's own data, cache and log folders.":
        '**Arquivos:** diálogos de abrir e de mensagem em todo lugar, diálogos de salvar no desktop e as pastas de dados, de cache e de logs do próprio app.',
    "**Where it runs:** `device` tells the page its platform, arch, whether the device is a phone, a tablet or a desktop, and the system's version, as the page starts.":
        '**Onde ele roda:** assim que a página inicia, `device` informa a ela a plataforma, a arquitetura, se o dispositivo é um celular, um tablet ou um desktop, e a versão do sistema.',
    '**The shell:** open a link in the default browser, open a file in its default app where `shell({ openPath })` allows it, show a file in its folder, move one to the trash.':
        '**O shell:** abrir um link no navegador padrão, abrir um arquivo no app padrão dele onde `shell({ openPath })` permitir, mostrar um arquivo na pasta dele, mover um arquivo para a lixeira.',
    "**Menus, a tray icon and notifications** on the desktop. Their clicks reach the page as events, and so do the events the app's C++ emits.":
        '**Menus, um ícone na bandeja e notificações** no desktop. Os cliques neles chegam à página como eventos, assim como os eventos que o C++ do app emite.',
    '**Links and one instance:** `app({ urlSchemes })` opens the app from its own links, and `instance({ single: true })` hands a second launch to the app that runs.':
        '**Links e uma única instância:** `app({ urlSchemes })` abre o app a partir dos próprios links dele, e `instance({ single: true })` entrega uma segunda abertura ao app que já está rodando.',
    "**Devices:** the camera, the microphone and the location reach the page through the web's own APIs, once `app({ permissions })` gives the reason for each.":
        '**Dispositivos:** a câmera, o microfone e a localização chegam à página pelas próprias APIs da web, assim que `app({ permissions })` informa o motivo de cada um.',
    'The [reference](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) lists which platform has which.':
        'A [referência](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) lista qual plataforma tem qual.',
    Extensions: 'Extensões',
    "An extension is a package that gives the page more of the app's functions. `crossbind add <package>` installs one and lists it in `crossbind.config.js`; the app's host builds its native code in.":
        'Uma extensão é um pacote que dá à página mais funções do app. `crossbind add <package>` instala uma e a lista no `crossbind.config.js`; o host do app compila o código nativo dela junto.',
    '[{name}](https://www.npmjs.com/package/{name}): {summary}':
        '[{name}](https://www.npmjs.com/package/{name}): {summary}',
    "Every extension carries the npm keyword [crossbind-extension]({search}), crossbind's own as well, and crossbind has not reviewed the ones others publish. `{create} -- my-extension Extension` starts one of your own. [Extensions](/guide/extensions/) shows how to use and write one, and [the catalog]({catalog}) lists crossbind's own.":
        'Toda extensão traz a palavra-chave do npm [crossbind-extension]({search}), as do próprio crossbind também, e o crossbind não revisou as que outras pessoas publicam. `{create} -- my-extension Extension` inicia uma sua. [Extensões](/guide/extensions/) mostra como usar e escrever uma, e [o catálogo]({catalog}) lista as do próprio crossbind.',
    Configuration: 'Configuração',
    'The options of `app()` in `crossbind.config.js` describe the app. Every one is optional:':
        'As opções de `app()` no `crossbind.config.js` descrevem o app. Todas são opcionais:',
    "The name the app shows: its window's title, its menus, the label under its icon.":
        'O nome que o app mostra: o título da janela, os menus, o rótulo sob o ícone.',
    'The bundle id on Apple platforms, the application id on Android.':
        'O bundle ID nas plataformas da Apple, o application ID no Android.',
    "A square PNG, best at 1024 × 1024, made into each platform's icon.":
        'Um PNG quadrado, de preferência com 1024 × 1024, transformado no ícone de cada plataforma.',
    "The first desktop window's size and limits, `resizable`, `fullscreen` and `titleBar` (which lays a macOS page under the title bar's buttons), and every window's `backgroundColor`.":
        'O tamanho e os limites da primeira janela de desktop, `resizable`, `fullscreen` e `titleBar` (que coloca uma página do macOS sob os botões da barra de título), e o `backgroundColor` de cada janela.',
    'The category macOS and Linux menus list the app under, and the line its About panel shows.':
        'A categoria em que os menus do macOS e do Linux listam o app, e a linha que o painel Sobre dele mostra.',
    'The schemes whose links open the app.': 'Os esquemas cujos links abrem o app.',
    'The reason the app gives for the camera, the microphone and the location.':
        'O motivo que o app informa para a câmera, o microfone e a localização.',
    "An extension's options go in its call in `extensions`: `instance({ single: true })` keeps a desktop app to one instance, `shell({ openPath: ['data', 'picked'] })` says where the page's `shell.openPath` may open files, and `updater({ url, publicKey })` where a desktop app finds its updates.":
        "As opções de uma extensão vão na chamada dela em `extensions`: `instance({ single: true })` mantém um app de desktop em uma só instância, `shell({ openPath: ['data', 'picked'] })` diz onde `shell.openPath` da página pode abrir arquivos, e `updater({ url, publicKey })` onde um app de desktop encontra suas atualizações.",
    'The Apple team that signs an iOS app.': 'A equipe da Apple que assina um app de iOS.',
    Distribute: 'Distribuição',
    "`crossbind app build` writes what installs a desktop app beside it, and `crossbind app upload <store>` builds the app and sends it to a store's testers: `app-store` to App Store Connect and TestFlight, `google-play` to a Google Play testing track, and `github` a desktop app's installers and update to a draft GitHub release; `crossbind app release <store>` then puts it out to everyone. `crossbind add @crossbind/extension-<store>` adds a store to the app. Each has its page:":
        '`crossbind app build` grava ao lado de um app de desktop o que o instala, e `crossbind app upload <store>` compila o app e o envia aos testadores de uma loja: `app-store` para o App Store Connect e o TestFlight, `google-play` para uma faixa de teste do Google Play e `github` os instaladores e a atualização de um app de desktop para um rascunho de release do GitHub; depois, `crossbind app release <store>` o publica para todos. `crossbind add @crossbind/extension-<store>` adiciona uma loja ao app. Cada uma tem sua página:',
    '[Installers and signing](/guide/installers/): the disk image, Debian package and setup program, and the keys that sign a macOS or Windows app.':
        '[Instaladores e assinatura](/guide/installers/): a imagem de disco, o pacote Debian e o programa de instalação, e as chaves que assinam um app de macOS ou de Windows.',
    '[Updates](/guide/updates/): a desktop app that updates itself, with updates only your key signs.':
        '[Atualizações](/guide/updates/): um app de desktop que se atualiza sozinho, com atualizações que só a sua chave assina.',
    '[App Store](/guide/app-store/), [Google Play](/guide/google-play/) and [GitHub Releases](/guide/github-releases/): one command each, from your machine or from CI.':
        '[App Store](/guide/app-store/), [Google Play](/guide/google-play/) e [GitHub Releases](/guide/github-releases/): um comando para cada um, da sua máquina ou da CI.',
    '[winget and Microsoft Store](/guide/winget-microsoft-store/): both take the Windows setup from a GitHub release.':
        '[winget e Microsoft Store](/guide/winget-microsoft-store/): os dois pegam o programa de instalação do Windows de uma release do GitHub.',
    "Each store is a publisher that an [extension](/guide/extensions/) adds; an extension of yours with the same name replaces crossbind's.":
        'Cada loja é um publicador que uma [extensão](/guide/extensions/) adiciona; uma extensão sua com o mesmo nome substitui a do crossbind.',
    Size: 'Tamanho',
    "No browser engine ships inside, so an app stays small: see [the sample app's sizes](/guide/performance/#size).":
        'Nenhum motor de navegador vai dentro, então um app continua pequeno: veja [os tamanhos do app de exemplo](/guide/performance/#size).',
    Limits: 'Limites',
    '**Vite** for the page.': '**Vite** para a página.',
    '**macOS 11, iOS 15.1 and Android 13** or later: iOS on arm64 alone, Android on arm64-v8a and x86_64 with Android System WebView 116 or later.':
        '**macOS 11, iOS 15.1 e Android 13** ou posterior: iOS só em arm64, Android em arm64-v8a e x86_64 com o Android System WebView 116 ou posterior.',
    '**Linux** needs a glibc system with WebKitGTK 4.1, release 2.40 or later. **Windows** needs the WebView2 Runtime, which Windows 11 includes.':
        'O **Linux** precisa de um sistema com glibc e o WebKitGTK 4.1, versão 2.40 ou posterior. O **Windows** precisa do WebView2 Runtime, que o Windows 11 inclui.',
    '**Not everything is checked everywhere yet:** signing with a real Developer ID and notarizing, Windows signing with a cloud key service, building on a Windows machine, and several desktop functions on Linux and Windows. The [reference](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#limits) lists what is still unchecked on each platform.':
        '**Nem tudo foi verificado em todo lugar ainda:** a assinatura com um Developer ID real e a notarização, a assinatura de Windows com um serviço de chaves na nuvem, a compilação em uma máquina Windows e várias funções de desktop no Linux e no Windows. A [referência](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#limits) lista o que ainda não foi verificado em cada plataforma.',
    '[examples/desktop-app](https://github.com/crossbind/crossbind/tree/main/examples/desktop-app) is the template: a page, C++ and a prebuilt library, with a script for every platform. Full reference: [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md).':
        '[examples/desktop-app](https://github.com/crossbind/crossbind/tree/main/examples/desktop-app) é o modelo: uma página, C++ e uma biblioteca pré-compilada, com um script para cada plataforma. Referência completa: [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md).',
};
