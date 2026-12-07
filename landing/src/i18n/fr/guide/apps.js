// The guide's "Apps" page (src/guide/pages/apps.js) in French, keyed by its English.
export default {
    Apps: 'Apps',
    'Build a page and the C++ or Rust it imports into an app for macOS, Linux, Windows, iOS and Android, with no Node.js and no browser engine inside.':
        'Transformez une page et le C++ ou le Rust qu’elle importe en app pour macOS, Linux, Windows, iOS et Android, sans Node.js ni moteur de navigateur embarqué.',
    "crossbind builds a page and the native code it imports into an app for macOS, Linux, Windows, iOS and Android. The page runs in the system webview; the C++ and Rust run natively in the app's own process, with no Node.js and no browser engine of its own.":
        'crossbind transforme une page et le code natif qu’elle importe en app pour macOS, Linux, Windows, iOS et Android. La page s’exécute dans la webview du système\u202f; le C++ et le Rust s’exécutent nativement dans le processus même de l’app, sans Node.js et sans moteur de navigateur embarqué.',
    Setup: 'Mise en place',
    'Start from the template:': 'Partez du modèle\u00a0:',
    'Or, in an existing project, install the app host, list it as `app()` in `extensions` and set the runtime environment to `app`:':
        'Ou, dans un projet existant, installez l’hôte de l’app, listez-le comme `app()` dans `extensions` et définissez l’environnement d’exécution sur `app`\u00a0:',
    "The tool's config has [`crossbind()`](/guide/bundler-plugins/), as for the browser, and `crossbind app` runs that tool: Vite, Rsbuild, Rspack, webpack, Next.js (its static export), Rollup or Rolldown. An esbuild or Bun script, which no config file shows, runs as `app({ build })` in `crossbind.config.js` names it. C++ goes in `src/native`, and the page imports its headers as a web page does:":
        'La configuration de l’outil contient [`crossbind()`](/guide/bundler-plugins/), comme pour le navigateur, et `crossbind app` lance cet outil\u00a0: Vite, Rsbuild, Rspack, webpack, Next.js (son export statique), Rollup ou Rolldown. Un script esbuild ou Bun, qu’aucun fichier de configuration ne décrit, se lance comme l’indique `app({ build })` dans `crossbind.config.js`. Le C++ va dans `src/native`, et la page importe ses fichiers d’en-tête comme le fait une page web\u00a0:',
    "Every call, `new` and property read returns a promise, as in a browser [worker](/guide/threading/). An object lives in the app's process while the page holds its handle, and an error keeps its own fields, such as `code`.":
        'Chaque appel, chaque `new` et chaque lecture de propriété renvoie une promesse, comme dans un [worker](/guide/threading/) du navigateur. Un objet vit dans le processus de l’app tant que la page détient son handle, et une erreur garde ses propres champs, comme `code`.',
    'Develop and build': 'Développer et compiler',
    "Opens this machine's app on the tool's dev server, or on crossbind's own for Rollup, Rolldown and an `app({ build })` command, which have none. Editing the page reloads it; editing native code rebuilds the app and opens it again. The page's console shows in the terminal.":
        'Ouvre l’app pour cette machine sur le serveur de développement de l’outil, ou sur celui de crossbind pour Rollup, Rolldown et une commande `app({ build })`, qui n’en ont pas. Modifier la page la recharge\u202f; modifier le code natif recompile l’app et la rouvre. La console de la page s’affiche dans le terminal.',
    'Writes the app and what installs it: `dist/<name>.app` and its `.dmg` on macOS; a folder, its `.tar.gz` and its `.deb` on Linux.':
        'Génère l’app et de quoi l’installer\u00a0: `dist/<name>.app` et son `.dmg` sous macOS\u202f; un dossier, son `.tar.gz` et son `.deb` sous Linux.',
    'The Linux app for x64 and arm64, from a Mac too.': 'L’app Linux pour x64 et arm64, y compris depuis un Mac.',
    'The Windows app for x64 and arm64, each with its `.zip` and `-setup.exe`, from a Mac or Linux too.':
        'L’app Windows pour x64 et arm64, chacune avec son `.zip` et son `-setup.exe`, y compris depuis un Mac ou Linux.',
    'Opens the app in the iOS Simulator on the dev server.':
        'Ouvre l’app dans le simulateur iOS, sur le serveur de développement.',
    "Opens the app on the connected iPhone or iPad, signed by Xcode for the app's team (a free Personal Team works). The phone reaches the dev server through its cable.":
        'Ouvre l’app sur l’iPhone ou l’iPad connecté, signée par Xcode pour l’équipe de l’app (une Personal Team gratuite suffit). Le téléphone accède au serveur de développement par son câble.',
    "Writes the app's Xcode project, `dist/<name>-ios/`.": 'Génère le projet Xcode de l’app, `dist/<name>-ios/`.',
    'Installs the app on the attached Android device or emulator and opens it on the dev server.':
        'Installe l’app sur l’appareil ou l’émulateur Android connecté et l’ouvre sur le serveur de développement.',
    "Writes the app's Gradle project and its release `.apk`, and an `.aab` with an upload key.":
        'Génère le projet Gradle de l’app et son `.apk` de production, ainsi qu’un `.aab` si une clé d’importation est configurée.',
    "The template has an npm script for each: `npm run dev`, `npm run build:windows`, `npm run dev:android` and so on. macOS apps build with Xcode's command line tools, iOS apps with Xcode. Linux, Windows and Android apps build in crossbind's Docker images on this machine, under the default runner or `RUNNER=DOCKER_EXEC`; a [remote](/guide/remote-builds/) or local runner cannot build them.":
        'Le modèle propose un script npm pour chaque commande\u00a0: `npm run dev`, `npm run build:windows`, `npm run dev:android`, etc. Les apps macOS se compilent avec les outils en ligne de commande de Xcode, les apps iOS avec Xcode. Les apps Linux, Windows et Android se compilent dans les images Docker de crossbind sur cette machine, avec le runner par défaut ou `RUNNER=DOCKER_EXEC`\u202f; un runner [distant](/guide/remote-builds/) ou local ne peut pas les compiler.',
    "One project can also be a web page. Leave `target.runtimeEnv` out of `crossbind.config.js` and list a WebAssembly build of each dependency: `crossbind app build` then makes the app and the tool's own build, as `vite build`, the web page. `process.env.CROSSBIND_APP_PLATFORM` tells them apart: it is undefined on the web, so the web build leaves out the apps' code.":
        'Un même projet peut aussi être une page web. N’indiquez pas `target.runtimeEnv` dans `crossbind.config.js` et listez un build WebAssembly de chaque dépendance\u00a0: `crossbind app build` crée alors l’app, et le build propre de l’outil, comme `vite build`, la page web. `process.env.CROSSBIND_APP_PLATFORM` permet de les distinguer\u00a0: la variable n’est pas définie sur le Web, si bien que le build web laisse de côté le code des apps.',
    'What the app does for the page': 'Ce que l’app fait pour la page',
    "The page imports the app's own functions from `crossbind/app`, and the app's C++ reaches them by name with `invoke()` from `<crossbind/extension.h>`:":
        'La page importe les fonctions propres à l’app depuis `crossbind/app`, et le C++ de l’app les appelle par leur nom avec `invoke()` de `<crossbind/extension.h>`\u00a0:',
    "**Files:** open and message dialogs everywhere, save dialogs on the desktop, and the app's own data, cache and log folders.":
        '**Fichiers\u00a0:** boîtes de dialogue d’ouverture et de message partout, boîtes de dialogue d’enregistrement sur les plateformes de bureau, et les dossiers de données, de cache et de journaux propres à l’app.',
    "**Where it runs:** `device` tells the page its platform, arch, whether the device is a phone, a tablet or a desktop, and the system's version, as the page starts.":
        '**Où elle s’exécute\u00a0:** `device` indique à la page, dès son démarrage, sa plateforme, son architecture, si l’appareil est un téléphone, une tablette ou un ordinateur, et la version du système.',
    '**The shell:** open a link in the default browser, open a file in its default app where `shell({ openPath })` allows it, show a file in its folder, move one to the trash.':
        '**Le shell\u00a0:** ouvrir un lien dans le navigateur par défaut, ouvrir un fichier dans son app par défaut là où `shell({ openPath })` le permet, afficher un fichier dans son dossier, en placer un dans la corbeille.',
    "**Menus, a tray icon and notifications** on the desktop. Their clicks reach the page as events, and so do the events the app's C++ emits.":
        '**Menus, icône de la zone de notification et notifications** sur les plateformes de bureau. Leurs clics parviennent à la page sous forme d’événements, tout comme les événements qu’émet le C++ de l’app.',
    '**Links and one instance:** `app({ urlSchemes })` opens the app from its own links, and `instance({ single: true })` hands a second launch to the app that runs.':
        '**Liens et instance unique\u00a0:** `app({ urlSchemes })` ouvre l’app depuis ses propres liens, et `instance({ single: true })` confie un second lancement à l’app déjà en cours d’exécution.',
    "**Devices:** the camera, the microphone and the location reach the page through the web's own APIs, once `app({ permissions })` gives the reason for each.":
        '**Périphériques\u00a0:** la caméra, le micro et la localisation sont accessibles à la page via les API standard du Web, une fois que `app({ permissions })` indique la raison de chacun.',
    'The [reference](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) lists which platform has which.':
        'La [référence](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) indique ce que propose chaque plateforme.',
    Extensions: 'Extensions',
    "An extension is a package that gives the page more of the app's functions. `crossbind add <package>` installs one and lists it in `crossbind.config.js`; the app's host builds its native code in.":
        'Une extension est un paquet qui donne à la page davantage de fonctions de l’app. `crossbind add <package>` en installe une et la déclare dans `crossbind.config.js`\u202f; l’hôte de l’app intègre son code natif au build.',
    '[{name}](https://www.npmjs.com/package/{name}): {summary}':
        '[{name}](https://www.npmjs.com/package/{name})\u00a0: {summary}',
    "Every extension carries the npm keyword [crossbind-extension]({search}), crossbind's own as well, and crossbind has not reviewed the ones others publish. `{create} -- my-extension Extension` starts one of your own. [Extensions](/guide/extensions/) shows how to use and write one, and [the catalog]({catalog}) lists crossbind's own.":
        'Chaque extension porte le mot-clé npm [crossbind-extension]({search}), celles de crossbind comprises, et crossbind n’a pas vérifié celles que publient des tiers. `{create} -- my-extension Extension` génère la vôtre. La page [Extensions](/guide/extensions/) montre comment en utiliser et en écrire une, et [le catalogue]({catalog}) liste celles de crossbind.',
    Configuration: 'Configuration',
    'The options of `app()` in `crossbind.config.js` describe the app. Every one is optional:':
        'Les options de `app()` dans `crossbind.config.js` décrivent l’app. Toutes sont facultatives\u00a0:',
    "The name the app shows: its window's title, its menus, the label under its icon.":
        'Le nom qu’affiche l’app\u00a0: le titre de sa fenêtre, ses menus, le libellé sous son icône.',
    'The bundle id on Apple platforms, the application id on Android.':
        'L’identifiant de bundle sur les plateformes Apple, l’ID d’application sur Android.',
    "A square PNG, best at 1024 × 1024, made into each platform's icon.":
        'Un PNG carré, idéalement en 1024 × 1024, transformé en icône pour chaque plateforme.',
    "The first desktop window's size and limits, `resizable`, `fullscreen` and `titleBar` (which lays a macOS page under the title bar's buttons), and every window's `backgroundColor`.":
        'La taille et les limites de la première fenêtre d’une app de bureau, `resizable`, `fullscreen` et `titleBar` (qui place une page macOS sous les boutons de la barre de titre), et le `backgroundColor` de chaque fenêtre.',
    'The category macOS and Linux menus list the app under, and the line its About panel shows.':
        'La catégorie sous laquelle les menus de macOS et de Linux rangent l’app, et la ligne qu’affiche sa fenêtre «\u00a0À propos\u00a0».',
    'The schemes whose links open the app.': 'Les schémas dont les liens ouvrent l’app.',
    'The reason the app gives for the camera, the microphone and the location.':
        'La raison que donne l’app pour accéder à la caméra, au micro et à la localisation.',
    "An extension's options go in its call in `extensions`: `instance({ single: true })` keeps a desktop app to one instance, `shell({ openPath: ['data', 'picked'] })` says where the page's `shell.openPath` may open files, and `updater({ url, publicKey })` where a desktop app finds its updates.":
        "Les options d’une extension vont dans son appel dans `extensions`\u00a0: `instance({ single: true })` limite une app de bureau à une instance, `shell({ openPath: ['data', 'picked'] })` dit où `shell.openPath` de la page peut ouvrir des fichiers, et `updater({ url, publicKey })` où une app de bureau trouve ses mises à jour.",
    'The Apple team that signs an iOS app.': 'L’équipe Apple qui signe une app iOS.',
    Distribute: 'Distribution',
    "`crossbind app build` writes what installs a desktop app beside it, and `crossbind app upload <store>` builds the app and sends it to a store's testers: `app-store` to App Store Connect and TestFlight, `google-play` to a Google Play testing track, and `github` a desktop app's installers and update to a draft GitHub release; `crossbind app release <store>` then puts it out to everyone. `crossbind add @crossbind/extension-<store>` adds a store to the app. Each has its page:":
        '`crossbind app build` écrit à côté d’une app de bureau ce qui l’installe, et `crossbind app upload <store>` compile l’app et l’envoie aux testeurs d’un store\u00a0: `app-store` vers App Store Connect et TestFlight, `google-play` vers une piste de test Google Play, et `github` les installateurs et la mise à jour d’une app de bureau vers un brouillon de release GitHub\u202f; `crossbind app release <store>` la publie ensuite pour tous. `crossbind add @crossbind/extension-<store>` ajoute un store à l’app. Chacun a sa page\u00a0:',
    '[Installers and signing](/guide/installers/): the disk image, Debian package and setup program, and the keys that sign a macOS or Windows app.':
        '[Installateurs et signature](/guide/installers/)\u00a0: l’image disque, le paquet Debian et le programme d’installation, et les clés qui signent une app macOS ou Windows.',
    '[Updates](/guide/updates/): a desktop app that updates itself, with updates only your key signs.':
        '[Mises à jour](/guide/updates/)\u00a0: une app de bureau qui se met à jour elle-même, avec des mises à jour que seule votre clé signe.',
    '[App Store](/guide/app-store/), [Google Play](/guide/google-play/) and [GitHub Releases](/guide/github-releases/): one command each, from your machine or from CI.':
        '[App Store](/guide/app-store/), [Google Play](/guide/google-play/) et [GitHub Releases](/guide/github-releases/)\u00a0: une commande pour chacun, depuis votre machine ou depuis la CI.',
    '[winget and Microsoft Store](/guide/winget-microsoft-store/): both take the Windows setup from a GitHub release.':
        '[winget et Microsoft Store](/guide/winget-microsoft-store/)\u00a0: tous deux prennent le programme d’installation Windows dans une release GitHub.',
    "Each store is a publisher that an [extension](/guide/extensions/) adds; an extension of yours with the same name replaces crossbind's.":
        'Chaque store est un éditeur qu’ajoute une [extension](/guide/extensions/)\u202f; votre propre extension du même nom remplace celle de crossbind.',
    Size: 'Taille',
    "No browser engine ships inside, so an app stays small: see [the sample app's sizes](/guide/performance/#size).":
        'Aucun moteur de navigateur n’est embarqué, si bien qu’une app reste légère\u00a0: consultez [les tailles de l’app d’exemple](/guide/performance/#size).',
    Limits: 'Limites',
    '**Vite** for the page.': '**Vite** pour la page.',
    '**macOS 11, iOS 15.1 and Android 13** or later: iOS on arm64 alone, Android on arm64-v8a and x86_64 with Android System WebView 116 or later.':
        '**macOS 11, iOS 15.1 et Android 13** ou versions ultérieures\u00a0: iOS sur arm64 uniquement, Android sur arm64-v8a et x86_64 avec Android System WebView 116 ou version ultérieure.',
    '**Linux** needs a glibc system with WebKitGTK 4.1, release 2.40 or later. **Windows** needs the WebView2 Runtime, which Windows 11 includes.':
        '**Linux** exige un système glibc avec WebKitGTK 4.1, version 2.40 ou ultérieure. **Windows** exige le WebView2 Runtime, qu’inclut Windows 11.',
    '**Not everything is checked everywhere yet:** signing with a real Developer ID and notarizing, Windows signing with a cloud key service, building on a Windows machine, and several desktop functions on Linux and Windows. The [reference](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#limits) lists what is still unchecked on each platform.':
        '**Tout n’est pas encore vérifié partout\u00a0:** la signature avec un vrai Developer ID et la notarisation, la signature Windows avec un service de clés dans le cloud, le build sur une machine Windows, et plusieurs fonctions de bureau sous Linux et Windows. La [référence](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#limits) liste ce qui reste à vérifier sur chaque plateforme.',
    '[examples/desktop-app](https://github.com/crossbind/crossbind/tree/main/examples/desktop-app) is the template: a page, C++ and a prebuilt library, with a script for every platform. Full reference: [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md).':
        '[examples/desktop-app](https://github.com/crossbind/crossbind/tree/main/examples/desktop-app) est le modèle\u00a0: une page, du C++ et une bibliothèque précompilée, avec un script pour chaque plateforme. Référence complète\u00a0: [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md).',
};
