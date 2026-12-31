// The guide's "Apps" page (src/guide/pages/apps.js) in French, keyed by its English.
export default {
    Overview: 'Vue d’ensemble',
    'Build a page into an app for macOS, Linux, Windows, iOS and Android, with or without native code, and with no Node.js and no browser engine inside.':
        'Transformez une page en app pour macOS, Linux, Windows, iOS et Android, avec ou sans code natif, et sans Node.js ni moteur de navigateur embarqué.',
    "crossbind builds a page into an app for macOS, Linux, Windows, iOS and Android, with or without native code. The page runs in the system webview; any C++ or Rust it imports runs natively in the app's own process, with no Node.js and no browser engine of its own.":
        'crossbind transforme une page en app pour macOS, Linux, Windows, iOS et Android, avec ou sans code natif. La page s’exécute dans la webview du système\u202f; le C++ ou le Rust qu’elle importe s’exécute nativement dans le processus même de l’app, sans Node.js et sans moteur de navigateur embarqué.',
    Setup: 'Mise en place',
    'Start from the template:': 'Partez du modèle\u00a0:',
    'Or, in an existing project, install the app host, list it as `app()` in `extensions` and set the runtime environment to `app`:':
        'Ou, dans un projet existant, installez l’hôte de l’app, listez-le comme `app()` dans `extensions` et définissez l’environnement d’exécution sur `app`\u00a0:',
    "Keep `crossbind()` in the tool’s config. A direct `vite build` builds the website. `crossbind build` first asks the tool for the page, then builds the app. Put a custom command in `page`, for example `page: ['node', 'build.mjs']`. Use separate page and app folders. Your script controls any cleanup before it starts the bundler.":
        "Gardez `crossbind()` dans la configuration de l’outil. Un `vite build` direct compile le site web. `crossbind build` demande d’abord la page à l’outil, puis compile l’app. Placez une commande personnalisée dans `page`, par exemple `page: ['node', 'build.mjs']`. Utilisez des dossiers séparés pour la page et l’app. Votre script gère tout nettoyage avant de lancer le bundler.",
    "Every call, `new` and property read returns a promise, as in a browser [worker](/guide/threads/). An object lives in the app's process while the page holds its handle, and an error keeps its own fields, such as `code`.":
        'Chaque appel, chaque `new` et chaque lecture de propriété renvoie une promesse, comme dans un [worker](/guide/threads/) du navigateur. Un objet vit dans le processus de l’app tant que la page détient son handle, et une erreur garde ses propres champs, comme `code`.',
    'Develop and build': 'Développer et compiler',
    "Opens this machine's app on the tool's dev server, or on crossbind's own for Rollup, Rolldown and a custom `page` command, which have none. Editing the page reloads it; editing native code rebuilds the app and opens it again. The page's console shows in the terminal.":
        'Ouvre l’app pour cette machine sur le serveur de développement de l’outil, ou sur celui de crossbind pour Rollup, Rolldown et une commande `page` personnalisée, qui n’en ont pas. Modifier la page la recharge\u202f; modifier le code natif recompile l’app et la rouvre. La console de la page s’affiche dans le terminal.',
    'Writes the app and what installs it: `release/<name>.app` for both Apple silicon and Intel by default, signed ad hoc or with a [Developer ID](/reference/app/installers/#signing-a-macos-app), and its `.dmg` on macOS; a folder, its `.tar.gz` and its `.deb` on Linux.':
        'Génère l’app et de quoi l’installer\u00a0: `release/<name>.app`, par défaut pour Apple silicon et Intel, signée ad hoc ou avec un [Developer ID](/reference/app/installers/#signing-a-macos-app), et son `.dmg` sous macOS\u202f; un dossier, son `.tar.gz` et son `.deb` sous Linux.',
    'The Linux app for x64 and arm64, from a Mac too.': 'L’app Linux pour x64 et arm64, y compris depuis un Mac.',
    'The Windows app for x64 and arm64, each with its `.zip` and `-setup.exe`, from a Mac or Linux too.':
        'L’app Windows pour x64 et arm64, chacune avec son `.zip` et son `-setup.exe`, y compris depuis un Mac ou Linux.',
    'Opens the app in the iOS Simulator on the dev server: the one booted, else an iPhone of the newest iOS.':
        'Ouvre l’app dans le Simulator iOS sur le serveur de développement\u00a0: celui qui est démarré, sinon un iPhone de la version d’iOS la plus récente.',
    "Opens the app on the connected iPhone or iPad, signed by Xcode for the app's team (a free Personal Team works). With several connected, `--device <name>` picks one by its name or UDID. The phone reaches the dev server through its cable, or over the local network when it is paired that way.":
        'Ouvre l’app sur l’iPhone ou l’iPad connecté, signée par Xcode pour l’équipe de l’app (une Personal Team gratuite suffit). Si plusieurs sont connectés, `--device <name>` en choisit un par son nom ou son UDID. Le téléphone accède au serveur de développement par son câble, ou par le réseau local s’il est jumelé ainsi.',
    "Writes the app's Xcode project, `release/<name>-ios/`.": 'Génère le projet Xcode de l’app, `release/<name>-ios/`.',
    'Installs the app on the attached Android device or emulator and opens it on the dev server. crossbind starts no emulator: start one, or connect a phone with USB debugging on; with several attached, set `ANDROID_SERIAL`. On an Apple silicon Mac its amd64 build image runs emulated, so the app takes a while to reopen after an edit to native code.':
        'Installe l’app sur l’appareil ou l’émulateur Android connecté et l’ouvre sur le serveur de développement. crossbind ne démarre aucun émulateur\u00a0: démarrez-en un, ou connectez un téléphone avec le débogage USB activé\u202f; si plusieurs sont connectés, définissez `ANDROID_SERIAL`. Sur un Mac Apple silicon, son image de build amd64 s’exécute en émulation\u00a0: l’app met donc un moment à se rouvrir après une modification du code natif.',
    "Writes the app's Gradle project and its release `.apk`, for arm64-v8a and x86_64, and an `.aab` with an upload key.":
        'Génère le projet Gradle de l’app et son `.apk` de production, pour arm64-v8a et x86_64, ainsi qu’un `.aab` avec une clé d’importation.',
    "Writes the app's package for Android TV, once `androidTV({ banner })` of [the Android TV extension](/reference/config/crossbind-config/#android-tv) is among the extensions.":
        'Génère le paquet de l’app pour Android TV, dès lors que `androidTV({ banner })` de [l’extension Android TV](/reference/config/crossbind-config/#android-tv) figure parmi les extensions.',
    "Builds the project that `crossbind build -p ios` or `-p android` wrote and opens the app in the iOS Simulator, on an iPhone or iPad with `-a device`, or on the attached Android device, on its own page with no dev server. The page's console shows in the terminal.":
        'Compile le projet écrit par `crossbind build -p ios` ou `-p android` et ouvre l’app dans le Simulator iOS, sur un iPhone ou un iPad avec `-a device` ou sur l’appareil Android connecté, avec sa propre page et sans serveur de développement. La console de la page s’affiche dans le terminal.',
    "The template has an npm script for each: `npm run dev`, `npm run build:windows`, `npm run dev:android` and so on. macOS apps build with Xcode's command line tools, iOS apps with Xcode. Linux, Windows and Android apps build in crossbind's Docker images on this machine, under the default runner or `RUNNER=docker-exec`; a [remote](/guide/remote-builds/) or local runner cannot build them.":
        'Le modèle propose un script npm pour chaque commande\u00a0: `npm run dev`, `npm run build:windows`, `npm run dev:android`, etc. Les apps macOS se compilent avec les outils en ligne de commande de Xcode, les apps iOS avec Xcode. Les apps Linux, Windows et Android se compilent dans les images Docker de crossbind sur cette machine, avec le runner par défaut ou `RUNNER=docker-exec`\u202f; un runner [distant](/guide/remote-builds/) ou local ne peut pas les compiler.',
    "An Android app reaches the device through this machine's `adb`, which crossbind does not install: `brew install --cask android-platform-tools` on macOS, `sudo apt install adb` on Debian and Ubuntu, or Android Studio's. An app the device already has under another key, such as the one Google Play installed, cannot be updated: crossbind names the `adb uninstall` that removes it, with its data, and leaves running it to you.":
        'Une app Android atteint l’appareil par l’`adb` de cette machine, que crossbind n’installe pas\u00a0: `brew install --cask android-platform-tools` sous macOS, `sudo apt install adb` sous Debian et Ubuntu, ou celui d’Android Studio. Une app que l’appareil a déjà sous une autre clé, comme celle que Google Play a installée, ne peut pas être mise à jour\u00a0: crossbind indique la commande `adb uninstall` qui la supprime, avec ses données, et vous laisse l’exécuter.',
    'To ship a website too, use the same entry point with the bundler. Use `vite` to serve the website, `vite build` to build it, and `crossbind app dev` for the native app. Pass tool arguments after `--`, as in `crossbind build -- --mode staging`.':
        'Pour publier aussi un site web, utilisez le même point d’entrée avec le bundler. Utilisez `vite` pour servir le site web, `vite build` pour le compiler et `crossbind app dev` pour l’app native. Passez les arguments de l’outil après `--`, comme dans `crossbind build -- --mode staging`.',
    'What the app does for the page': 'Ce que l’app fait pour la page',
    "The page imports the app's own functions from `@crossbind/extension-app/page`, and the app's C++ reaches them by name with `invoke()` from `<crossbind/extension.h>`:":
        'La page importe les fonctions propres à l’app depuis `@crossbind/extension-app/page`, et le C++ de l’app les appelle par leur nom avec `invoke()` de `<crossbind/extension.h>`\u00a0:',
    "**Files:** open and message dialogs everywhere, save dialogs on the desktop, the paths of the files dropped on a desktop window, as the event `drop`, and the app's own data, cache and log folders.":
        '**Fichiers\u00a0:** boîtes de dialogue d’ouverture et de message partout, boîtes de dialogue d’enregistrement sur les plateformes de bureau, les chemins des fichiers déposés sur une fenêtre de bureau, par l’événement `drop`, et les dossiers de données, de cache et de journaux propres à l’app.',
    "**Where it runs:** `device` tells the page its platform, arch, whether the device is a phone, a tablet, a TV or a desktop (`device.formFactor`), and the system's version, as the page starts.":
        '**Où elle s’exécute\u00a0:** `device` indique à la page, dès son démarrage, sa plateforme, son architecture, si l’appareil est un téléphone, une tablette, un téléviseur ou un ordinateur (`device.formFactor`), et la version du système.',
    '**The shell:** open a link in the default browser, open a file in its default app where `shell({ openPath })` allows it, show a file in its folder, move one to the trash.':
        '**Le shell\u00a0:** ouvrir un lien dans le navigateur par défaut, ouvrir un fichier dans son app par défaut là où `shell({ openPath })` le permet, afficher un fichier dans son dossier, en placer un dans la corbeille.',
    "**Menus, a tray icon and notifications** on the desktop. Their clicks reach the page as events, and so do the events the app's C++ emits.":
        '**Menus, icône de la zone de notification et notifications** sur les plateformes de bureau. Leurs clics parviennent à la page sous forme d’événements, tout comme les événements qu’émet le C++ de l’app.',
    '**Links and one instance:** `app({ urlSchemes })` opens the app from its own links, and `instance({ single: true })` hands a second launch to the app that runs.':
        '**Liens et instance unique\u00a0:** `app({ urlSchemes })` ouvre l’app depuis ses propres liens, et `instance({ single: true })` confie un second lancement à l’app déjà en cours d’exécution.',
    "**Devices:** the camera, the microphone and the location reach the page through the web's own APIs, once `app({ permissions })` gives the reason for each.":
        '**Périphériques\u00a0:** la caméra, le micro et la localisation sont accessibles à la page via les API standard du Web, une fois que `app({ permissions })` indique la raison de chacun.',
    'The [reference](/reference/js/app/#the-app-s-functions) lists which platform has which.':
        'La [référence](/reference/js/app/#the-app-s-functions) indique ce que propose chaque plateforme.',
    "An extension is a package that gives the page more of the app's functions. `crossbind add <package>` installs one and lists it in `crossbind.config.js`; the app's host builds its native code in.":
        'Une extension est un paquet qui donne à la page davantage de fonctions de l’app. `crossbind add <package>` en installe une et la déclare dans `crossbind.config.js`\u202f; l’hôte de l’app intègre son code natif au build.',
    "Every extension carries the npm keyword [crossbind-extension]({search}), crossbind's own as well, and crossbind has not reviewed the ones others publish. `{create} -- my-extension Extension` starts one of your own. [Extensions](/guide/using-extensions/) shows how to use and write one, and [the catalog]({catalog}) lists crossbind's own.":
        'Chaque extension porte le mot-clé npm [crossbind-extension]({search}), celles de crossbind comprises, et crossbind n’a pas vérifié celles que publient des tiers. `{create} -- my-extension Extension` génère la vôtre. La page [Extensions](/guide/using-extensions/) montre comment en utiliser et en écrire une, et [le catalogue]({catalog}) liste celles de crossbind.',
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
    'The Apple team that signs an iOS app.': 'L’équipe Apple qui signe une app iOS.',
    "An extension's options go in its call in `extensions`: `instance({ single: true })` keeps a desktop app to one instance, `shell({ openPath: ['data', 'picked'] })` says where the page's `shell.openPath` may open files, and `updater({ url, publicKey })` where a desktop app finds its updates.":
        "Les options d’une extension vont dans son appel dans `extensions`\u00a0: `instance({ single: true })` limite une app de bureau à une instance, `shell({ openPath: ['data', 'picked'] })` dit où `shell.openPath` de la page peut ouvrir des fichiers, et `updater({ url, publicKey })` où une app de bureau trouve ses mises à jour.",
    Distribute: 'Distribution',
    "`crossbind build` writes what installs a desktop app beside it, and `crossbind upload <store>` builds the app and sends it to a store's testers: `app-store` to App Store Connect and TestFlight, `google-play` to a Google Play testing track, and `github` a desktop app's installers and update to a draft GitHub release; `crossbind release <store>` then puts it out to everyone. `crossbind add @crossbind/extension-<store>` adds a store to the app. Each has its page:":
        '`crossbind build` écrit à côté d’une app de bureau ce qui l’installe, et `crossbind upload <store>` compile l’app et l’envoie aux testeurs d’un store\u00a0: `app-store` vers App Store Connect et TestFlight, `google-play` vers une piste de test Google Play, et `github` les installateurs et la mise à jour d’une app de bureau vers un brouillon de release GitHub\u202f; `crossbind release <store>` la publie ensuite pour tous. `crossbind add @crossbind/extension-<store>` ajoute un store à l’app. Chacun a sa page\u00a0:',
    '[Installers and signing](/guide/installers/): the disk image, Debian package and setup program, and the keys that sign a macOS or Windows app.':
        '[Installateurs et signature](/guide/installers/)\u00a0: l’image disque, le paquet Debian et le programme d’installation, et les clés qui signent une app macOS ou Windows.',
    '[Updates](/guide/updates/): a desktop app that updates itself and a store app that updates its page, with updates only your key signs.':
        '[Mises à jour](/guide/updates/)\u00a0: une app de bureau qui se met à jour elle-même et une app de store qui met à jour sa page, avec des mises à jour que seule votre clé signe.',
    '[App Store](/guide/app-store/), [Google Play](/guide/google-play/) and [GitHub Releases](/guide/github-releases/): one command each, from your machine or from CI.':
        '[App Store](/guide/app-store/), [Google Play](/guide/google-play/) et [GitHub Releases](/guide/github-releases/)\u00a0: une commande pour chacun, depuis votre machine ou depuis la CI.',
    '[Snap Store](/guide/snap-store/): a Linux app, to its testers and then to everyone.':
        '[Snap Store](/guide/snap-store/)\u00a0: une app Linux, d’abord pour son groupe de test, puis pour tout le monde.',
    "[Meta Horizon Store](/guide/meta-horizon-store/): a Quest app, to a private testing channel and then to Meta's review.":
        '[Meta Horizon Store](/guide/meta-horizon-store/)\u00a0: une app Quest, sur un canal de test privé, puis à l’examen de Meta.',
    '[winget and Microsoft Store](/guide/winget-microsoft-store/): both take the Windows setup from a GitHub release.':
        '[winget et Microsoft Store](/guide/winget-microsoft-store/)\u00a0: tous deux prennent le programme d’installation Windows dans une release GitHub.',
    "Each store is a publisher that an [extension](/guide/using-extensions/) adds; an extension of yours with the same name replaces crossbind's.":
        'Chaque store est un éditeur qu’ajoute une [extension](/guide/using-extensions/)\u202f; votre propre extension du même nom remplace celle de crossbind.',
    Size: 'Taille',
    "No browser engine ships inside, so an app stays small: see [the sample app's sizes](/guide/performance/#size).":
        'Aucun moteur de navigateur n’est embarqué, si bien qu’une app reste légère\u00a0: consultez [les tailles de l’app d’exemple](/guide/performance/#size).',
    Limits: 'Limites',
    "**A page from a build tool:** Vite, Rsbuild, Rspack, webpack, Next.js's static export, Rollup, Rolldown, esbuild or Bun. The app carries its page and runs no server, so a page rendered at each request, as Next.js's dynamic routes, cannot be it: make it client-rendered, with its data from an API. To show a deployed site as it is, add `@crossbind/extension-page-navigation`, list the site's origin in `pageNavigation({ load })` and open it with `location.href`; it reaches none of the app's functions, and a store may turn down an app that only shows a website ([Security](/reference/app/security/)).":
        '**Une page issue d’un outil de build\u00a0:** Vite, Rsbuild, Rspack, webpack, l’export statique de Next.js, Rollup, Rolldown, esbuild ou Bun. L’app embarque sa page et n’exécute aucun serveur\u00a0: une page rendue à chaque requête, comme les routes dynamiques de Next.js, ne peut donc pas en être une\u202f; rendez-la côté client, avec ses données issues d’une API. Pour afficher tel quel un site déployé, ajoutez `@crossbind/extension-page-navigation`, listez l’origine du site dans `pageNavigation({ load })` et ouvrez-le avec `location.href`\u202f; il n’atteint aucune fonction de l’app, et un store peut refuser une app qui ne fait qu’afficher un site web ([Sécurité](/reference/app/security/)).',
    '**macOS 11, iOS 15.1 and Android 13** or later: iOS on arm64 alone, Android on arm64-v8a and x86_64 with Android System WebView 116 or later. An Android TV app runs from Android 12 on, on 32-bit armeabi-v7a too.':
        '**macOS 11, iOS 15.1 et Android 13** ou versions ultérieures\u00a0: iOS sur arm64 uniquement, Android sur arm64-v8a et x86_64 avec Android System WebView 116 ou version ultérieure. Une app Android TV fonctionne à partir d’Android 12, y compris sur armeabi-v7a en 32 bits.',
    '**Linux** needs a glibc system with WebKitGTK 4.1, release 2.40 or later. **Windows** needs the WebView2 Runtime, which Windows 11 includes.':
        '**Linux** exige un système glibc avec WebKitGTK 4.1, version 2.40 ou ultérieure. **Windows** exige le WebView2 Runtime, qu’inclut Windows 11.',
    '**Not everything is checked everywhere yet:** signing with a real Developer ID and notarizing, Windows signing with a cloud key service, building on a Windows machine, and several desktop functions on Linux and Windows. The [reference](/reference/app/limits/) lists what is still unchecked on each platform.':
        '**Tout n’est pas encore vérifié partout\u00a0:** la signature avec un vrai Developer ID et la notarisation, la signature Windows avec un service de clés dans le cloud, le build sur une machine Windows, et plusieurs fonctions de bureau sous Linux et Windows. La [référence](/reference/app/limits/) liste ce qui reste à vérifier sur chaque plateforme.',
    '[examples/desktop-app](https://github.com/crossbind/crossbind/tree/main/examples/desktop-app) is the template: a page, C++ and a prebuilt library, with a script for every platform. Full reference: [Identity and window](/reference/app/window/) and the pages after it.':
        '[examples/desktop-app](https://github.com/crossbind/crossbind/tree/main/examples/desktop-app) est le modèle\u00a0: une page, du C++ et une bibliothèque précompilée, avec un script pour chaque plateforme. Référence complète\u00a0: [Identité et fenêtre](/reference/app/window/) et les pages qui suivent.',
    Apps: 'Apps',
    Extensions: 'Extensions',
    '[{name}](https://www.npmjs.com/package/{name}): {summary}':
        '[{name}](https://www.npmjs.com/package/{name})\u00a0: {summary}',
};
