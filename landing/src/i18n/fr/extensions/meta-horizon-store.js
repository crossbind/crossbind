// The meta-horizon-store extension's page, its README (extensions/meta-horizon-store/README.md), in French, keyed by its English.
export default {
    'meta-horizon-store': 'meta-horizon-store',
    'Sends an Android app to a testing channel of the Meta Horizon Store, and puts what the testers have out to everyone.':
        'Envoie une app Android sur un canal de test du Meta Horizon Store et met à la disposition de tout le monde ce dont dispose le groupe de test.',
    npm: 'npm',
    Source: 'Code source',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`:":
        'Cela l’installe avec le gestionnaire de paquets de l’app et la liste dans le `crossbind.config.js` de l’app\u00a0:',
    "`appId` is the App ID that Meta's dashboard shows under Development › API. `ageGroup` is `TEENS_AND_ADULTS`, `MIXED_AGES` or `CHILDREN`.":
        '`appId` est l’App ID que le tableau de bord de Meta affiche sous Development › API. `ageGroup` vaut `TEENS_AND_ADULTS`, `MIXED_AGES` ou `CHILDREN`.',
    Use: 'Utilisation',
    "An upload builds the APK, signs it with the app's release key and puts it on a testing channel: `alpha` unless `--channel` names another. The text in `store/meta-horizon-store/release_notes.txt` goes with it as its release notes. A release copies the newest build of the testing channels to the store, with no build. Invite your own account to the testing channel in the dashboard: Meta shows its builds to members alone, and a release needs to see them.":
        'Un envoi compile l’APK, le signe avec la clé de publication de l’app et le place sur un canal de test\u00a0: `alpha`, sauf si `--channel` en nomme un autre. Le texte de `store/meta-horizon-store/release_notes.txt` l’accompagne comme notes de version. Une publication copie sur le store, sans build, le build le plus récent des canaux de test. Invitez aussi votre propre compte sur le canal de test dans le tableau de bord\u00a0: Meta ne montre ses builds qu’aux membres, et une publication doit les voir.',
    "A new app goes to Meta's review once you press Submit for Review in the dashboard. After Meta has approved it, a release goes out to everyone at once. The app's page, its pictures and a phased release are set in the dashboard alone. [The guide](/guide/meta-horizon-store/) goes through all of it, from your organization's verification to the review.":
        'Une nouvelle app passe à l’examen de Meta lorsque vous cliquez sur Submit for Review dans le tableau de bord. Une fois l’app approuvée par Meta, une publication parvient à tout le monde en même temps. La page de l’app, ses images et un déploiement par étapes se règlent uniquement dans le tableau de bord. [Le guide](/guide/meta-horizon-store/) parcourt le tout, de la vérification de votre organisation à l’examen.',
    "An upload runs [Meta's `ovr-platform-util`](https://developers.meta.com/vr/resources/publish-reference-platform-command-line-utility/), from the PATH or from where `crossbind config set OVR_PLATFORM_UTIL` says. On a terminal it asks for your account's token, which the dashboard makes under Account › Account settings, and keeps it in the system keychain. CI sets `CROSSBIND_META_HORIZON_STORE_TOKEN`. Meta's program takes the token on its command line, where other users of the machine can see it while it runs.":
        'Un envoi exécute [`ovr-platform-util` de Meta](https://developers.meta.com/vr/resources/publish-reference-platform-command-line-utility/), depuis le PATH ou depuis l’emplacement qu’indique `crossbind config set OVR_PLATFORM_UTIL`. Dans un terminal, il demande le jeton de votre compte, que le tableau de bord crée sous Account › Account settings, et le conserve dans le trousseau du système. La CI définit `CROSSBIND_META_HORIZON_STORE_TOKEN`. Le programme de Meta reçoit le jeton sur sa ligne de commande, où les autres utilisateurs de la machine peuvent le voir pendant son exécution.',
    Platforms: 'Plateformes',
    'An Android app, in a window with [`quest()`](/extensions/quest/) or with a VR scene.':
        'Une app Android, dans une fenêtre avec [`quest()`](/extensions/quest/) ou avec une scène VR.',
};
