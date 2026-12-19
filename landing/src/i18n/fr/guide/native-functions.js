// The guide's "Native functions and events" page (src/guide/pages/native-functions.js) in French, keyed by its English.
export default {
    'Native functions and events': 'Fonctions natives et événements',
    "Call what an app's host does from its page through @crossbind/extension-app/page, add functions with extensions, and send progress and events from C++ back to the page.":
        'Appelez ce que fait l’hôte d’une app depuis sa page via @crossbind/extension-app/page, ajoutez des fonctions avec des extensions, et renvoyez progression et événements du C++ vers la page.',
    "An app's page calls what its host does for it, as its dialogs, its folders and its shell, through `@crossbind/extension-app/page`, and your C++ through the headers it imports, as a web page does. Native code answers through callbacks and events.":
        'La page d’une app appelle ce que son hôte fait pour elle, comme ses boîtes de dialogue, ses dossiers et son shell, via `@crossbind/extension-app/page`, et votre C++ via les fichiers d’en-tête qu’elle importe, comme le fait une page web. Le code natif répond par des fonctions de rappel et des événements.',
    'Call the host': 'Appeler l’hôte',
    "Import the host's functions from `@crossbind/extension-app/page`. Each returns a promise once `initNative()` has run, and rejects on a platform that has not got it. A save dialog that hands its path to your C++, and the app's own folders:":
        'Importez les fonctions de l’hôte depuis `@crossbind/extension-app/page`. Chacune renvoie une promesse une fois `initNative()` exécuté, et la rejette sur une plateforme qui ne l’a pas. Une boîte de dialogue d’enregistrement qui transmet son chemin à votre C++, et les dossiers propres à l’app\u00a0:',
    "Your C++ reaches the same folders, and quitting, through `<crossbind/app.h>`, which an app's build finds, with `CROSSBIND_APP` defined:":
        'Votre C++ atteint les mêmes dossiers, ainsi que la fermeture de l’app, via `<crossbind/app.h>`, que trouve le build d’une app, avec `CROSSBIND_APP` défini\u00a0:',
    'A message dialog answers the index of the button its user clicks. Put the choice that changes nothing last, where each platform puts Cancel:':
        'Une boîte de message renvoie l’index du bouton sur lequel on clique. Placez en dernier le choix qui ne change rien, là où chaque plateforme place Annuler\u00a0:',
    'Every function, its options and what each platform does: [@crossbind/extension-app/page](/reference/js/app/#the-app-s-functions).':
        'Chaque fonction, ses options et ce que fait chaque plateforme\u00a0: [@crossbind/extension-app/page](/reference/js/app/#the-app-s-functions).',
    'More functions from extensions': 'Plus de fonctions grâce aux extensions',
    "An app takes more functions from extensions: `extensions` in `crossbind.config.js` lists them, and the app's host builds their native code in. `crossbind add <package>` installs one and lists it:":
        'Une app obtient davantage de fonctions grâce aux extensions\u00a0: `extensions` dans `crossbind.config.js` les liste, et l’hôte de l’app intègre leur code natif au build. `crossbind add <package>` en installe une et la déclare\u00a0:',
    "[`@crossbind/extension-clipboard`](https://github.com/crossbind/crossbind/blob/main/extensions/clipboard/README.md), for one, reads and writes the clipboard's text on every platform. An extension's package calls its functions by name with `invoke` from `@crossbind/extension-app/page`, as `invoke('clipboard.readText')`, and the page imports the package's own functions:":
        "[`@crossbind/extension-clipboard`](https://github.com/crossbind/crossbind/blob/main/extensions/clipboard/README.md), par exemple, lit et écrit le texte du presse-papiers sur toutes les plateformes. Le paquet d’une extension appelle ses fonctions par leur nom avec `invoke` de `@crossbind/extension-app/page`, comme `invoke('clipboard.readText')`, et la page importe les fonctions propres au paquet\u00a0:",
    'Writing one: [Writing an extension](/guide/writing-an-extension/).':
        'En écrire une\u00a0: [Écrire une extension](/guide/writing-an-extension/).',
    'Progress through a callback': 'La progression par une fonction de rappel',
    'Native code reaches the page in two ways, each one way. A function the page passes to the module, as a progress callback, runs in the page when native code calls it:':
        'Le code natif atteint la page de deux façons, chacune à sens unique. Une fonction que la page passe au module, comme une fonction de rappel de progression, s’exécute dans la page quand le code natif l’appelle\u00a0:',
    "Native code goes on at once and gets `undefined` for an answer, so pass a function where native code calls one whose answer it does not use, as an `emscripten::val`, a Rust `JsFunction` or a `void` callback. It calls it on the module's thread; from another thread, emit an event instead. The rules: [Events and callbacks](/reference/js/app/#events-and-callbacks).":
        'Le code natif continue aussitôt et reçoit `undefined` comme réponse\u00a0: passez donc une fonction là où le code natif en appelle une dont il n’utilise pas la réponse, comme un `emscripten::val`, une `JsFunction` Rust ou une fonction de rappel `void`. Il l’appelle sur le thread du module\u202f; depuis un autre thread, émettez plutôt un événement. Les règles\u00a0: [Événements et fonctions de rappel](/reference/js/app/#events-and-callbacks).',
    'Events from C++': 'Événements depuis le C++',
    "An event the app's C++ emits reaches every page's listeners of its name, with the value its JSON text holds. Any thread may emit one:":
        'Un événement qu’émet le C++ de l’app atteint, dans chaque page, les écouteurs de son nom, avec la valeur que contient son texte JSON. N’importe quel thread peut en émettre un\u00a0:',
    '`events.on` returns at once the function that stops it.':
        '`events.on` renvoie aussitôt la fonction qui arrête l’écoute.',
    'Events a page must not miss': 'Les événements qu’une page ne doit pas manquer',
    'An event that may come before the page listens, as one of a launch, the C++ holds with `holdEvent`. The page listens first, then asks for the ones it missed with `events.held()`:':
        'Un événement qui peut arriver avant que la page n’écoute, comme celui d’un lancement, le C++ le retient avec `holdEvent`. La page écoute d’abord, puis demande ceux qu’elle a manqués avec `events.held()`\u00a0:',
    "Each held event reaches one page once. How long the host keeps them, and which page each of the host's own events reaches, as `suspend`, `resume`, `active`, `inactive` and `drop`: [Events and callbacks](/reference/js/app/#events-and-callbacks).":
        'Chaque événement retenu atteint une seule page, une seule fois. Combien de temps l’hôte les conserve, et quelle page atteint chacun des événements propres à l’hôte, comme `suspend`, `resume`, `active`, `inactive` et `drop`\u00a0: [Événements et fonctions de rappel](/reference/js/app/#events-and-callbacks).',
};
