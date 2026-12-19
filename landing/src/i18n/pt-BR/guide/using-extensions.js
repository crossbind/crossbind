// The guide's "Extensions" page (src/guide/pages/using-extensions.js) in Brazilian Portuguese, keyed by its English.
export default {
    'What an extension of a crossbind app is, how to add, replace, leave out or write one, what it reaches and what the contract promises.':
        'O que é uma extensão de um app crossbind, como adicionar, substituir, deixar de fora ou escrever uma, o que ela alcança e o que o contrato promete.',
    "Almost everything a crossbind app does beyond running your page and native code comes from npm packages: the dialogs, the menus, the updater, the installers, the store uploads. Yours use the same contract, so you can add to an app, replace a part or take one out. [The catalog](/extensions/) lists crossbind's own.":
        'Quase tudo o que um app crossbind faz além de rodar a sua página e o seu código nativo vem de pacotes do npm: os diálogos, os menus, o atualizador, os instaladores, os envios às lojas. As suas usam o mesmo contrato, então você pode acrescentar algo a um app, substituir uma parte ou tirar uma. [O catálogo](/extensions/) lista as do próprio crossbind.',
    'What an extension is': 'O que é uma extensão',
    "A package with three parts: a descriptor the build reads, native code the app's host compiles in, and functions your page imports. Below is a whole one, from `examples/app-extension`.":
        'Um pacote com três partes: um descritor que a compilação lê, código nativo que o host do app compila junto e funções que a sua página importa. Abaixo está uma inteira, de `examples/app-extension`.',
    'The build reads the descriptor with your config and compiles the sources into the app. A call from the page goes by name, `starter.greet`, to the function the extension registered, with JSON values and bytes either way.':
        'A compilação lê o descritor com a sua configuração e compila o código-fonte no app. Uma chamada da página vai pelo nome, `starter.greet`, até a função que a extensão registrou, com valores JSON e bytes nos dois sentidos.',
    'Code that is the same everywhere goes in `app:part.sources`. What one platform needs goes under `app:part.macos`, `app:part.ios`, `app:part.linux`, `app:part.windows` or `app:part.android`, in Objective-C, Swift, Java or Kotlin where that is what the platform speaks.':
        'O código que é igual em todo lugar vai em `app:part.sources`. O que uma plataforma precisa vai em `app:part.macos`, `app:part.ios`, `app:part.linux`, `app:part.windows` ou `app:part.android`, em Objective-C, Swift, Java ou Kotlin quando é essa a língua da plataforma.',
    Descriptor: 'Descritor',
    'Native code': 'Código nativo',
    'Page functions': 'Funções da página',
    'Your config': 'A sua configuração',
    'Your page': 'A sua página',
    'Add one': 'Adicione uma',
    '`crossbind add` installs the package with your package manager and lists it in your config. The next build compiles it in.':
        '`crossbind add` instala o pacote com o seu gerenciador de pacotes e o lista na sua configuração. A próxima compilação o inclui.',
    "Only the extensions `extensions` lists are built in, with those they bring and the host's own; nothing loads at run time. An extension's options are its call's, as `shell({ openPath: ['logs'] })` gives the host's `shell` one.":
        "Só as extensões que `extensions` lista entram na compilação, com as que elas trazem e as do próprio host; nada é carregado em tempo de execução. As opções de uma extensão são as da chamada dela, como `shell({ openPath: ['logs'] })` dá uma ao `shell` do host.",
    "A build checks each extension as the config loads, before anything compiles, and what they give together, as their Info.plist keys and Android manifests, as it writes each platform's project. In Docker it sees the project's workspace root, and a package linked in from outside it, as a sibling folder's, read-only.":
        'Uma compilação verifica cada extensão quando a configuração carrega, antes de compilar qualquer coisa, e o que elas dão juntas, como as chaves de Info.plist e os manifestos Android delas, quando escreve o projeto de cada plataforma. No Docker, ela enxerga a raiz do workspace do projeto e, somente para leitura, um pacote vinculado de fora dela, como o de uma pasta vizinha.',
    'Replace one': 'Substitua uma',
    "Each default holds roles. Take a role with `roles` and the default gives up that role alone: here `menu` keeps the menus and notifications while this extension answers `tray.set` and `tray.remove`, and the page's code stays as it is. The `page-*` extensions are roles too: a browser-like app takes `page-navigation` to decide where its pages go.":
        'Cada extensão padrão tem papéis. Assuma um papel com `roles`, e a padrão abre mão só desse papel: aqui, `menu` mantém os menus e as notificações enquanto esta extensão responde a `tray.set` e `tray.remove`, e o código da página continua como está. As extensões `page-*` também são papéis: um app parecido com um navegador assume `page-navigation` para decidir para onde vão as páginas dele.',
    "Or give an extension the name of a default other than a `page-*` one: it takes that default's whole place, with a warning. This is how to replace a store or an installer, with an extension named `google-play`, `dmg` and so on.":
        'Ou dê a uma extensão o nome de uma padrão que não seja uma `page-*`: ela ocupa o lugar inteiro dessa padrão, com um aviso. É assim que se substitui uma loja ou um instalador, com uma extensão chamada `google-play`, `dmg` e assim por diante.',
    'Leave one out': 'Deixe uma de fora',
    "Its native code, commands, stores and installers go with it. A setting that nothing would honor stops the build: `without: ['links']` beside `app({ urlSchemes })` is an error. Name unwanted packagers in `without` as well.":
        "O código nativo, os comandos, as lojas e os instaladores dela saem junto. Uma configuração que nada atenderia interrompe a compilação: `without: ['links']` ao lado de `app({ urlSchemes })` é um erro. Indique também em `without` os empacotadores que você não quer.",
    'Write one': 'Escreva uma',
    'The template is the extension above, ready to rename; [Writing an extension](/guide/writing-an-extension/) takes it from a name to a publish. Publish it with the npm keyword `crossbind-extension` so others can [find it](https://www.npmjs.com/search?q=keywords%3Acrossbind-extension).':
        'O modelo é a extensão acima, pronta para renomear; [Escrevendo uma extensão](/guide/writing-an-extension/) a leva de um nome até a publicação. Publique-a com a palavra-chave `crossbind-extension` do npm para que outras pessoas possam [encontrá-la](https://www.npmjs.com/search?q=keywords%3Acrossbind-extension).',
    'On the Extensions page': 'Na página Extensões',
    'The [Extensions page](/extensions/) lists every package npm finds by the keyword `crossbind-extension` whose latest version takes `crossbind` as a peer dependency, as npm serves it when the site is built: its name, its description and its repository, none of its README and none of its code. Deprecating it on npm takes it off the page.':
        'A [página Extensões](/extensions/) lista todo pacote que o npm encontra pela palavra-chave `crossbind-extension` e cuja versão mais recente usa `crossbind` como dependência peer, como o npm o serve quando o site é compilado: o nome, a descrição e o repositório, nada do README e nada do código. Marcá-lo como deprecated no npm o tira da página.',
    'Name the heading it goes under in its `package.json`, as `crossbind.category`: `geo`, `image`, `database`, `crypto`, `network`, `text` or `compression` for a library, `system`, `links` or `webview` for what an app does, `publishing` or `installers` for how it ships, `integrations`, `languages` or `sources` for a tool. Any other goes under Other.':
        'Informe no `package.json` dele, como `crossbind.category`, o título em que ele entra: `geo`, `image`, `database`, `crypto`, `network`, `text` ou `compression` para uma biblioteca, `system`, `links` ou `webview` para o que um app faz, `publishing` ou `installers` para como ele é distribuído, `integrations`, `languages` ou `sources` para uma ferramenta. Qualquer outro valor entra em Outros.',
    '**Community** marks every package crossbind did not publish, which crossbind does not review.':
        '**Comunidade** marca todo pacote que o crossbind não publicou, e que o crossbind não revisa.',
    '**Provenance** marks one npm holds a provenance attestation for: a CI workflow built it from its public repository. Publishing from CI with `npm publish --provenance`, or through a trusted publisher, gives it one.':
        '**Proveniência** marca um pacote para o qual o npm tem um atestado de proveniência: um workflow de CI o compilou a partir do repositório público dele. Publicar pela CI com `npm publish --provenance`, ou por um publicador confiável (trusted publisher), dá um a ele.',
    "**Outdated** marks one whose `crossbind` range takes neither the site's version nor the stable release it leads to.":
        '**Desatualizado** marca um pacote cuja faixa de `crossbind` não aceita nem a versão do site nem a versão estável a que ela leva.',
    'What it reaches': 'O que ela alcança',
    'An extension reaches what the defaults do, through the same calls. The [Extension API](/reference/extension-api/descriptor/) describes each in full.':
        'Uma extensão alcança o que as padrão alcançam, pelas mesmas chamadas. A [API de extensões](/reference/extension-api/descriptor/) descreve cada uma em detalhe.',
    '`onOpenUrl`, `onOpenFiles`, `onUserActivity`, `onShortcutItem`, each with what it declares, as `app:part.urlSchemes`':
        '`onOpenUrl`, `onOpenFiles`, `onUserActivity`, `onShortcutItem`, cada uma com o que declara, como `app:part.urlSchemes`',
    '`onNavigation`, `onHttpAuthentication`, `onDownload`, `onDrop`, `onPageDialog`, `onPagePermission`, `onFileInput`, each with `roles` under `app:part`':
        '`onNavigation`, `onHttpAuthentication`, `onDownload`, `onDrop`, `onPageDialog`, `onPagePermission`, `onFileInput`, cada uma com `roles` em `app:part`',
    "`packager`, `publisher`, `commands`, each with an `api` in place of crossbind's own modules":
        '`packager`, `publisher`, `commands`, cada um com uma `api` no lugar dos módulos do próprio crossbind',
    'The contract': 'O contrato',
    "An extension names the contract version it is written for, `contract: 13`, and a build stops on one it does not take: [Versions](/reference/extension-api/descriptor/#versions) lists what each one added. The contract is the [Extension API](/reference/extension-api/descriptor/), `<crossbind/extension.h>`, `<crossbind/app.h>` and Android's `dev.crossbind.app.Extension` and `ExtensionHost`; nothing else of crossbind's is part of it.":
        'Uma extensão indica a versão do contrato para a qual foi escrita, `contract: 13`, e uma compilação para diante de uma versão que não aceita: [Versões](/reference/extension-api/descriptor/#versions) lista o que cada uma adicionou. O contrato é a [API de extensões](/reference/extension-api/descriptor/), `<crossbind/extension.h>`, `<crossbind/app.h>` e, no Android, `dev.crossbind.app.Extension` e `ExtensionHost`; nada mais do crossbind faz parte dele.',
    'Additions raise the newest version, and extensions written for older ones keep building. A breaking change raises the oldest version too: until crossbind 2.0.0 it may come in any release, marked as breaking in the notes; from 2.0.0 only in a major version.':
        'Adições elevam a versão mais nova, e as extensões escritas para as mais antigas continuam compilando. Uma mudança incompatível também eleva a versão mais antiga: até o crossbind 2.0.0, ela pode vir em qualquer versão, marcada como incompatível nas notas; a partir da 2.0.0, só em uma versão major.',
    'Good to know': 'Bom saber',
    '**Some enter only where asked.** Those that open the app, as `links` and `files`, stay out of a build unless the config asks for them, and the updater, the stores, quick actions and Handoff only once you add them.':
        '**Algumas só entram quando pedidas.** As que abrem o app, como `links` e `files`, ficam fora de uma compilação a menos que a configuração as peça, e o atualizador, as lojas, as ações rápidas e o Handoff só depois que você os adiciona.',
    "**What stays in the host.** The windows, the app's folders, quitting, events, calls by name and handing links and files to their owners: a page imports these from `@crossbind/extension-app/page`. Extensions can use the underlying functions from `@crossbind/core-app-page`.":
        '**O que fica no host.** As janelas, as pastas do app, o encerramento, os eventos, as chamadas por nome e a entrega de links e arquivos aos seus donos: uma página importa isso de `@crossbind/extension-app/page`. As extensões podem usar as funções subjacentes de `@crossbind/core-app-page`.',
    '**Compiled in, not loaded.** Adding or removing one takes a rebuild, and nothing loads at run time, so what an app ships is what its config listed.':
        '**Compiladas junto, não carregadas.** Adicionar ou remover uma exige recompilar, e nada é carregado em tempo de execução, então o que um app publica é o que a configuração dele listou.',
    "**Yours to vet.** An extension's native code runs in your app's process with your app's rights. crossbind has not reviewed the ones others publish under [crossbind-extension](https://www.npmjs.com/search?q=keywords%3Acrossbind-extension): read one as you would any native dependency.":
        '**Cabe a você avaliar.** O código nativo de uma extensão roda no processo do seu app com as permissões do seu app. O crossbind não revisou as que outras pessoas publicam sob [crossbind-extension](https://www.npmjs.com/search?q=keywords%3Acrossbind-extension): leia uma como leria qualquer dependência nativa.',
    '**Leave one out for what an app exposes, not for size:** the defaults add little ([measured](/guide/performance/#size)).':
        '**Deixe uma de fora pelo que o app expõe, não pelo tamanho:** as padrão acrescentam pouco ([medido](/guide/performance/#size)).',
    '**A TypeScript page** reads the defaults\' types with `/// <reference types="@crossbind/extension-app/app" />`, as it reads `vite/client`\'s, because a bundler plugin puts `@crossbind/extension-app/page` together.':
        '**Uma página TypeScript** lê os tipos das extensões padrão com `/// <reference types="@crossbind/extension-app/app" />`, como lê os do `vite/client`, porque um plugin de bundler monta o `@crossbind/extension-app/page`.',
    Extensions: 'Extensões',
};
