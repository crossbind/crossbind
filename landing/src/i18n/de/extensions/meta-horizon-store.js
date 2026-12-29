// The meta-horizon-store extension's page, its README (extensions/meta-horizon-store/README.md), in German, keyed by its English.
export default {
    'meta-horizon-store': 'meta-horizon-store',
    'Sends an Android app to a testing channel of the Meta Horizon Store, and puts what the testers have out to everyone.':
        'Sendet eine Android-App an einen Testkanal des Meta Horizon Store und gibt, was die Testgruppe hat, für alle frei.',
    npm: 'npm',
    Source: 'Quelle',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`:":
        'Das installiert sie mit dem Paketmanager der App und listet sie in der `crossbind.config.js` der App:',
    "`appId` is the App ID that Meta's dashboard shows under Development › API. `ageGroup` is `TEENS_AND_ADULTS`, `MIXED_AGES` or `CHILDREN`.":
        '`appId` ist die App ID, die Metas Dashboard unter Development › API zeigt. `ageGroup` ist `TEENS_AND_ADULTS`, `MIXED_AGES` oder `CHILDREN`.',
    Use: 'Verwendung',
    "An upload builds the APK, signs it with the app's release key and puts it on a testing channel: `alpha` unless `--channel` names another. The text in `store/meta-horizon-store/release_notes.txt` goes with it as its release notes. A release copies the newest build of the testing channels to the store, with no build. Invite your own account to the testing channel in the dashboard: Meta shows its builds to members alone, and a release needs to see them.":
        'Ein Upload baut das APK, signiert es mit dem Release-Schlüssel der App und stellt es auf einen Testkanal: `alpha`, sofern `--channel` keinen anderen nennt. Der Text in `store/meta-horizon-store/release_notes.txt` geht als Versionshinweise mit. Eine Freigabe kopiert ohne Build den neuesten Build der Testkanäle in den Store. Lade im Dashboard auch dein eigenes Konto in den Testkanal ein: Meta zeigt dessen Builds nur Mitgliedern, und eine Freigabe muss sie sehen.',
    "A new app goes to Meta's review once you press Submit for Review in the dashboard. After Meta has approved it, a release goes out to everyone at once. The app's page, its pictures and a phased release are set in the dashboard alone. [The guide](/guide/meta-horizon-store/) goes through all of it, from your organization's verification to the review.":
        'Eine neue App geht in Metas Prüfung, sobald du im Dashboard auf Submit for Review klickst. Nachdem Meta sie genehmigt hat, geht eine Freigabe sofort an alle. Die Seite der App, ihre Bilder und eine stufenweise Freigabe werden nur im Dashboard eingestellt. [Die Anleitung](/guide/meta-horizon-store/) führt durch alles, von der Verifizierung deiner Organisation bis zur Prüfung.',
    "An upload runs [Meta's `ovr-platform-util`](https://developers.meta.com/vr/resources/publish-reference-platform-command-line-utility/), from the PATH or from where `crossbind config set OVR_PLATFORM_UTIL` says. On a terminal it asks for your account's token, which the dashboard makes under Account › Account settings, and keeps it in the system keychain. CI sets `CROSSBIND_META_HORIZON_STORE_TOKEN`. Meta's program takes the token on its command line, where other users of the machine can see it while it runs.":
        'Ein Upload führt [Metas `ovr-platform-util`](https://developers.meta.com/vr/resources/publish-reference-platform-command-line-utility/) aus, aus dem PATH oder von dort, wo `crossbind config set OVR_PLATFORM_UTIL` es angibt. Im Terminal fragt er nach dem Token deines Kontos, das das Dashboard unter Account › Account settings erstellt, und bewahrt es im Schlüsselbund des Systems auf. CI setzt `CROSSBIND_META_HORIZON_STORE_TOKEN`. Metas Programm nimmt das Token auf der Befehlszeile entgegen, wo andere Benutzer des Rechners es sehen können, solange es läuft.',
    Platforms: 'Plattformen',
    'An Android app, in a window with [`quest()`](/extensions/quest/) or with a VR scene.':
        'Eine Android-App, in einem Fenster mit [`quest()`](/extensions/quest/) oder mit einer VR-Szene.',
};
