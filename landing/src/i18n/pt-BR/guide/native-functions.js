// The guide's "Native functions and events" page (src/guide/pages/native-functions.js) in Brazilian Portuguese, keyed by its English.
export default {
    'Native functions and events': 'Funções nativas e eventos',
    "Call what an app's host does from its page through @crossbind/extension-app/page, add functions with extensions, and send progress and events from C++ back to the page.":
        'Chame o que o host de um app faz a partir da página dele por @crossbind/extension-app/page, adicione funções com extensões e envie progresso e eventos do C++ de volta para a página.',
    "An app's page calls what its host does for it, as its dialogs, its folders and its shell, through `@crossbind/extension-app/page`, and your C++ through the headers it imports, as a web page does. Native code answers through callbacks and events.":
        'A página de um app chama o que o host faz por ela, como os diálogos, as pastas e o shell dele, por `@crossbind/extension-app/page`, e o seu C++ pelos arquivos de cabeçalho que ela importa, como faz uma página web. O código nativo responde por callbacks e eventos.',
    'Call the host': 'Chame o host',
    "Import the host's functions from `@crossbind/extension-app/page`. Each returns a promise once `initNative()` has run, and rejects on a platform that has not got it. A save dialog that hands its path to your C++, and the app's own folders:":
        'Importe as funções do host de `@crossbind/extension-app/page`. Cada uma retorna uma promise depois que `initNative()` rodou, e é rejeitada em uma plataforma que não a tem. Um diálogo de salvar que entrega o caminho ao seu C++, e as pastas do próprio app:',
    "Your C++ reaches the same folders, and quitting, through `<crossbind/app.h>`, which an app's build finds, with `CROSSBIND_APP` defined:":
        'O seu C++ alcança as mesmas pastas, e o encerramento do app, por `<crossbind/app.h>`, que a compilação de um app encontra, com `CROSSBIND_APP` definido:',
    'A message dialog answers the index of the button its user clicks. Put the choice that changes nothing last, where each platform puts Cancel:':
        'Um diálogo de mensagem responde com o índice do botão em que quem usa o app clica. Coloque por último a escolha que não muda nada, onde cada plataforma coloca Cancel:',
    'Every function, its options and what each platform does: [@crossbind/extension-app/page](/reference/js/app/#the-app-s-functions).':
        'Cada função, as opções dela e o que cada plataforma faz: [@crossbind/extension-app/page](/reference/js/app/#the-app-s-functions).',
    'More functions from extensions': 'Mais funções vindas de extensões',
    "An app takes more functions from extensions: `extensions` in `crossbind.config.js` lists them, and the app's host builds their native code in. `crossbind add <package>` installs one and lists it:":
        'Um app recebe mais funções de extensões: `extensions` no `crossbind.config.js` as lista, e o host do app compila o código nativo delas junto. `crossbind add <package>` instala uma e a lista:',
    "[`@crossbind/extension-clipboard`](https://github.com/crossbind/crossbind/blob/main/extensions/clipboard/README.md), for one, reads and writes the clipboard's text on every platform. An extension's package calls its functions by name with `invoke` from `@crossbind/extension-app/page`, as `invoke('clipboard.readText')`, and the page imports the package's own functions:":
        "[`@crossbind/extension-clipboard`](https://github.com/crossbind/crossbind/blob/main/extensions/clipboard/README.md), por exemplo, lê e escreve o texto da área de transferência em todas as plataformas. O pacote de uma extensão chama as funções dela pelo nome com `invoke` de `@crossbind/extension-app/page`, como `invoke('clipboard.readText')`, e a página importa as funções do próprio pacote:",
    'Writing one: [Writing an extension](/guide/writing-an-extension/).':
        'Para escrever uma: [Escrevendo uma extensão](/guide/writing-an-extension/).',
    'Progress through a callback': 'Progresso por um callback',
    'Native code reaches the page in two ways, each one way. A function the page passes to the module, as a progress callback, runs in the page when native code calls it:':
        'O código nativo alcança a página de duas formas, cada uma em um sentido só. Uma função que a página passa ao módulo, como um callback de progresso, roda na página quando o código nativo a chama:',
    "Native code goes on at once and gets `undefined` for an answer, so pass a function where native code calls one whose answer it does not use, as an `emscripten::val`, a Rust `JsFunction` or a `void` callback. It calls it on the module's thread; from another thread, emit an event instead. The rules: [Events and callbacks](/reference/js/app/#events-and-callbacks).":
        'O código nativo segue em frente na hora e recebe `undefined` como resposta, então passe uma função onde o código nativo chama uma cuja resposta ele não usa, como um `emscripten::val`, uma `JsFunction` do Rust ou um callback `void`. Ele a chama na thread do módulo; de outra thread, emita um evento em vez disso. As regras: [Eventos e callbacks](/reference/js/app/#events-and-callbacks).',
    'Events from C++': 'Eventos do C++',
    "An event the app's C++ emits reaches every page's listeners of its name, with the value its JSON text holds. Any thread may emit one:":
        'Um evento que o C++ do app emite chega a todos os listeners com esse nome, em todas as páginas, com o valor que o texto JSON dele contém. Qualquer thread pode emitir um:',
    '`events.on` returns at once the function that stops it.': '`events.on` retorna na hora a função que o interrompe.',
    'Events a page must not miss': 'Eventos que uma página não pode perder',
    'An event that may come before the page listens, as one of a launch, the C++ holds with `holdEvent`. The page listens first, then asks for the ones it missed with `events.held()`:':
        'Um evento que pode chegar antes de a página escutar, como um da inicialização do app, o C++ retém com `holdEvent`. A página escuta primeiro e depois pede os que perdeu com `events.held()`:',
    "Each held event reaches one page once. How long the host keeps them, and which page each of the host's own events reaches, as `suspend`, `resume`, `active`, `inactive` and `drop`: [Events and callbacks](/reference/js/app/#events-and-callbacks).":
        'Cada evento retido chega a uma página uma vez. Por quanto tempo o host os guarda, e a qual página chega cada um dos eventos próprios do host, como `suspend`, `resume`, `active`, `inactive` e `drop`: [Eventos e callbacks](/reference/js/app/#events-and-callbacks).',
};
