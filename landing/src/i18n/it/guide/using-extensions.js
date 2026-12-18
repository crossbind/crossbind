// The guide's "Extensions" page (src/guide/pages/using-extensions.js) in Italian, keyed by its English.
export default {
    'What an extension of a crossbind app is, how to add, replace, leave out or write one, what it reaches and what the contract promises.':
        'Cos’è un’estensione di un’app crossbind, come aggiungerne, sostituirne, escluderne o scriverne una, cosa raggiunge e cosa promette il contratto.',
    "Almost everything a crossbind app does beyond running your page and native code comes from npm packages: the dialogs, the menus, the updater, the installers, the store uploads. Yours use the same contract, so you can add to an app, replace a part or take one out. [The catalog](/extensions/) lists crossbind's own.":
        'Quasi tutto ciò che un’app crossbind fa oltre a eseguire la tua pagina e il codice nativo viene da pacchetti npm: le finestre di dialogo, i menu, l’updater, gli installer, i caricamenti sugli store. Le tue estensioni usano lo stesso contratto, quindi puoi aggiungere qualcosa a un’app, sostituirne una parte o toglierne una. [Il catalogo](/extensions/) elenca quelle di crossbind.',
    'What an extension is': 'Cos’è un’estensione',
    "A package with three parts: a descriptor the build reads, native code the app's host compiles in, and functions your page imports. Below is a whole one, from `examples/app-extension`.":
        'Un pacchetto in tre parti: un descrittore che la build legge, codice nativo che l’host dell’app incorpora e funzioni che la tua pagina importa. Qui sotto ce n’è una completa, da `examples/app-extension`.',
    'The build reads the descriptor with your config and compiles the sources into the app. A call from the page goes by name, `starter.greet`, to the function the extension registered, with JSON values and bytes either way.':
        'La build legge il descrittore insieme alla tua configurazione e compila i sorgenti nell’app. Una chiamata dalla pagina va per nome, `starter.greet`, alla funzione che l’estensione ha registrato, con valori JSON e byte in entrambe le direzioni.',
    'Code that is the same everywhere goes in `app:part.sources`. What one platform needs goes under `app:part.macos`, `app:part.ios`, `app:part.linux`, `app:part.windows` or `app:part.android`, in Objective-C, Swift, Java or Kotlin where that is what the platform speaks.':
        'Il codice uguale ovunque va in `app:part.sources`. Ciò che serve a una sola piattaforma va sotto `app:part.macos`, `app:part.ios`, `app:part.linux`, `app:part.windows` o `app:part.android`, in Objective-C, Swift, Java o Kotlin dove è la lingua della piattaforma.',
    Descriptor: 'Descrittore',
    'Native code': 'Codice nativo',
    'Page functions': 'Funzioni della pagina',
    'Your config': 'La tua configurazione',
    'Your page': 'La tua pagina',
    'Add one': 'Aggiungerne una',
    '`crossbind add` installs the package with your package manager and lists it in your config. The next build compiles it in.':
        '`crossbind add` installa il pacchetto con il tuo gestore di pacchetti e lo elenca nella tua configurazione. La build successiva lo incorpora.',
    "Only the extensions `extensions` lists are built in, with those they bring and the host's own; nothing loads at run time. An extension's options are its call's, as `shell({ openPath: ['logs'] })` gives the host's `shell` one.":
        "Vengono incorporate solo le estensioni elencate in `extensions`, con quelle che portano con sé e quelle dell’host stesso; nulla viene caricato in fase di esecuzione. Le opzioni di un’estensione sono quelle della sua chiamata, come `shell({ openPath: ['logs'] })` ne dà una alla `shell` dell’host.",
    "A build checks each extension as the config loads, before anything compiles, and what they give together, as their Info.plist keys and Android manifests, as it writes each platform's project. In Docker it sees the project's workspace root, and a package linked in from outside it, as a sibling folder's, read-only.":
        'Una build controlla ogni estensione al caricamento della configurazione, prima di compilare qualsiasi cosa, e ciò che danno insieme, come le loro chiavi Info.plist e i manifest Android, quando scrive il progetto di ogni piattaforma. In Docker vede la radice del workspace del progetto e, in sola lettura, un pacchetto collegato dall’esterno di essa, come quello di una cartella vicina.',
    'Replace one': 'Sostituirne una',
    "Each default holds roles. Take a role with `roles` and the default gives up that role alone: here `menu` keeps the menus and notifications while this extension answers `tray.set` and `tray.remove`, and the page's code stays as it is. The `page-*` extensions are roles too: a browser-like app takes `page-navigation` to decide where its pages go.":
        'Ogni estensione predefinita ha dei ruoli. Prendi un ruolo con `roles` e l’estensione predefinita rinuncia solo a quel ruolo: qui `menu` mantiene i menu e le notifiche mentre questa estensione risponde a `tray.set` e `tray.remove`, e il codice della pagina resta com’è. Anche le estensioni `page-*` sono ruoli: un’app simile a un browser prende `page-navigation` per decidere dove vanno le sue pagine.',
    "Or give an extension the name of a default other than a `page-*` one: it takes that default's whole place, with a warning. This is how to replace a store or an installer, with an extension named `google-play`, `dmg` and so on.":
        'Oppure dai a un’estensione il nome di un’estensione predefinita diversa da una `page-*`: ne prende l’intero posto, con un avviso. È così che si sostituisce uno store o un installer, con un’estensione chiamata `google-play`, `dmg` e così via.',
    'Leave one out': 'Escluderne una',
    "Its native code, commands, stores and installers go with it. A setting that nothing would honor stops the build: `without: ['links']` beside `app({ urlSchemes })` is an error. Name unwanted packagers in `without` as well.":
        "Il suo codice nativo, i comandi, gli store e gli installer se ne vanno con lei. Un’impostazione che nulla rispetterebbe ferma la build: `without: ['links']` accanto a `app({ urlSchemes })` è un errore. Indica in `without` anche i packager che non vuoi.",
    'Write one': 'Scriverne una',
    'The template is the extension above, ready to rename; [Writing an extension](/guide/writing-an-extension/) takes it from a name to a publish. Publish it with the npm keyword `crossbind-extension` so others can [find it](https://www.npmjs.com/search?q=keywords%3Acrossbind-extension).':
        'Il template è l’estensione qui sopra, pronta da rinominare; [Scrivere un’estensione](/guide/writing-an-extension/) la porta da un nome alla pubblicazione. Pubblicala con la parola chiave npm `crossbind-extension` perché altri possano [trovarla](https://www.npmjs.com/search?q=keywords%3Acrossbind-extension).',
    'On the Extensions page': 'Nella pagina Estensioni',
    'The [Extensions page](/extensions/) lists every package npm finds by the keyword `crossbind-extension` whose latest version takes `crossbind` as a peer dependency, as npm serves it when the site is built: its name, its description and its repository, none of its README and none of its code. Deprecating it on npm takes it off the page.':
        'La [pagina Estensioni](/extensions/) elenca ogni pacchetto che npm trova con la parola chiave `crossbind-extension` e la cui ultima versione prende `crossbind` come dipendenza peer, così come npm lo serve quando il sito viene compilato: il nome, la descrizione e il repository, niente del README e niente del codice. Deprecarlo su npm lo toglie dalla pagina.',
    'Name the heading it goes under in its `package.json`, as `crossbind.category`: `geo`, `image`, `database`, `crypto`, `network`, `text` or `compression` for a library, `system`, `links` or `webview` for what an app does, `publishing` or `installers` for how it ships, `integrations`, `languages` or `sources` for a tool. Any other goes under Other.':
        'Indica nel suo `package.json`, come `crossbind.category`, il titolo sotto cui va: `geo`, `image`, `database`, `crypto`, `network`, `text` o `compression` per una libreria, `system`, `links` o `webview` per ciò che fa un’app, `publishing` o `installers` per come viene distribuita, `integrations`, `languages` o `sources` per uno strumento. Qualsiasi altro valore va sotto Altro.',
    '**Community** marks every package crossbind did not publish, which crossbind does not review.':
        '**Comunità** segna ogni pacchetto che crossbind non ha pubblicato e che crossbind non esamina.',
    '**Provenance** marks one npm holds a provenance attestation for: a CI workflow built it from its public repository. Publishing from CI with `npm publish --provenance`, or through a trusted publisher, gives it one.':
        '**Provenienza** segna un pacchetto per cui npm ha un’attestazione di provenienza: un workflow di CI l’ha compilato dal suo repository pubblico. Pubblicarlo dalla CI con `npm publish --provenance`, o tramite un trusted publisher, gliene dà una.',
    "**Outdated** marks one whose `crossbind` range takes neither the site's version nor the stable release it leads to.":
        '**Non aggiornato** segna un pacchetto il cui intervallo di `crossbind` non accetta né la versione del sito né la release stabile a cui porta.',
    'What it reaches': 'Cosa raggiunge',
    'An extension reaches what the defaults do, through the same calls. The [Extension API](/reference/extension-api/descriptor/) describes each in full.':
        'Un’estensione raggiunge ciò che raggiungono quelle predefinite, tramite le stesse chiamate. L’[API delle estensioni](/reference/extension-api/descriptor/) descrive ciascuna per intero.',
    '`onOpenUrl`, `onOpenFiles`, `onUserActivity`, `onShortcutItem`, each with what it declares, as `app:part.urlSchemes`':
        '`onOpenUrl`, `onOpenFiles`, `onUserActivity`, `onShortcutItem`, ciascuna con ciò che dichiara, come `app:part.urlSchemes`',
    '`onNavigation`, `onHttpAuthentication`, `onDownload`, `onDrop`, `onPageDialog`, `onPagePermission`, `onFileInput`, each with `roles` under `app:part`':
        '`onNavigation`, `onHttpAuthentication`, `onDownload`, `onDrop`, `onPageDialog`, `onPagePermission`, `onFileInput`, ciascuna con `roles` sotto `app:part`',
    "`packager`, `publisher`, `commands`, each with an `api` in place of crossbind's own modules":
        '`packager`, `publisher`, `commands`, ciascuno con un oggetto `api` al posto dei moduli di crossbind',
    'The contract': 'Il contratto',
    "An extension names the contract version it is written for, `contract: 13`, and a build stops on one it does not take: [Versions](/reference/extension-api/descriptor/#versions) lists what each one added. The contract is the [Extension API](/reference/extension-api/descriptor/), `<crossbind/extension.h>`, `<crossbind/app.h>` and Android's `dev.crossbind.app.Extension` and `ExtensionHost`; nothing else of crossbind's is part of it.":
        'Un’estensione indica la versione del contratto per cui è scritta, `contract: 13`, e una build si ferma su una versione che non accetta: [Versioni](/reference/extension-api/descriptor/#versions) elenca cosa ha aggiunto ciascuna. Il contratto è l’[API delle estensioni](/reference/extension-api/descriptor/), `<crossbind/extension.h>`, `<crossbind/app.h>` e `dev.crossbind.app.Extension` ed `ExtensionHost` di Android; nient’altro di crossbind ne fa parte.',
    'Additions raise the newest version, and extensions written for older ones keep building. A breaking change raises the oldest version too: until crossbind 2.0.0 it may come in any release, marked as breaking in the notes; from 2.0.0 only in a major version.':
        'Le aggiunte alzano la versione più recente, e le estensioni scritte per quelle precedenti continuano a compilarsi. Una modifica incompatibile alza anche la versione più vecchia: fino a crossbind 2.0.0 può arrivare in qualsiasi versione, segnalata come incompatibile nelle note; dalla 2.0.0 solo in una versione principale.',
    'Good to know': 'Buono a sapersi',
    '**Some enter only where asked.** Those that open the app, as `links` and `files`, stay out of a build unless the config asks for them, and the updater, the stores, quick actions and Handoff only once you add them.':
        '**Alcune entrano solo se richieste.** Quelle che aprono l’app, come `links` e `files`, restano fuori da una build finché la configurazione non le richiede, e l’updater, gli store, le azioni rapide e Handoff solo dopo che li aggiungi.',
    "**What stays in the host.** The windows, the app's folders, quitting, events, calls by name and handing links and files to their owners: a page imports these from `@crossbind/extension-app/page`. Extensions can use the underlying functions from `@crossbind/core-app-page`.":
        '**Cosa resta nell’host.** Le finestre, le cartelle dell’app, la chiusura, gli eventi, le chiamate per nome e la consegna di link e file ai loro proprietari: una pagina li importa da `@crossbind/extension-app/page`. Le estensioni possono usare le funzioni sottostanti da `@crossbind/core-app-page`.',
    '**Compiled in, not loaded.** Adding or removing one takes a rebuild, and nothing loads at run time, so what an app ships is what its config listed.':
        '**Incorporate, non caricate.** Aggiungerne o rimuoverne una richiede una nuova build, e nulla viene caricato in fase di esecuzione, quindi ciò che un’app distribuisce è ciò che la sua configurazione elenca.',
    "**Yours to vet.** An extension's native code runs in your app's process with your app's rights. crossbind has not reviewed the ones others publish under [crossbind-extension](https://www.npmjs.com/search?q=keywords%3Acrossbind-extension): read one as you would any native dependency.":
        '**Spetta a te valutarle.** Il codice nativo di un’estensione gira nel processo della tua app con i diritti della tua app. crossbind non ha esaminato quelle che altri pubblicano con [crossbind-extension](https://www.npmjs.com/search?q=keywords%3Acrossbind-extension): leggine una come faresti con qualsiasi dipendenza nativa.',
    '**Leave one out for what an app exposes, not for size:** the defaults add little ([measured](/guide/performance/#size)).':
        '**Escludine una per ciò che un’app espone, non per le dimensioni:** quelle predefinite aggiungono poco ([le misure](/guide/performance/#size)).',
    '**A TypeScript page** reads the defaults\' types with `/// <reference types="@crossbind/extension-app/app" />`, as it reads `vite/client`\'s, because a bundler plugin puts `@crossbind/extension-app/page` together.':
        '**Una pagina TypeScript** legge i tipi delle estensioni predefinite con `/// <reference types="@crossbind/extension-app/app" />`, come legge quelli di `vite/client`, perché è un plugin per bundler a comporre `@crossbind/extension-app/page`.',
    Extensions: 'Estensioni',
};
