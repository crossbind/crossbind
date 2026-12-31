// The guide's "Apps" page (src/guide/pages/apps.js) in German, keyed by its English.
export default {
    Overview: 'Überblick',
    'Build a page into an app for macOS, Linux, Windows, iOS and Android, with or without native code, and with no Node.js and no browser engine inside.':
        'Baue eine Seite zu einer App für macOS, Linux, Windows, iOS und Android, mit oder ohne nativen Code und ohne Node.js oder eigene Browser-Engine.',
    "crossbind builds a page into an app for macOS, Linux, Windows, iOS and Android, with or without native code. The page runs in the system webview; any C++ or Rust it imports runs natively in the app's own process, with no Node.js and no browser engine of its own.":
        'crossbind baut eine Seite zu einer App für macOS, Linux, Windows, iOS und Android, mit oder ohne nativen Code. Die Seite läuft in der Webview des Systems; C++ oder Rust, das sie importiert, läuft nativ im eigenen Prozess der App, ohne Node.js und ohne eigene Browser-Engine.',
    Setup: 'Einrichtung',
    'Start from the template:': 'Beginne mit der Vorlage:',
    'Or, in an existing project, install the app host, list it as `app()` in `extensions` and set the runtime environment to `app`:':
        'Oder installiere in einem bestehenden Projekt den App-Host, liste ihn als `app()` in `extensions` und setze die Laufzeitumgebung auf `app`:',
    "Keep `crossbind()` in the tool’s config. A direct `vite build` builds the website. `crossbind build` first asks the tool for the page, then builds the app. Put a custom command in `page`, for example `page: ['node', 'build.mjs']`. Use separate page and app folders. Your script controls any cleanup before it starts the bundler.":
        "Behalte `crossbind()` in der Konfiguration des Tools. Ein direktes `vite build` baut die Website. `crossbind build` fragt das Tool zuerst nach der Seite und baut dann die App. Lege einen eigenen Befehl in `page` ab, zum Beispiel `page: ['node', 'build.mjs']`. Verwende getrennte Ordner für Seite und App. Dein Skript steuert jedes Aufräumen, bevor es den Bundler startet.",
    "Every call, `new` and property read returns a promise, as in a browser [worker](/guide/threads/). An object lives in the app's process while the page holds its handle, and an error keeps its own fields, such as `code`.":
        'Jeder Aufruf, jedes `new` und jedes Lesen einer Eigenschaft gibt ein Promise zurück, wie in einem [Worker](/guide/threads/) im Browser. Ein Objekt lebt im Prozess der App, solange die Seite sein Handle hält, und ein Fehler behält seine eigenen Felder, etwa `code`.',
    'Develop and build': 'Entwickeln und bauen',
    "Opens this machine's app on the tool's dev server, or on crossbind's own for Rollup, Rolldown and a custom `page` command, which have none. Editing the page reloads it; editing native code rebuilds the app and opens it again. The page's console shows in the terminal.":
        'Öffnet die App dieses Rechners mit dem Entwicklungsserver des Tools oder mit dem eigenen von crossbind für Rollup, Rolldown und einen eigenen `page`-Befehl, die keinen haben. Eine Änderung an der Seite lädt sie neu; eine Änderung am nativen Code baut die App neu und öffnet sie wieder. Die Konsole der Seite erscheint im Terminal.',
    'Writes the app and what installs it: `release/<name>.app` for both Apple silicon and Intel by default, signed ad hoc or with a [Developer ID](/reference/app/installers/#signing-a-macos-app), and its `.dmg` on macOS; a folder, its `.tar.gz` and its `.deb` on Linux.':
        'Schreibt die App und das, was sie installiert: unter macOS standardmäßig `release/<name>.app` für Apple Silicon und Intel, ad hoc oder mit einer [Developer ID](/reference/app/installers/#signing-a-macos-app) signiert, und ihre `.dmg`; unter Linux einen Ordner, sein `.tar.gz` und sein `.deb`.',
    'The Linux app for x64 and arm64, from a Mac too.': 'Die Linux-App für x64 und arm64, auch von einem Mac aus.',
    'The Windows app for x64 and arm64, each with its `.zip` and `-setup.exe`, from a Mac or Linux too.':
        'Die Windows-App für x64 und arm64, jeweils mit ihrem `.zip` und `-setup.exe`, auch von einem Mac oder Linux aus.',
    'Opens the app in the iOS Simulator on the dev server: the one booted, else an iPhone of the newest iOS.':
        'Öffnet die App im iOS-Simulator mit dem Entwicklungsserver: im gestarteten, sonst in einem iPhone mit dem neuesten iOS.',
    "Opens the app on the connected iPhone or iPad, signed by Xcode for the app's team (a free Personal Team works). With several connected, `--device <name>` picks one by its name or UDID. The phone reaches the dev server through its cable, or over the local network when it is paired that way.":
        'Öffnet die App auf dem angeschlossenen iPhone oder iPad, von Xcode für das Team der App signiert (ein kostenloses Personal Team genügt). Sind mehrere angeschlossen, wählt `--device <name>` eines nach Name oder UDID. Das Gerät erreicht den Entwicklungsserver über sein Kabel oder über das lokale Netzwerk, wenn es so gekoppelt ist.',
    "Writes the app's Xcode project, `release/<name>-ios/`.":
        'Schreibt das Xcode-Projekt der App, `release/<name>-ios/`.',
    'Installs the app on the attached Android device or emulator and opens it on the dev server. crossbind starts no emulator: start one, or connect a phone with USB debugging on; with several attached, set `ANDROID_SERIAL`. On an Apple silicon Mac its amd64 build image runs emulated, so the app takes a while to reopen after an edit to native code.':
        'Installiert die App auf dem angeschlossenen Android-Gerät oder Emulator und öffnet sie mit dem Entwicklungsserver. crossbind startet keinen Emulator: Starte einen oder schließe ein Smartphone mit aktiviertem USB-Debugging an; sind mehrere angeschlossen, setze `ANDROID_SERIAL`. Auf einem Mac mit Apple Silicon läuft das amd64-Build-Image emuliert, daher dauert es nach einer Änderung am nativen Code eine Weile, bis die App wieder geöffnet ist.',
    "Writes the app's Gradle project and its release `.apk`, for arm64-v8a and x86_64, and an `.aab` with an upload key.":
        'Schreibt das Gradle-Projekt der App und ihre `.apk` für Releases, für arm64-v8a und x86_64, sowie mit einem Uploadschlüssel eine `.aab`.',
    "Writes the app's package for Android TV, once `androidTV({ banner })` of [the Android TV extension](/reference/config/crossbind-config/#android-tv) is among the extensions.":
        'Schreibt das Paket der App für Android TV, sobald `androidTV({ banner })` aus [der Android TV-Erweiterung](/reference/config/crossbind-config/#android-tv) unter den Erweiterungen steht.',
    "Builds the project that `crossbind build -p ios` or `-p android` wrote and opens the app in the iOS Simulator, on an iPhone or iPad with `-a device`, or on the attached Android device, on its own page with no dev server. The page's console shows in the terminal.":
        'Baut das Projekt, das `crossbind build -p ios` oder `-p android` geschrieben hat, und öffnet die App im iOS-Simulator, mit `-a device` auf einem iPhone oder iPad oder auf dem angeschlossenen Android-Gerät, mit ihrer eigenen Seite und ohne Entwicklungsserver. Die Konsole der Seite erscheint im Terminal.',
    "The template has an npm script for each: `npm run dev`, `npm run build:windows`, `npm run dev:android` and so on. macOS apps build with Xcode's command line tools, iOS apps with Xcode. Linux, Windows and Android apps build in crossbind's Docker images on this machine, under the default runner or `RUNNER=docker-exec`; a [remote](/guide/remote-builds/) or local runner cannot build them.":
        'Die Vorlage hat für jeden ein npm-Skript: `npm run dev`, `npm run build:windows`, `npm run dev:android` und so weiter. macOS-Apps werden mit den Command Line Tools von Xcode gebaut, iOS-Apps mit Xcode. Linux-, Windows- und Android-Apps werden in den Docker-Images von crossbind auf diesem Rechner gebaut, mit dem Standard-Runner oder `RUNNER=docker-exec`; ein [Remote-Runner](/guide/remote-builds/) oder lokaler Runner kann sie nicht bauen.',
    "An Android app reaches the device through this machine's `adb`, which crossbind does not install: `brew install --cask android-platform-tools` on macOS, `sudo apt install adb` on Debian and Ubuntu, or Android Studio's. An app the device already has under another key, such as the one Google Play installed, cannot be updated: crossbind names the `adb uninstall` that removes it, with its data, and leaves running it to you.":
        'Eine Android-App erreicht das Gerät über das `adb` dieses Rechners, das crossbind nicht installiert: `brew install --cask android-platform-tools` unter macOS, `sudo apt install adb` unter Debian und Ubuntu oder das von Android Studio. Eine App, die das Gerät bereits unter einem anderen Schlüssel hat, etwa die von Google Play installierte, lässt sich nicht aktualisieren: crossbind nennt den Befehl `adb uninstall`, der sie samt ihren Daten entfernt, und überlässt es dir, ihn auszuführen.',
    'To ship a website too, use the same entry point with the bundler. Use `vite` to serve the website, `vite build` to build it, and `crossbind app dev` for the native app. Pass tool arguments after `--`, as in `crossbind build -- --mode staging`.':
        'Um zusätzlich eine Website zu veröffentlichen, verwende denselben Einstiegspunkt mit dem Bundler. Nutze `vite`, um die Website lokal auszuliefern, `vite build`, um sie zu bauen, und `crossbind app dev` für die native App. Übergib Tool-Argumente hinter `--`, etwa `crossbind build -- --mode staging`.',
    'What the app does for the page': 'Was die App für die Seite tut',
    "The page imports the app's own functions from `@crossbind/extension-app/page`, and the app's C++ reaches them by name with `invoke()` from `<crossbind/extension.h>`:":
        'Die Seite importiert die eigenen Funktionen der App aus `@crossbind/extension-app/page`, und das C++ der App erreicht sie über den Namen mit `invoke()` aus `<crossbind/extension.h>`:',
    "**Files:** open and message dialogs everywhere, save dialogs on the desktop, the paths of the files dropped on a desktop window, as the event `drop`, and the app's own data, cache and log folders.":
        '**Dateien:** Öffnen- und Meldungsdialoge überall, Speichern-Dialoge auf dem Desktop, die Pfade der auf ein Desktop-Fenster gezogenen Dateien als Ereignis `drop` und die eigenen Daten-, Cache- und Log-Ordner der App.',
    "**Where it runs:** `device` tells the page its platform, arch, whether the device is a phone, a tablet, a TV or a desktop (`device.formFactor`), and the system's version, as the page starts.":
        '**Wo sie läuft:** `device` teilt der Seite beim Start ihre Plattform und Architektur mit, ob das Gerät ein Smartphone, ein Tablet, ein Fernseher oder ein Desktop ist (`device.formFactor`), und die Version des Systems.',
    '**The shell:** open a link in the default browser, open a file in its default app where `shell({ openPath })` allows it, show a file in its folder, move one to the trash.':
        '**Die Shell:** einen Link im Standardbrowser öffnen, eine Datei in ihrer Standard-App öffnen, wo `shell({ openPath })` es erlaubt, eine Datei in ihrem Ordner zeigen, eine in den Papierkorb verschieben.',
    "**Menus, a tray icon and notifications** on the desktop. Their clicks reach the page as events, and so do the events the app's C++ emits.":
        '**Menüs, ein Tray-Symbol und Benachrichtigungen** auf dem Desktop. Ihre Klicks erreichen die Seite als Ereignisse, ebenso die Ereignisse, die das C++ der App auslöst.',
    '**Links and one instance:** `app({ urlSchemes })` opens the app from its own links, and `instance({ single: true })` hands a second launch to the app that runs.':
        '**Links und eine Instanz:** `app({ urlSchemes })` öffnet die App über ihre eigenen Links, und `instance({ single: true })` übergibt einen zweiten Start an die laufende App.',
    "**Devices:** the camera, the microphone and the location reach the page through the web's own APIs, once `app({ permissions })` gives the reason for each.":
        '**Geräte:** Kamera, Mikrofon und Standort erreichen die Seite über die eigenen APIs des Webs, sobald `app({ permissions })` den Grund für jedes nennt.',
    'The [reference](/reference/js/app/#the-app-s-functions) lists which platform has which.':
        'Die [Referenz](/reference/js/app/#the-app-s-functions) listet auf, welche Plattform welche hat.',
    "An extension is a package that gives the page more of the app's functions. `crossbind add <package>` installs one and lists it in `crossbind.config.js`; the app's host builds its native code in.":
        'Eine Erweiterung ist ein Paket, das der Seite weitere Funktionen der App gibt. `crossbind add <package>` installiert eine und trägt sie in `crossbind.config.js` ein; der Host der App kompiliert ihren nativen Code ein.',
    "Every extension carries the npm keyword [crossbind-extension]({search}), crossbind's own as well, and crossbind has not reviewed the ones others publish. `{create} -- my-extension Extension` starts one of your own. [Extensions](/guide/using-extensions/) shows how to use and write one, and [the catalog]({catalog}) lists crossbind's own.":
        'Jede Erweiterung trägt das npm-Schlüsselwort [crossbind-extension]({search}), auch die von crossbind, und crossbind hat die, die andere veröffentlichen, nicht geprüft. `{create} -- my-extension Extension` beginnt eine eigene. [Erweiterungen](/guide/using-extensions/) zeigt, wie du eine nutzt und schreibst, und [der Katalog]({catalog}) listet die von crossbind auf.',
    Configuration: 'Konfiguration',
    'The options of `app()` in `crossbind.config.js` describe the app. Every one is optional:':
        'Die Optionen von `app()` in `crossbind.config.js` beschreiben die App. Jede ist optional:',
    "The name the app shows: its window's title, its menus, the label under its icon.":
        'Der Name, den die App zeigt: der Titel ihres Fensters, ihre Menüs, die Beschriftung unter ihrem Symbol.',
    'The bundle id on Apple platforms, the application id on Android.':
        'Die Bundle-ID auf Apple-Plattformen, die Application ID unter Android.',
    "A square PNG, best at 1024 × 1024, made into each platform's icon.":
        'Ein quadratisches PNG, am besten in 1024 × 1024, aus dem das Symbol jeder Plattform entsteht.',
    "The first desktop window's size and limits, `resizable`, `fullscreen` and `titleBar` (which lays a macOS page under the title bar's buttons), and every window's `backgroundColor`.":
        'Größe und Grenzen des ersten Desktop-Fensters, `resizable`, `fullscreen` und `titleBar` (das eine macOS-Seite unter die Tasten der Titelleiste legt) sowie `backgroundColor` jedes Fensters.',
    'The category macOS and Linux menus list the app under, and the line its About panel shows.':
        'Die Kategorie, unter der die Menüs von macOS und Linux die App auflisten, und die Zeile, die ihr Fenster „Über“ zeigt.',
    'The schemes whose links open the app.': 'Die Schemas, deren Links die App öffnen.',
    'The reason the app gives for the camera, the microphone and the location.':
        'Der Grund, den die App für Kamera, Mikrofon und Standort angibt.',
    'The Apple team that signs an iOS app.': 'Das Apple-Team, das eine iOS-App signiert.',
    "An extension's options go in its call in `extensions`: `instance({ single: true })` keeps a desktop app to one instance, `shell({ openPath: ['data', 'picked'] })` says where the page's `shell.openPath` may open files, and `updater({ url, publicKey })` where a desktop app finds its updates.":
        "Die Optionen einer Erweiterung stehen in ihrem Aufruf in `extensions`: `instance({ single: true })` hält eine Desktop-App bei einer Instanz, `shell({ openPath: ['data', 'picked'] })` sagt, wo `shell.openPath` der Seite Dateien öffnen darf, und `updater({ url, publicKey })`, wo eine Desktop-App ihre Updates findet.",
    Distribute: 'Verteilen',
    "`crossbind build` writes what installs a desktop app beside it, and `crossbind upload <store>` builds the app and sends it to a store's testers: `app-store` to App Store Connect and TestFlight, `google-play` to a Google Play testing track, and `github` a desktop app's installers and update to a draft GitHub release; `crossbind release <store>` then puts it out to everyone. `crossbind add @crossbind/extension-<store>` adds a store to the app. Each has its page:":
        '`crossbind build` schreibt, was eine Desktop-App installiert, neben sie, und `crossbind upload <store>` baut die App und sendet sie an die Tester eines Stores: `app-store` an App Store Connect und TestFlight, `google-play` an einen Google-Play-Test-Track und `github` die Installer und das Update einer Desktop-App an einen GitHub-Release-Entwurf; `crossbind release <store>` gibt sie dann für alle frei. `crossbind add @crossbind/extension-<store>` fügt der App einen Store hinzu. Jeder hat seine Seite:',
    '[Installers and signing](/guide/installers/): the disk image, Debian package and setup program, and the keys that sign a macOS or Windows app.':
        '[Installer und Signierung](/guide/installers/): das Disk-Image, das Debian-Paket und das Setup-Programm sowie die Schlüssel, die eine App für macOS oder Windows signieren.',
    '[Updates](/guide/updates/): a desktop app that updates itself and a store app that updates its page, with updates only your key signs.':
        '[Updates](/guide/updates/): eine Desktop-App, die sich selbst aktualisiert, und eine Store-App, die ihre Seite aktualisiert, mit Updates, die nur dein Schlüssel signiert.',
    '[App Store](/guide/app-store/), [Google Play](/guide/google-play/) and [GitHub Releases](/guide/github-releases/): one command each, from your machine or from CI.':
        '[App Store](/guide/app-store/), [Google Play](/guide/google-play/) und [GitHub Releases](/guide/github-releases/): je ein Befehl, von deinem Rechner oder aus der CI.',
    '[Snap Store](/guide/snap-store/): a Linux app, to its testers and then to everyone.':
        '[Snap Store](/guide/snap-store/): eine Linux-App, zuerst für ihre Testgruppe und dann für alle.',
    "[Meta Horizon Store](/guide/meta-horizon-store/): a Quest app, to a private testing channel and then to Meta's review.":
        '[Meta Horizon Store](/guide/meta-horizon-store/): eine Quest-App, erst auf einen privaten Testkanal, dann in Metas Prüfung.',
    '[winget and Microsoft Store](/guide/winget-microsoft-store/): both take the Windows setup from a GitHub release.':
        '[winget und Microsoft Store](/guide/winget-microsoft-store/): Beide übernehmen das Windows-Setup aus einem GitHub-Release.',
    "Each store is a publisher that an [extension](/guide/using-extensions/) adds; an extension of yours with the same name replaces crossbind's.":
        'Jeder Store ist ein Publisher, den eine [Erweiterung](/guide/using-extensions/) hinzufügt; eine eigene Erweiterung mit demselben Namen ersetzt die von crossbind.',
    Size: 'Größe',
    "No browser engine ships inside, so an app stays small: see [the sample app's sizes](/guide/performance/#size).":
        'Es wird keine Browser-Engine mitgeliefert, daher bleibt eine App klein: siehe [die Größen der Beispiel-App](/guide/performance/#size).',
    Limits: 'Grenzen',
    "**A page from a build tool:** Vite, Rsbuild, Rspack, webpack, Next.js's static export, Rollup, Rolldown, esbuild or Bun. The app carries its page and runs no server, so a page rendered at each request, as Next.js's dynamic routes, cannot be it: make it client-rendered, with its data from an API. To show a deployed site as it is, add `@crossbind/extension-page-navigation`, list the site's origin in `pageNavigation({ load })` and open it with `location.href`; it reaches none of the app's functions, and a store may turn down an app that only shows a website ([Security](/reference/app/security/)).":
        '**Eine Seite aus einem Build-Tool:** Vite, Rsbuild, Rspack, webpack, der statische Export von Next.js, Rollup, Rolldown, esbuild oder Bun. Die App enthält ihre Seite und betreibt keinen Server, daher kann eine bei jeder Anfrage gerenderte Seite, etwa die dynamischen Routen von Next.js, es nicht sein: Rendere sie im Client, mit Daten aus einer API. Um eine bereitgestellte Website so zu zeigen, wie sie ist, füge `@crossbind/extension-page-navigation` hinzu, trage den Ursprung der Website in `pageNavigation({ load })` ein und öffne sie mit `location.href`; sie erreicht keine der Funktionen der App, und ein Store kann eine App ablehnen, die nur eine Website zeigt ([Sicherheit](/reference/app/security/)).',
    '**macOS 11, iOS 15.1 and Android 13** or later: iOS on arm64 alone, Android on arm64-v8a and x86_64 with Android System WebView 116 or later. An Android TV app runs from Android 12 on, on 32-bit armeabi-v7a too.':
        '**macOS 11, iOS 15.1 und Android 13** oder neuer: iOS nur auf arm64, Android auf arm64-v8a und x86_64 mit Android System WebView 116 oder neuer. Eine Android TV-App läuft ab Android 12, auch auf armeabi-v7a mit 32 Bit.',
    '**Linux** needs a glibc system with WebKitGTK 4.1, release 2.40 or later. **Windows** needs the WebView2 Runtime, which Windows 11 includes.':
        '**Linux** braucht ein glibc-System mit WebKitGTK 4.1, Version 2.40 oder neuer. **Windows** braucht die WebView2 Runtime, die Windows 11 enthält.',
    '**Not everything is checked everywhere yet:** signing with a real Developer ID and notarizing, Windows signing with a cloud key service, building on a Windows machine, and several desktop functions on Linux and Windows. The [reference](/reference/app/limits/) lists what is still unchecked on each platform.':
        '**Noch ist nicht alles überall geprüft:** das Signieren mit einer echten Developer ID und das Notarisieren, das Signieren unter Windows mit einem Cloud-Schlüsseldienst, das Bauen auf einem Windows-Rechner und mehrere Desktop-Funktionen unter Linux und Windows. Die [Referenz](/reference/app/limits/) listet auf, was auf jeder Plattform noch ungeprüft ist.',
    '[examples/desktop-app](https://github.com/crossbind/crossbind/tree/main/examples/desktop-app) is the template: a page, C++ and a prebuilt library, with a script for every platform. Full reference: [Identity and window](/reference/app/window/) and the pages after it.':
        '[examples/desktop-app](https://github.com/crossbind/crossbind/tree/main/examples/desktop-app) ist die Vorlage: eine Seite, C++ und eine vorkompilierte Bibliothek, mit einem Skript für jede Plattform. Vollständige Referenz: [Identität und Fenster](/reference/app/window/) und die Seiten danach.',
    Apps: 'Apps',
    Extensions: 'Erweiterungen',
    '[{name}](https://www.npmjs.com/package/{name}): {summary}':
        '[{name}](https://www.npmjs.com/package/{name}): {summary}',
};
