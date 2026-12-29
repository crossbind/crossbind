// The app-store extension's page, its README (extensions/app-store/README.md), in German, keyed by its English.
export default {
    'app-store': 'app-store',
    'Uploads an iOS or a macOS app to App Store Connect, for TestFlight and App Review.':
        'Lädt eine iOS- oder macOS-App zu App Store Connect hoch, für TestFlight und App Review.',
    npm: 'npm',
    Source: 'Quelle',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`:":
        'Das installiert sie mit dem Paketmanager der App und listet sie in der `crossbind.config.js` der App:',
    Use: 'Verwendung',
    "`-p` names the platforms an upload sends: `ios`, `macos`, or `ios,macos` for both. Without `-p` go those `crossbind.config.js` names, where `host` on a Mac is macOS alone. `crossbind store` lists what only Apple's sites take, and `crossbind store app-store --send` sends the listing in `store/app-store` alone, with no build, into the version of `package.json`'s number, through the App Store Connect API key.":
        '`-p` nennt die Plattformen, die ein Upload sendet: `ios`, `macos` oder `ios,macos` für beide. Ohne `-p` sind es die, die `crossbind.config.js` nennt; `host` steht dort auf einem Mac nur für macOS. `crossbind store` listet auf, was nur die Websites von Apple annehmen, und `crossbind store app-store --send` sendet nur den Store-Eintrag aus `store/app-store`, ohne Build, in die Version mit der Nummer aus `package.json`, über den API-Schlüssel für App Store Connect.',
    '**iOS:** the upload builds the app with the next build number, archives it and uploads it to App Store Connect, whose TestFlight hands it to testers.':
        '**iOS:** Der Upload baut die App mit der nächsten Build-Nummer, archiviert sie und lädt sie zu App Store Connect hoch, dessen TestFlight sie an die Testgruppe weitergibt.',
    "**macOS:** the upload builds the app in the App Sandbox, with an updater for the page alone and for macOS 13 or later, and Xcode exports it into the iOS app's record, as a universal purchase. Xcode's account or an Admin key signs the app and its installer package in the cloud, so you make no certificate by hand.":
        '**macOS:** Der Upload baut die App in der App Sandbox, mit einem Updater nur für die Seite und für macOS 13 oder neuer, und Xcode exportiert sie in den Eintrag der iOS-App, als Universal Purchase. Das Konto von Xcode oder ein Admin-Schlüssel signiert die App und ihr Installationspaket in der Cloud, daher erstellst du kein Zertifikat von Hand.',
    "A release hands the version to App Review, with no build, with the newest build of it TestFlight's testers have and the listing in `store/app-store`: its `APP_DESKTOP` screenshots go with the macOS version, the others with the iOS one. `--rollout` releases what App Review approves in phases over 7 days.":
        'Eine Freigabe übergibt die Version ohne Build an App Review, mit ihrem neuesten Build, den die Testgruppe von TestFlight hat, und dem Store-Eintrag aus `store/app-store`: Seine `APP_DESKTOP`-Screenshots gehen mit der macOS-Version, die übrigen mit der iOS-Version. `--rollout` veröffentlicht, was App Review genehmigt, schrittweise über 7 Tage.',
    Platforms: 'Plattformen',
    'An iOS app, built on a Mac with Xcode, and a macOS app, built and uploaded on macOS.':
        'Eine iOS-App, auf einem Mac mit Xcode gebaut, und eine macOS-App, unter macOS gebaut und hochgeladen.',
    '[The guide](/guide/app-store/#needs) has what it needs before the build and how it asks for what is missing, and its [Mac App Store](/guide/app-store/#mac-app-store) section what the App Sandbox changes.':
        '[Der Leitfaden](/guide/app-store/#needs) enthält, was sie vor dem Build braucht und wie sie nach Fehlendem fragt, und sein Abschnitt [Mac App Store](/guide/app-store/#mac-app-store), was die App Sandbox ändert.',
};
