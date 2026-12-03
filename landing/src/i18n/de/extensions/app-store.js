// The app-store extension's page, its README (extensions/app-store/README.md), in German, keyed by its English.
export default {
    'app-store': 'app-store',
    'Uploads an iOS or a macOS app to App Store Connect, for TestFlight and App Review.':
        'Lädt eine iOS- oder macOS-App zu App Store Connect hoch, für TestFlight und App Review.',
    npm: 'npm',
    Source: 'Quelle',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Sie kommt mit `@crossbind/core-app-host`: Es gibt nichts zu installieren oder einzutragen.',
    Use: 'Verwendung',
    "An upload sends the iOS app, then the macOS one; `-p` sends one alone, and `crossbind app upload -p ios` with no store name comes here. `crossbind app store` lists what only Apple's sites take, and `crossbind app store app-store --send` sends the listing in `store/app-store` alone, with no build, into the version of `package.json`'s number, through the App Store Connect API key.":
        'Ein Upload sendet die iOS-App, dann die macOS-App; `-p` sendet eine allein, und `crossbind app upload -p ios` ohne Store-Namen landet hier. `crossbind app store` listet auf, was nur die Websites von Apple annehmen, und `crossbind app store app-store --send` sendet nur den Store-Eintrag aus `store/app-store`, ohne Build, in die Version mit der Nummer aus `package.json`, über den API-Schlüssel für App Store Connect.',
    '**iOS:** the upload builds the app with the next build number, archives it and uploads it to App Store Connect, whose TestFlight hands it to testers.':
        '**iOS:** Der Upload baut die App mit der nächsten Build-Nummer, archiviert sie und lädt sie zu App Store Connect hoch, dessen TestFlight sie an die Testgruppe weitergibt.',
    "**macOS:** the upload builds the app in the App Sandbox, without its updater and for macOS 13 or later, and Xcode exports it into the iOS app's record, as a universal purchase. Xcode's account or an Admin key signs the app and its installer package in the cloud, so you make no certificate by hand.":
        '**macOS:** Der Upload baut die App in der App Sandbox, ohne ihren Updater und für macOS 13 oder neuer, und Xcode exportiert sie in den Eintrag der iOS-App, als Universal Purchase. Das Konto von Xcode oder ein Admin-Schlüssel signiert die App und ihr Installationspaket in der Cloud, daher erstellst du kein Zertifikat von Hand.',
    "A release hands the version to App Review, with no build, with the newest build of it TestFlight's testers have and the listing in `store/app-store`: its `APP_DESKTOP` screenshots go with the macOS version, the others with the iOS one. `--rollout` releases what App Review approves in phases over 7 days.":
        'Eine Freigabe übergibt die Version ohne Build an App Review, mit ihrem neuesten Build, den die Testgruppe von TestFlight hat, und dem Store-Eintrag aus `store/app-store`: Seine `APP_DESKTOP`-Screenshots gehen mit der macOS-Version, die übrigen mit der iOS-Version. `--rollout` veröffentlicht, was App Review genehmigt, schrittweise über 7 Tage.',
    Platforms: 'Plattformen',
    'An iOS app, built on a Mac with Xcode, and a macOS app, built and uploaded on macOS.':
        'Eine iOS-App, auf einem Mac mit Xcode gebaut, und eine macOS-App, unter macOS gebaut und hochgeladen.',
    'Replace or leave out': 'Ersetzen oder weglassen',
    "An extension named `app-store` with a publisher takes its place, and `app: { without: ['app-store'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) says what one gives.":
        "Eine Erweiterung namens `app-store` mit einem Publisher nimmt ihren Platz ein, und `app: { without: ['app-store'] }` in `crossbind.config.js` lässt sie weg. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) sagt, was ein Publisher liefert.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#app-store-connect) has what it needs before the build and how it asks for what is missing, and its [Mac App Store](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#mac-app-store) section what the App Sandbox changes.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#app-store-connect) enthält, was sie vor dem Build braucht und wie sie nach Fehlendem fragt, und sein Abschnitt [Mac App Store](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#mac-app-store), was die App Sandbox ändert.',
};
