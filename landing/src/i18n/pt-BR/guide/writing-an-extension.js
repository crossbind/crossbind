// The guide's "Writing an extension" page (src/guide/pages/writing-an-extension.js) in Brazilian Portuguese, keyed by its English.
export default {
    'Process bytes on a worker':
        'Processar bytes em uma thread de trabalho',
    'Set the shared limits in the app config, then rebuild. The extension checks for cancellation between blocks.':
        'Defina os limites compartilhados na configuração e recompile o aplicativo. A extensão verifica se houve pedido de cancelamento entre os blocos.',
    '[Native jobs](/reference/extension-api/host/#native-jobs)':
        '[Tarefas nativas](/reference/extension-api/host/#native-jobs)',
    'Writing an extension': 'Escrevendo uma extensão',
    'Give an app a native function its host lacks, as a package any crossbind app lists: its shape, its steps and its checks.':
        'Dê a um app uma função nativa que falta ao host dele, como um pacote que qualquer app do crossbind lista: a estrutura, as etapas e as verificações.',
    "An extension adds functions to an app's host, which its page calls by name on every platform the extension takes. Write one when an app needs something of the device, as the clipboard, a sensor or a system dialog, that the web's own API cannot do in the system webview, or does worse.":
        'Uma extensão adiciona funções ao host de um app, que a página dele chama pelo nome em todas as plataformas que a extensão aceita. Escreva uma quando um app precisa de algo do dispositivo, como a área de transferência, um sensor ou um diálogo do sistema, que a própria API da web não consegue fazer na webview do sistema, ou faz pior.',
    'What it is, and when': 'O que é, e quando',
    'An extension is a package that:': 'Uma extensão é um pacote que:',
    "adds functions to an app's host, which its page calls by name, on every platform it takes;":
        'adiciona funções ao host de um app, que a página dele chama pelo nome, em todas as plataformas que aceita;',
    'builds from sources it carries, with no download;':
        'é compilado a partir dos arquivos-fonte que traz, sem nenhum download;',
    'checks every option the page gives, and rejects what it refuses with what mends it;':
        'verifica cada opção que a página passa e rejeita o que recusa dizendo o que corrige;',
    'has page-side checks that pass in an app on each of its platforms.':
        'tem verificações do lado da página que passam em um app em cada uma das plataformas dela.',
    "For C or C++ the page calls as a library, with no host of its own, publish the library instead ([Publishing a library](/guide/publishing-a-library/)). For code of one app alone, keep the extension in the app's repository and list it in its `crossbind.config.js` with `root` its folder, as a package would give. For the packages of another package manager, which a project declares and imports as it does Conan's, write a package source, which needs no app ([Package sources](/reference/extension-api/libraries/#package-sources)).":
        'Para C ou C++ que a página chama como biblioteca, sem host próprio, publique a biblioteca ([Publicando uma biblioteca](/guide/publishing-a-library/)). Para o código de um app só, mantenha a extensão no repositório do app e liste-a no `crossbind.config.js` dele com `root` apontando para a pasta dela, como um pacote faria. Para os pacotes de outro gerenciador de pacotes, que um projeto declara e importa como faz com os do Conan, escreva uma fonte de pacotes, que não precisa de nenhum app ([Fontes de pacotes](/reference/extension-api/libraries/#package-sources)).',
    'The package': 'O pacote',
    "`{create} -- <name> Extension` makes a start: `crossbind-extension-<name>`, with one function every platform compiles from `native/<name>.cpp`, the page's module and types, and a README, named after the project.":
        '`{create} -- <name> Extension` cria um ponto de partida: `crossbind-extension-<name>`, com uma função que todas as plataformas compilam a partir de `native/<name>.cpp`, o módulo e os tipos da página e um README, com o nome do projeto.',
    "Compare it with crossbind's [clipboard extension](https://github.com/crossbind/crossbind/tree/main/extensions/clipboard):":
        'Compare-o com a [extensão clipboard](https://github.com/crossbind/crossbind/tree/main/extensions/clipboard) do crossbind:',
    "Put shared sources in `gives['app:part'].sources` and platform code under the platform name, for example `macos: { sources: ['native/darwin.mm'] }`. On platforms where the part has no sources, the host omits it and calls from the page reject. List the supported platforms in the README.":
        "Coloque as fontes compartilhadas em `gives['app:part'].sources` e o código de cada plataforma sob o nome da plataforma, por exemplo `macos: { sources: ['native/darwin.mm'] }`. Nas plataformas em que a parte não tem fontes, o host a omite e as chamadas da página são rejeitadas. Liste as plataformas compatíveis no README.",
    Steps: 'Etapas',
    'The [Extension API](/reference/extension-api/descriptor/) is the contract in full; the steps are the order of the work:':
        'A [API de extensões](/reference/extension-api/descriptor/) é o contrato completo; as etapas são a ordem do trabalho:',
    "**Name it.** Lowercase letters and digits, from a letter, dashes between. Look on npm for the keyword `crossbind-extension` first, so two extensions do not take one name, which stops an app that lists both: crossbind keeps `app`, `events`, `windows`, `crossbind` and those that start with `page-`, one named as a role of the host's stops the build, and one named as an extension of the host's takes its place. Give it `contract: 13`, the version of the contract it is written for, and `roles` for each role of the host's it takes.":
        '**Dê um nome a ela.** Letras minúsculas e dígitos, começando por uma letra, com hífens entre eles. Procure primeiro no npm pela palavra-chave `crossbind-extension`, para que duas extensões não usem o mesmo nome, o que interrompe um app que lista as duas: o crossbind reserva `app`, `events`, `windows`, `crossbind` e os nomes que começam com `page-`, uma extensão com o nome de um papel do host interrompe a compilação, e uma com o nome de uma extensão do host toma o lugar dela. Dê a ela `contract: 13`, a versão do contrato para a qual foi escrita, e `roles` para cada papel do host que ela assume.',
    "**Write the shared C++.** The entry registers each function as `<name>.<function>`, which the app checks as it starts, checks the options, and hands the call to the platform's code. A function that waits, as one that reads a file, goes `inBackground()`; one that calls the platform's UI goes `onMainThread()`, which runs it after what waits there, or through the Java on Android. What the extension starts as the app runs it starts in `onStart`, and what it keeps for a page it lets go of in `onPage`.":
        '**Escreva o C++ compartilhado.** O ponto de entrada registra cada função como `<name>.<function>`, o que o app verifica ao iniciar, verifica as opções e entrega a chamada ao código da plataforma. Uma função que espera, como uma que lê um arquivo, vai para `inBackground()`; uma que chama a interface da plataforma vai para `onMainThread()`, que a roda depois do que está esperando lá, ou pelo Java no Android. O que a extensão inicia quando o app roda, ela inicia em `onStart`, e o que guarda para uma página, ela solta em `onPage`.',
    '**Write each platform.** Each answers the call once, from any thread. A failure rejects with `crossbind: ` and what happened; a function never does nothing.':
        '**Escreva cada plataforma.** Cada uma responde à chamada uma vez, de qualquer thread. Uma falha rejeita com `crossbind: ` e o que aconteceu; uma função nunca termina sem fazer nada.',
    "**Declare platform requirements.** In `crossbind.extension.js`, put include folders, defines and platform settings in `gives['app:part']`. Under `ios`, declare frameworks, entitlements, usage descriptions, privacy reasons and any separate targets such as widgets. Under `android`, list permissions, manifest entries and resources. The build generates the native projects from these settings.":
        "**Declare os requisitos da plataforma.** No `crossbind.extension.js`, coloque as pastas de inclusão, os defines e as configurações de plataforma em `gives['app:part']`. Em `ios`, declare frameworks, entitlements, descrições de uso, motivos de privacidade e qualquer alvo separado, como widgets. Em `android`, liste permissões, entradas do manifesto e recursos. A compilação gera os projetos nativos a partir dessas configurações.",
    "**Write the page's module and types.** Each function checks its arguments before it calls `invoke`, so a wrong type fails at once, with the extension's name.":
        '**Escreva o módulo e os tipos da página.** Cada função verifica os argumentos antes de chamar `invoke`, para que um tipo errado falhe na hora, com o nome da extensão.',
    '**Try it in an app.** Run `npm pack` in the extension folder. From the app, run `crossbind add ./crossbind-extension-greeter-0.1.0.tgz -p macos` with the path to your tarball, then `crossbind build -o app -p macos`. Repeat for each platform you support. If you link the extension during development, keep both packages in the same workspace.':
        '**Experimente em um app.** Execute `npm pack` na pasta da extensão. No app, execute `crossbind add ./crossbind-extension-greeter-0.1.0.tgz -p macos` com o caminho do seu tarball e depois `crossbind build -o app -p macos`. Repita para cada plataforma compatível. Se você vincular a extensão durante o desenvolvimento, mantenha os dois pacotes no mesmo workspace.',
    "**Check it.** The app's page calls each function and checks its answer, on each platform: on the desktop with `crossbind app dev`, on iOS in the Simulator and on Android in the emulator. crossbind's own extensions have their checks in `e2e/desktop-app/src/main.js`, as `checkClipboard`. How crossbind checks its own: [Testing](/reference/extension-api/packaging/#testing).":
        '**Verifique.** A página do app chama cada função e verifica a resposta, em cada plataforma: no desktop com `crossbind app dev`, no iOS no Simulator e no Android no emulador. As extensões do próprio crossbind têm as verificações em `e2e/desktop-app/src/main.js`, como `checkClipboard`. Como o crossbind verifica as próprias: [Testes](/reference/extension-api/packaging/#testing).',
    "**Publish.** `npm publish` with the package's license as its SPDX expression, the keyword `crossbind-extension`, `crossbind` as a peer dependency of the versions it was checked with, and `crossbind.category` naming the heading crossbind.dev's Extensions page lists it under: `geo`, `image`, `database`, `crypto`, `network`, `text`, `compression`, `system`, `links`, `webview`, `publishing`, `installers`, `integrations`, `languages` or `sources`. Publish from CI with `npm publish --provenance`, or through a trusted publisher, for the page's Provenance mark.":
        '**Publique.** `npm publish` com a licença do pacote como expressão SPDX, a palavra-chave `crossbind-extension`, `crossbind` como dependência peer das versões com que ela foi verificada, e `crossbind.category` indicando o título sob o qual a página Extensões do crossbind.dev a lista: `geo`, `image`, `database`, `crypto`, `network`, `text`, `compression`, `system`, `links`, `webview`, `publishing`, `installers`, `integrations`, `languages` ou `sources`. Publique a partir da CI com `npm publish --provenance`, ou por um publicador confiável, para ter a marca de procedência (provenance) na página.',
    'Beyond functions': 'Além das funções',
    'An extension takes more than calls, through the same registry, each with its section in the Extension API:':
        'Uma extensão recebe mais do que chamadas, pelo mesmo registro, cada uma com a sua seção na API de extensões:',
    'URLs the page loads, as `<img>` and `<video>` do: `registry.route()`, [Routes](/reference/extension-api/routes/#routes).':
        'URLs que a página carrega, como fazem `<img>` e `<video>`: `registry.route()`, [Rotas](/reference/extension-api/routes/#routes).',
    "Progress before an answer, and the page's cancel: `call.send()`, `call.onCancel()`, [Messages, cancels and bytes](/reference/extension-api/messages/).":
        'Progresso antes de uma resposta, e o cancelamento da página: `call.send()`, `call.onCancel()`, [Mensagens, cancelamentos e bytes](/reference/extension-api/messages/).',
    "What it starts as the app runs, the app's windows, pages, state before its user, quit and reopening: `onStart`, `onWindow`, `onWindowClosed`, `onPage`, `onActive`, `onClose`, `onQuitRequest`, `onQuit`, `onReopen`, [The native side](/reference/extension-api/native/).":
        'O que ela inicia quando o app roda, as janelas e as páginas do app, o estado diante de quem usa o app, o encerramento e a reabertura: `onStart`, `onWindow`, `onWindowClosed`, `onPage`, `onActive`, `onClose`, `onQuitRequest`, `onQuit`, `onReopen`, [O lado nativo](/reference/extension-api/native/).',
    'Events the page listens for: `registry.events()`, [The native side](/reference/extension-api/native/).':
        'Eventos que a página escuta: `registry.events()`, [O lado nativo](/reference/extension-api/native/).',
    'Launches, and the links, files, user activities and quick actions the system opens the app with: `onLaunch`, `onOpenUrl`, `onOpenFiles`, `onUserActivity`, `onShortcutItem`, with what the descriptor declares, [Launches and links](/reference/extension-api/links/#launches-and-links).':
        'Inicializações, e os links, os arquivos, as atividades de usuário e as ações rápidas com que o sistema abre o app: `onLaunch`, `onOpenUrl`, `onOpenFiles`, `onUserActivity`, `onShortcutItem`, com o que o descritor declara, [Inicializações e links](/reference/extension-api/links/#launches-and-links).',
    'Notifications and push on iOS and macOS: `onNotification`, `addNotificationCategories()`, `registerForPush()`, `onPushToken`, `onPushTokenFailure`, `onPushMessage`, [Notifications and push](/reference/extension-api/links/#notifications-and-push).':
        'Notificações e push no iOS e no macOS: `onNotification`, `addNotificationCategories()`, `registerForPush()`, `onPushToken`, `onPushTokenFailure`, `onPushMessage`, [Notificações e push](/reference/extension-api/links/#notifications-and-push).',
    "The page's navigations, downloads, drops, dialogs, permissions and file inputs: the hooks of the role of each, which an extension takes from the host's with `roles`, [The page's requests](/reference/extension-api/page/#the-page-s-requests).":
        'As navegações, os downloads, os itens soltos, os diálogos, as permissões e os campos de arquivo da página: os hooks do papel de cada um, que uma extensão assume no lugar dos do host com `roles`, [As requisições da página](/reference/extension-api/page/#the-page-s-requests).',
    "What one of the host's own does, as its tray: `roles`, [The host's own extensions](/reference/extension-api/host/#the-host-s-own-extensions).":
        'O que uma das extensões do próprio host faz, como a bandeja: `roles`, [As extensões do próprio host](/reference/extension-api/host/#the-host-s-own-extensions).',
    'Files the app carries for it, as models: `app:part.files`, `registry.files()`, [What an extension is](/reference/extension-api/descriptor/#what-an-extension-is).':
        'Arquivos que o app carrega para ela, como modelos: `app:part.files`, `registry.files()`, [O que é uma extensão](/reference/extension-api/descriptor/#what-an-extension-is).',
    'A store the app is published to, or what installs a desktop app: `publisher`, `installer`, [Publishers](/reference/extension-api/publishers/#publishers), [Installers](/reference/extension-api/publishers/#installers).':
        'Uma loja em que o app é publicado, ou o que instala um app de desktop: `publisher`, `installer`, [Publicadores](/reference/extension-api/publishers/#publishers), [Instaladores](/reference/extension-api/publishers/#installers).',
    'A command of `crossbind app`: `commands`, [Commands](/reference/extension-api/publishers/#commands).':
        'Um comando de `crossbind app`: `commands`, [Comandos](/reference/extension-api/publishers/#commands).',
    'A widget, a share extension or a notification service of an iOS app, and the App Group it shares with the app: `ios.targets`, [iOS app extensions](/reference/extension-api/mobile/#ios-app-extensions).':
        'Um widget, uma extensão de compartilhamento ou um serviço de notificação de um app iOS, e o App Group que ele compartilha com o app: `ios.targets`, [Extensões de app do iOS](/reference/extension-api/mobile/#ios-app-extensions).',
    "What the system hands an app at launch reaches the owner the descriptor names: a scheme, a file type, a site, a user activity's type or a quick action has one owner, the app or one extension, and an extension that declares one calls its hook. What the host keeps for itself, [What the host keeps](/reference/extension-api/limits/#what-the-host-keeps) lists.":
        'O que o sistema entrega a um app na inicialização chega ao dono que o descritor indica: um esquema, um tipo de arquivo, um site, o tipo de uma atividade de usuário ou uma ação rápida tem um dono, o app ou uma extensão, e uma extensão que declara um deles chama o hook dela. O que o host reserva para si está listado em [O que o host reserva](/reference/extension-api/limits/#what-the-host-keeps).',
    'Before you publish': 'Antes de publicar',
    "Every option the page gives is checked in C++, and in the page's module.":
        'Toda opção que a página passa é verificada no C++ e no módulo da página.',
    'Each call is answered once on every path, a failure as well.':
        'Cada chamada é respondida uma vez em todos os caminhos, inclusive com uma falha.',
    "Nothing holds up the module's thread.": 'Nada segura a thread do módulo.',
    "Nothing reaches beyond what the page could do itself without the app's opt-in in the extension's options.":
        'Nada vai além do que a página poderia fazer sozinha sem a autorização do app nas opções da extensão.',
    'Each platform the README names has passed its page-side checks.':
        'Cada plataforma que o README indica passou nas verificações do lado da página.',
    'The package carries its sources. The `bundled` field of `app:part` lists third-party code shipped with the part.':
        'O pacote leva as próprias fontes. O campo `bundled` de `app:part` lista o código de terceiros distribuído com a parte.',
    "The extension gives the `contract` it is written for, and `roles` for each role of the host's it takes.":
        'A extensão informa o `contract` para o qual foi escrita, e `roles` para cada papel do host que assume.',
    "Each hook does its work on the thread its section names, and hands what the page should hear of on through `registry.events()`, with `hold()` where it may come before the page listens, as a launch's does.":
        'Cada hook faz o trabalho dele na thread que a seção dele indica e repassa o que a página deve ficar sabendo por `registry.events()`, com `hold()` onde isso pode chegar antes de a página escutar, como acontece com o de uma inicialização.',
    'Each scheme, file type, site, user activity type and quick action the extension owns is in its descriptor, and the hook that gets them is called on each platform the system hands them over on.':
        'Cada esquema, tipo de arquivo, site, tipo de atividade de usuário e ação rápida de que a extensão é dona está no descritor dela, e o hook que os recebe é chamado em cada plataforma em que o sistema os entrega.',
    'The files it carries are its own, inside its folder, with no link.':
        'Os arquivos que ela carrega são dela, dentro da pasta dela, sem nenhum link.',
};
