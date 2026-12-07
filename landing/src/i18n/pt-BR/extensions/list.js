// The /extensions/ page (src/pages/extensions.js) in Brazilian Portuguese, keyed by its English: its rows and what search reads.
export default {
    Extensions: 'Extensões',
    'Everything a crossbind app needs beyond its page: menus, dialogs, installers, updates, store uploads. Replace any of them or write your own.':
        'Tudo de que um app do crossbind precisa além da página dele: menus, diálogos, instaladores, atualizações, envios às lojas. Substitua qualquer um deles ou escreva os seus.',
    'Everything a crossbind app needs beyond its page: menus, dialogs, installers, updates, store uploads. Most come with every app; add the rest as needed.':
        'Tudo de que um app do crossbind precisa além da página dele: menus, diálogos, instaladores, atualizações, envios às lojas. A maioria vem com todo app; adicione o resto quando precisar.',
    Publishing: 'Publicação',
    'Uploads an iOS or a macOS app to App Store Connect, for TestFlight and App Review':
        'Envia um app de iOS ou de macOS ao App Store Connect, para o TestFlight e o App Review',
    'Sends an Android bundle to a Google Play track, as a draft or a staged rollout':
        'Envia um bundle de Android a uma faixa do Google Play, como rascunho ou como lançamento gradual',
    "Sends a Windows app's MSIX packages and listing to the Microsoft Store through Partner Center's submission API":
        'Envia os pacotes MSIX e a página da loja de um app de Windows à Microsoft Store pela API de envios do Partner Center',
    "Puts a desktop app's installers and update on a GitHub release":
        'Coloca os instaladores e a atualização de um app de desktop em uma release do GitHub',
    'Installers and updates': 'Instaladores e atualizações',
    'App host': 'Host do app',
    'The app host, which makes a project an app on macOS, Linux, Windows, iOS and Android':
        'O host do app, que faz de um projeto um app para macOS, Linux, Windows, iOS e Android',
    'A macOS disk image, which is also what Apple notarizes':
        'Uma imagem de disco do macOS, que também é o que a Apple notariza',
    'A Windows setup program, which a Windows app updates itself from':
        'Um programa de instalação do Windows, a partir do qual um app de Windows se atualiza',
    'A Debian package for Linux, whose dependencies bring WebKitGTK':
        'Um pacote Debian para Linux, cujas dependências trazem o WebKitGTK',
    'A Linux archive, which a Linux app updates itself from':
        'Um arquivo compactado de Linux, a partir do qual um app de Linux se atualiza',
    'A Windows zip, for those who take no setup program':
        'Um zip de Windows, para quem não quer programa de instalação',
    "A Windows app's MSIX package, for the Microsoft Store or handed out signed":
        'O pacote MSIX de um app de Windows, para a Microsoft Store ou para distribuir assinado',
    "A desktop app's own updates, each checked against its Ed25519 signature":
        'As atualizações próprias de um app de desktop, cada uma verificada pela assinatura Ed25519 dela',
    System: 'Sistema',
    'Open and message dialogs everywhere, save dialogs on the desktop':
        'Diálogos de abrir e de mensagem em todo lugar, diálogos de salvar no desktop',
    "The app's menus and context menus, the tray icon and system notifications":
        'Os menus e os menus de contexto do app, o ícone na bandeja e as notificações do sistema',
    'Opens addresses and files outside the app, shows them in the file manager, moves them to the trash':
        'Abre endereços e arquivos fora do app, mostra-os no gerenciador de arquivos e os move para a lixeira',
    "The system clipboard's text, read and written whenever the system lets an app":
        'O texto da área de transferência do sistema, lido e escrito sempre que o sistema permite a um app',
    '{summary}. Add it with `crossbind add`': '{summary}. Adicione-a com `crossbind add`',
    'Tells a desktop page when the system sleeps and wakes':
        'Avisa uma página de desktop quando o sistema entra em repouso e quando desperta',
    "Android's Back, which a page takes while it shows what Back closes":
        'O Voltar do Android, que uma página assume enquanto mostra o que o Voltar fecha',
    'Links and launches': 'Links e aberturas',
    'URL schemes and, on a phone, the https links of your sites':
        'Esquemas de URL e, em um celular, os links https dos seus sites',
    'The files the system opens the app with': 'Os arquivos com que o sistema abre o app',
    'Keeps a desktop app to one instance, handing later launches to the one running':
        'Mantém um app de desktop em uma única instância, entregando as aberturas seguintes à que está rodando',
    "The quick actions of a phone app's icon": 'As ações rápidas do ícone de um app de celular',
    'Handoff on iOS and macOS, for the user activities the page sets and continues':
        'O Handoff no iOS e no macOS, para as atividades do usuário que a página define e continua',
    'Page behavior': 'Comportamento da página',
    "Loads the app's pages and the origins it lists, and opens other links the user follows in the browser":
        'Carrega as páginas do app e as origens que ele lista, e abre no navegador os outros links que quem usa o app segue',
    'What a page may use, such as the camera and the microphone':
        'O que uma página pode usar, como a câmera e o microfone',
    "The system's picker for a page's file input, on macOS and Android":
        'O seletor do sistema para o campo de arquivo de uma página, no macOS e no Android',
    "Where a page's downloads go, asking on macOS, iOS and Android and saving to Downloads on Linux":
        'Para onde vão os downloads de uma página, perguntando no macOS, no iOS e no Android e salvando em Downloads no Linux',
    "A page's alert, confirm and prompt, as the system's dialogs":
        'O alert, o confirm e o prompt de uma página, como diálogos do sistema',
    'The paths of files dropped on a desktop page, which a web page never gets':
        'Os caminhos dos arquivos soltos em uma página de desktop, que uma página web nunca recebe',
    "A page that behaves as an app's own view, not as a web page":
        'Uma página que se comporta como uma tela do próprio app, e não como uma página web',
    'Navigator.geolocation on macOS, which WKWebView leaves out':
        'Navigator.geolocation no macOS, que o WKWebView deixa de fora',
    'Package sources': 'Fontes de pacotes',
    'C and C++ packages from ConanCenter, each built with the toolchain of the target it links into':
        'Pacotes C e C++ do ConanCenter, cada um compilado com a toolchain do alvo ao qual é vinculado',
    "Crates from crates.io, which a project's Rust uses and imports with the cargo: prefix":
        'Crates do crates.io, que o código Rust de um projeto usa e importa com o prefixo cargo:',
    Languages: 'Linguagens',
    'C and C++ headers, as crossbind binds them through SWIG, with the settings a library gives its own':
        'Arquivos de cabeçalho C e C++, como o crossbind os expõe ao JavaScript via SWIG, com as configurações que uma biblioteca dá aos seus',
    'Rust, as crossbind binds it: .rs files, the crates cargo declares, cargo: imports and cargo packages':
        'Rust como o crossbind o expõe ao JavaScript: arquivos .rs, os crates que o cargo declara, imports cargo: e pacotes cargo',
    Integrations: 'Integrações',
    "crossbind() in Vite's plugin list, for a web build, an app's and a preview":
        'crossbind() na lista de plugins do Vite, para uma compilação web, a de um app e uma pré-visualização',
    "crossbind() in Rollup's and Rolldown's plugin lists": 'crossbind() nas listas de plugins do Rollup e do Rolldown',
    "crossbind() in webpack's and Rspack's plugin lists, its loader and its dev server's middleware included":
        'crossbind() nas listas de plugins do webpack e do Rspack, com o loader dele e o middleware do servidor de desenvolvimento incluídos',
    "crossbind() in Rsbuild's plugin list, its dev server's middleware and headers included":
        'crossbind() na lista de plugins do Rsbuild, com o middleware e os cabeçalhos do servidor de desenvolvimento dele incluídos',
    "crossbind() in esbuild's and Bun's plugin lists, for a web build":
        'crossbind() nas listas de plugins do esbuild e do Bun, para uma compilação web',
    "crossbind(config) around Metro's config, for React Native and Expo, the web's export included":
        'crossbind(config) em volta da configuração do Metro, para React Native e Expo, com a exportação web incluída',
    'crossbind(nextConfig) around a Next.js config, under Turbopack or webpack':
        'crossbind(nextConfig) em volta de uma configuração do Next.js, sob Turbopack ou webpack',
    'React Native and Expo apps: their native module, their builds and "plugins": ["crossbind"] in Expo\'s config':
        'Apps React Native e Expo: o módulo nativo deles, as compilações deles e "plugins": ["crossbind"] na configuração do Expo',
    '[{name}]({href}): {shown}': '[{name}]({href}): {shown}',
    'You can replace any of these, leave one out or write your own: [the guide](/guide/extensions/) shows how. Every extension carries the npm keyword [crossbind-extension](https://www.npmjs.com/search?q=keywords%3Acrossbind-extension), these included; crossbind does not review the ones others publish.':
        'Você pode substituir qualquer uma destas, deixar uma de fora ou escrever as suas: [o guia](/guide/extensions/) mostra como. Toda extensão traz a palavra-chave do npm [crossbind-extension](https://www.npmjs.com/search?q=keywords%3Acrossbind-extension), estas incluídas; o crossbind não revisa as que outras pessoas publicam.',
};
