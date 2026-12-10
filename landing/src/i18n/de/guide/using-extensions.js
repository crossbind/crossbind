// The guide's "Extensions" page (src/guide/pages/using-extensions.js) in German, keyed by its English.
export default {
    'What an extension of a crossbind app is, how to add, replace, leave out or write one, what it reaches and what the contract promises.':
        'Was eine Erweiterung einer crossbind-App ist, wie du eine hinzufügst, ersetzt, weglässt oder schreibst, was sie erreicht und was der Vertrag zusagt.',
    "Almost everything a crossbind app does beyond running your page and native code comes from npm packages: the dialogs, the menus, the updater, the installers, the store uploads. Yours use the same contract, so you can add to an app, replace a part or take one out. [The catalog](/extensions/) lists crossbind's own.":
        'Fast alles, was eine crossbind-App über das Ausführen deiner Seite und deines nativen Codes hinaus tut, kommt aus npm-Paketen: die Dialoge, die Menüs, der Updater, die Installer, die Uploads in die Stores. Deine eigenen nutzen denselben Vertrag, daher kannst du einer App etwas hinzufügen, einen Teil ersetzen oder einen weglassen. [Der Katalog](/extensions/) listet die von crossbind auf.',
    'What an extension is': 'Was eine Erweiterung ist',
    "A package with three parts: a descriptor the build reads, native code the app's host compiles in, and functions your page imports. Below is a whole one, from `examples/app-extension`.":
        'Ein Paket aus drei Teilen: ein Deskriptor, den der Build liest, nativer Code, den der Host der App einkompiliert, und Funktionen, die deine Seite importiert. Unten steht eine vollständige, aus `examples/app-extension`.',
    'The build reads the descriptor with your config and compiles the sources into the app. A call from the page goes by name, `starter.greet`, to the function the extension registered, with JSON values and bytes either way.':
        'Der Build liest den Deskriptor mit deiner Konfiguration und kompiliert den Quellcode in die App. Ein Aufruf von der Seite geht über den Namen, `starter.greet`, an die Funktion, die die Erweiterung registriert hat, mit JSON-Werten und Bytes in beide Richtungen.',
    'Code that is the same everywhere goes in `app.sources`. What one platform needs goes under `app.macos`, `app.ios`, `app.linux`, `app.windows` or `app.android`, in Objective-C, Swift, Java or Kotlin where that is what the platform speaks.':
        'Code, der überall gleich ist, gehört in `app.sources`. Was eine Plattform braucht, gehört unter `app.macos`, `app.ios`, `app.linux`, `app.windows` oder `app.android`, in Objective-C, Swift, Java oder Kotlin, wo die Plattform diese Sprache spricht.',
    Descriptor: 'Deskriptor',
    'Native code': 'Nativer Code',
    'Page functions': 'Seitenfunktionen',
    'Your config': 'Deine Konfiguration',
    'Your page': 'Deine Seite',
    'Add one': 'Eine hinzufügen',
    '`crossbind add` installs the package with your package manager and lists it in your config. The next build compiles it in.':
        '`crossbind add` installiert das Paket mit deinem Paketmanager und trägt es in deine Konfiguration ein. Der nächste Build kompiliert es ein.',
    "Only the extensions `extensions` lists are built in, with those they bring and the host's own; nothing loads at run time. An extension's options are its call's, as `shell({ openPath: ['logs'] })` gives the host's `shell` one.":
        "Nur die Erweiterungen, die `extensions` auflistet, werden eingebaut, mit denen, die sie mitbringen, und den eigenen des Hosts; nichts wird zur Laufzeit geladen. Die Optionen einer Erweiterung sind die ihres Aufrufs, so wie `shell({ openPath: ['logs'] })` der Erweiterung `shell` des Hosts eine gibt.",
    "A build checks each extension as the config loads, before anything compiles, and what they give together, as their Info.plist keys and Android manifests, as it writes each platform's project. It sees only the project's `paths.base`: a package linked in from beside the project, as a workspace's, needs `paths.base` set above both.":
        'Ein Build prüft jede Erweiterung beim Laden der Konfiguration, bevor etwas kompiliert wird, und was sie gemeinsam beitragen, etwa ihre Info.plist-Schlüssel und Android-Manifeste, wenn er das Projekt jeder Plattform schreibt. Er sieht nur `paths.base` des Projekts: Ein Paket, das von neben dem Projekt eingebunden wird, etwa aus einem Workspace, braucht ein `paths.base`, das über beiden liegt.',
    'Replace one': 'Eine ersetzen',
    "Each default holds roles. Take a role with `replaces` and the default gives up that role alone: here `menu` keeps the menus and notifications while this extension answers `tray.set` and `tray.remove`, and the page's code stays as it is. The `page-*` extensions are roles too: a browser-like app takes `page-navigation` to decide where its pages go.":
        'Jede Standarderweiterung hat Rollen. Übernimm eine Rolle mit `replaces`, und die Standarderweiterung gibt nur diese Rolle ab: Hier behält `menu` die Menüs und Benachrichtigungen, während diese Erweiterung `tray.set` und `tray.remove` beantwortet, und der Code der Seite bleibt, wie er ist. Die `page-*`-Erweiterungen sind ebenfalls Rollen: Eine browserartige App übernimmt `page-navigation`, um zu entscheiden, wohin ihre Seiten führen.',
    "Or give an extension the name of a default other than a `page-*` one: it takes that default's whole place, with a warning. This is how to replace a store or an installer, with an extension named `google-play`, `dmg` and so on.":
        'Oder gib einer Erweiterung den Namen einer Standarderweiterung, die keine `page-*`-Erweiterung ist: Sie nimmt deren ganzen Platz ein, mit einer Warnung. So ersetzt du einen Store oder einen Installer, mit einer Erweiterung namens `google-play`, `dmg` und so weiter.',
    'Leave one out': 'Eine weglassen',
    "Its native code, commands, stores and installers go with it. A setting that nothing would honor stops the build: `without: ['links']` beside `app({ urlSchemes })` is an error. To run only some installers, list them in `app({ installers })`.":
        "Ihr nativer Code, ihre Befehle, Stores und Installer gehen mit ihr. Eine Einstellung, die nichts mehr beachten würde, stoppt den Build: `without: ['links']` neben `app({ urlSchemes })` ist ein Fehler. Um nur einige Installer auszuführen, liste sie in `app({ installers })` auf.",
    'Write one': 'Eine schreiben',
    'The template is the extension above, ready to rename; [Writing an extension](/guide/writing-an-extension/) takes it from a name to a publish. Publish it with the npm keyword `crossbind-extension` so others can [find it](https://www.npmjs.com/search?q=keywords%3Acrossbind-extension).':
        'Die Vorlage ist die Erweiterung oben, bereit zum Umbenennen; [Eine Erweiterung schreiben](/guide/writing-an-extension/) führt sie vom Namen bis zur Veröffentlichung. Veröffentliche sie mit dem npm-Schlüsselwort `crossbind-extension`, damit andere sie [finden](https://www.npmjs.com/search?q=keywords%3Acrossbind-extension).',
    'On the Extensions page': 'Auf der Erweiterungsseite',
    'The [Extensions page](/extensions/) lists every package npm finds by the keyword `crossbind-extension` whose latest version takes `crossbind` as a peer dependency, as npm serves it when the site is built: its name, its description and its repository, none of its README and none of its code. Deprecating it on npm takes it off the page.':
        'Die [Erweiterungsseite](/extensions/) listet jedes Paket, das npm über das Schlüsselwort `crossbind-extension` findet und dessen neueste Version `crossbind` als Peer-Abhängigkeit nimmt, so wie npm es beim Bauen der Website ausliefert: seinen Namen, seine Beschreibung und sein Repository, nichts aus seiner README und nichts von seinem Code. Ist es auf npm als deprecated markiert, verschwindet es von der Seite.',
    'Name the heading it goes under in its `package.json`, as `crossbind.category`: `geo`, `image`, `database`, `crypto`, `network`, `text` or `compression` for a library, `system`, `links` or `webview` for what an app does, `publishing` or `installers` for how it ships, `integrations`, `languages` or `sources` for a tool. Any other goes under Other.':
        'Nenne in seiner `package.json` als `crossbind.category` die Überschrift, unter der es steht: `geo`, `image`, `database`, `crypto`, `network`, `text` oder `compression` für eine Bibliothek, `system`, `links` oder `webview` für das, was eine App tut, `publishing` oder `installers` dafür, wie sie ausgeliefert wird, `integrations`, `languages` oder `sources` für ein Tool. Jeder andere Wert landet unter Sonstige.',
    '**Community** marks every package crossbind did not publish, which crossbind does not review.':
        '**Community** markiert jedes Paket, das nicht crossbind veröffentlicht hat; crossbind prüft es nicht.',
    '**Provenance** marks one npm holds a provenance attestation for: a CI workflow built it from its public repository. Publishing from CI with `npm publish --provenance`, or through a trusted publisher, gives it one.':
        '**Herkunftsnachweis** markiert eines, für das npm einen Herkunftsnachweis hat: Ein CI-Workflow hat es aus seinem öffentlichen Repository gebaut. Wer aus der CI mit `npm publish --provenance` oder über einen Trusted Publisher veröffentlicht, bekommt einen.',
    "**Outdated** marks one whose `crossbind` range takes neither the site's version nor the stable release it leads to.":
        '**Veraltet** markiert eines, dessen `crossbind`-Bereich weder die Version der Website noch das stabile Release umfasst, zu dem sie führt.',
    'What it reaches': 'Was sie erreicht',
    'An extension reaches what the defaults do, through the same calls. The [Extension API](/reference/extension-api/descriptor/) describes each in full.':
        'Eine Erweiterung erreicht, was die Standards erreichen, über dieselben Aufrufe. Die [Erweiterungs-API](/reference/extension-api/descriptor/) beschreibt jeden vollständig.',
    '`onOpenUrl`, `onOpenFiles`, `onUserActivity`, `onShortcutItem`, each with what it declares, as `app.urlSchemes`':
        '`onOpenUrl`, `onOpenFiles`, `onUserActivity`, `onShortcutItem`, jeweils mit dem, was sie deklariert, etwa `app.urlSchemes`',
    '`onNavigation`, `onHttpAuthentication`, `onDownload`, `onDrop`, `onPageDialog`, `onPagePermission`, `onFileInput`, each with `replaces`':
        '`onNavigation`, `onHttpAuthentication`, `onDownload`, `onDrop`, `onPageDialog`, `onPagePermission`, `onFileInput`, jeweils mit `replaces`',
    "`installer`, `publisher`, `commands`, each with an `api` in place of crossbind's own modules":
        '`installer`, `publisher`, `commands`, jeweils mit einer `api` anstelle der eigenen Module von crossbind',
    'The contract': 'Der Vertrag',
    "An extension names the contract version it is written for, `contract: 11`, and a build stops on one it does not take: [Versions](/reference/extension-api/descriptor/#versions) lists what each one added. The contract is the [Extension API](/reference/extension-api/descriptor/), `<crossbind/extension.h>`, `<crossbind/app.h>` and Android's `dev.crossbind.app.Extension` and `ExtensionHost`; nothing else of crossbind's is part of it.":
        'Eine Erweiterung nennt die Vertragsversion, für die sie geschrieben ist, `contract: 11`, und ein Build bricht bei einer ab, die er nicht annimmt: [Versionen](/reference/extension-api/descriptor/#versions) listet auf, was jede hinzugefügt hat. Der Vertrag ist die [Erweiterungs-API](/reference/extension-api/descriptor/), `<crossbind/extension.h>`, `<crossbind/app.h>` sowie `dev.crossbind.app.Extension` und `ExtensionHost` von Android; nichts anderes von crossbind gehört dazu.',
    'Additions raise the newest version, and extensions written for older ones keep building. A breaking change raises the oldest version too: until crossbind 2.0.0 it may come in any release, marked as breaking in the notes; from 2.0.0 only in a major version.':
        'Ergänzungen erhöhen die neueste Version, und Erweiterungen, die für ältere geschrieben sind, lassen sich weiter bauen. Eine inkompatible Änderung erhöht auch die älteste Version: Bis crossbind 2.0.0 kann sie in jeder Version kommen, in den Versionshinweisen als inkompatibel markiert; ab 2.0.0 nur in einer Hauptversion.',
    'Good to know': 'Gut zu wissen',
    '**Some enter only where asked.** Those that open the app, as `links` and `files`, stay out of a build unless the config asks for them, and the updater, the stores, quick actions and Handoff only once you add them.':
        '**Manche kommen nur auf Anfrage hinzu.** Die, die die App öffnen, wie `links` und `files`, bleiben aus einem Build heraus, solange die Konfiguration sie nicht anfordert, und der Updater, die Stores, Schnellaktionen und Handoff erst, wenn du sie hinzufügst.',
    "**What stays in the host.** The windows, the app's folders, quitting, events, calls by name and handing links and files to their owners: `crossbind/app/core` is what a page gets of it, and every extension builds on it.":
        '**Was im Host bleibt.** Die Fenster, die Ordner der App, das Beenden, Ereignisse, Aufrufe über den Namen und das Weiterreichen von Links und Dateien an ihre Besitzer: `crossbind/app/core` ist das, was eine Seite davon bekommt, und jede Erweiterung baut darauf auf.',
    '**Compiled in, not loaded.** Adding or removing one takes a rebuild, and nothing loads at run time, so what an app ships is what its config listed.':
        '**Einkompiliert, nicht geladen.** Hinzufügen oder Entfernen erfordert einen neuen Build, und zur Laufzeit wird nichts geladen, daher liefert eine App genau das aus, was ihre Konfiguration aufgelistet hat.',
    "**Yours to vet.** An extension's native code runs in your app's process with your app's rights. crossbind has not reviewed the ones others publish under [crossbind-extension](https://www.npmjs.com/search?q=keywords%3Acrossbind-extension): read one as you would any native dependency.":
        '**Prüfen ist deine Sache.** Der native Code einer Erweiterung läuft im Prozess deiner App mit den Rechten deiner App. crossbind hat die, die andere unter [crossbind-extension](https://www.npmjs.com/search?q=keywords%3Acrossbind-extension) veröffentlichen, nicht geprüft: Lies eine so, wie du jede native Abhängigkeit lesen würdest.',
    '**Leave one out for what an app exposes, not for size:** the defaults add little ([measured](/guide/performance/#size)).':
        '**Lass eine wegen dessen weg, was eine App preisgibt, nicht wegen der Größe:** Die Standarderweiterungen fügen wenig hinzu ([gemessen](/guide/performance/#size)).',
    '**A TypeScript page** reads the defaults\' types with `/// <reference types="@crossbind/extension-app/app" />`, as it reads `vite/client`\'s, because a bundler plugin puts `crossbind/app` together.':
        '**Eine TypeScript-Seite** liest die Typen der Standarderweiterungen mit `/// <reference types="@crossbind/extension-app/app" />`, so wie sie die von `vite/client` liest, weil ein Bundler-Plugin `crossbind/app` zusammensetzt.',
    Extensions: 'Erweiterungen',
};
