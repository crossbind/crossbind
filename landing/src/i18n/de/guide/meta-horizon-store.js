// The guide's "Meta Horizon Store" page (src/guide/pages/meta-horizon-store.js) in German, keyed by its English.
export default {
    'Meta Horizon Store': 'Meta Horizon Store',
    "Release a Quest app in the Meta Horizon Store, from your organization's verification and a private testing channel to Meta's review.":
        'Eine Quest-App im Meta Horizon Store veröffentlichen: von der Verifizierung deiner Organisation über einen privaten Testkanal bis zu Metas Prüfung.',
    "`crossbind upload meta-horizon-store -p android` builds the app's APK and puts it on a private testing channel of the Meta Horizon Store. `crossbind release meta-horizon-store -p android` copies the tested build to the store's own channel, with no build. Meta reviews a new app before it goes out to everyone.":
        '`crossbind upload meta-horizon-store -p android` baut das APK der App und stellt es auf einen privaten Testkanal des Meta Horizon Store. `crossbind release meta-horizon-store -p android` kopiert den getesteten Build ohne neuen Build auf den eigenen Kanal des Stores. Meta prüft eine neue App, bevor sie an alle geht.',
    'What it needs': 'Voraussetzungen',
    "The store's extension: `crossbind add @crossbind/extension-meta-horizon-store` installs and lists it. An app in a window also takes [`quest()`](/guide/virtual-reality/#quest).":
        'Die Erweiterung des Stores: `crossbind add @crossbind/extension-meta-horizon-store` installiert sie und trägt sie ein. Eine App im Fenster braucht außerdem [`quest()`](/guide/virtual-reality/#quest).',
    "An app in [Meta's dashboard](https://developers.meta.com/vr/manage/). Its App ID is under **Development › API**.":
        'Eine App in [Metas Dashboard](https://developers.meta.com/vr/manage/). Ihre App ID steht unter **Development › API**.',
    "[Meta's `ovr-platform-util`](https://developers.meta.com/vr/resources/publish-reference-platform-command-line-utility/), the program that sends the build.":
        '[Metas `ovr-platform-util`](https://developers.meta.com/vr/resources/publish-reference-platform-command-line-utility/), das Programm, das den Build sendet.',
    'A [release key](/guide/google-play/#upload-key). Keep a copy of it and its password: Meta takes each update [signed with the key of the first build](https://developers.meta.com/vr/resources/publish-mobile-app-signing/) alone.':
        'Ein [Release-Schlüssel](/guide/google-play/#upload-key). Bewahre eine Kopie davon und von seinem Passwort auf: Meta nimmt jedes Update nur [mit dem Schlüssel des ersten Builds signiert](https://developers.meta.com/vr/resources/publish-mobile-app-signing/) an.',
    '`ageGroup` says who the app is for: `TEENS_AND_ADULTS`, `MIXED_AGES` or `CHILDREN`. Unless the program is on the `PATH`, say where it is:':
        '`ageGroup` sagt, für wen die App ist: `TEENS_AND_ADULTS`, `MIXED_AGES` oder `CHILDREN`. Liegt das Programm nicht im `PATH`, gib an, wo es ist:',
    '`crossbind store meta-horizon-store` lists what is left to do at any time, with what each channel has now.':
        '`crossbind store meta-horizon-store` listet jederzeit auf, was noch zu tun ist, zusammen mit dem, was jeder Kanal gerade hat.',
    'Verifying your organization': 'Deine Organisation verifizieren',
    "Meta publishes no app of [an organization it has not verified](https://developers.meta.com/vr/resources/publish-organization-verification/), so start with this. If you have no registered business, answer **No / I'm not sure** when the dashboard asks. [Admin verification](https://developers.meta.com/vr/resources/publish-organization-verification-admin/) then checks your own photo ID:":
        "Meta veröffentlicht keine App [einer nicht verifizierten Organisation](https://developers.meta.com/vr/resources/publish-organization-verification/), fang also damit an. Hast du kein eingetragenes Unternehmen, antworte auf die Frage des Dashboards mit **No / I'm not sure**. Die [Verifizierung als Admin](https://developers.meta.com/vr/resources/publish-organization-verification-admin/) prüft dann deinen eigenen Lichtbildausweis:",
    'The name and the date of birth of your Meta account have to match the ID. Correct them first: the date can change four times in all, a week apart.':
        'Name und Geburtsdatum deines Meta-Kontos müssen mit dem Ausweis übereinstimmen. Berichtige sie zuerst: Das Datum lässt sich insgesamt viermal ändern, jeweils mit einer Woche Abstand.',
    "Have the ID itself at hand, a passport, a driver's license or an identity card, and a phone with a camera.":
        'Halte den Ausweis selbst bereit, also Reisepass, Führerschein oder Personalausweis, dazu ein Smartphone mit Kamera.',
    'The token': 'Das Token',
    "Meta takes builds with your account's token. Make one in the dashboard under **Account › Account settings › Get Oculus platform utility token**. The first upload in a terminal asks for it, and the system keychain keeps it; `crossbind config delete META_HORIZON_STORE_TOKEN` removes it. Meta's program takes the token on its command line, where other users of the machine can see it while it runs.":
        'Meta nimmt Builds mit dem Token deines Kontos an. Erstelle eines im Dashboard unter **Account › Account settings › Get Oculus platform utility token**. Der erste Upload im Terminal fragt danach, und der Schlüsselbund des Systems bewahrt es auf; `crossbind config delete META_HORIZON_STORE_TOKEN` entfernt es. Metas Programm nimmt das Token auf der Befehlszeile entgegen, wo andere Benutzer des Rechners es sehen können, solange es läuft.',
    'Testing on a headset': 'Auf einem Headset testen',
    'The testing channel an upload puts the build on: `alpha`, `beta`, `rc` or one of your own.':
        'Der Testkanal, auf den ein Upload den Build stellt: `alpha`, `beta`, `rc` oder ein eigener.',
    'The text of `store/meta-horizon-store/release_notes.txt` goes with the build as its release notes. Then:':
        'Der Text in `store/meta-horizon-store/release_notes.txt` geht als Versionshinweise mit dem Build mit. Danach:',
    'Under **Release Channels** in the dashboard, invite your testers by email. Invite your own account too, and accept the invitation: Meta lists a channel to its members alone, even where you own the app, and a release needs to see its builds.':
        'Lade im Dashboard unter **Release Channels** deine Testgruppe per E-Mail ein. Lade auch dein eigenes Konto ein und nimm die Einladung an: Meta zeigt einen Kanal nur seinen Mitgliedern, selbst wenn dir die App gehört, und eine Freigabe muss seine Builds sehen.',
    "Wait until Meta has checked the build. Its results are on the build's page in the dashboard.":
        'Warte, bis Meta den Build geprüft hat. Die Ergebnisse stehen im Dashboard auf der Seite des Builds.',
    'Remove the app from the headset if `crossbind app open` put it there. That build has another key, so the one from the store does not install over it. Its data goes with it.':
        'Entferne die App vom Headset, falls `crossbind app open` sie dort installiert hat. Dieser Build hat einen anderen Schlüssel, deshalb lässt sich der aus dem Store nicht darüber installieren. Die Daten der App gehen dabei verloren.',
    'Install the app from the store with the invited account, and try all of it, with the controllers and with your hands.':
        'Installiere die App mit dem eingeladenen Konto aus dem Store und probiere alles aus, mit den Controllern und mit den Händen.',
    "The app's page": 'Die Seite der App',
    "Meta takes the page in its dashboard alone, under the app's submission, so crossbind sends none of it. The name takes 40 characters, the short description 500 and the long one 1500. Prepare these pictures as PNG ([Meta's rules](https://developers.meta.com/vr/resources/asset-guidelines/)):":
        'Meta nimmt die Seite nur im eigenen Dashboard an, in der Einreichung der App; crossbind sendet nichts davon. Der Name darf 40 Zeichen haben, die kurze Beschreibung 500 und die lange 1500. Bereite diese Bilder als PNG vor ([Metas Regeln](https://developers.meta.com/vr/resources/asset-guidelines/)):',
    'Store image': 'Store-Bild',
    Pixels: 'Pixel',
    'Hero cover': 'Hero-Cover',
    '3000 × 900': '3000 × 900',
    'Landscape cover': 'Cover im Querformat',
    '2560 × 1440': '2560 × 1440',
    'Square cover': 'Quadratisches Cover',
    '1440 × 1440': '1440 × 1440',
    'Portrait cover': 'Cover im Hochformat',
    '1008 × 1440': '1008 × 1440',
    Icon: 'Icon',
    '512 × 512': '512 × 512',
    'Logo, transparent': 'Logo, transparent',
    'at most 9000 × 1440': 'höchstens 9000 × 1440',
    'Five screenshots': 'Fünf Screenshots',
    "The covers carry the app's title, away from the edges. The screenshots show five different scenes of the app as it is, with no text or frame added. Two more parts of the submission:":
        'Die Cover tragen den Titel der App, mit Abstand zu den Rändern. Die Screenshots zeigen fünf verschiedene Szenen der App, wie sie ist, ohne zusätzlichen Text oder Rahmen. Zwei weitere Teile der Einreichung:',
    "**Age rating**: An app that another store has rated can [use the same IARC certificate](https://developers.meta.com/vr/policy/app-policies/), if its content and features are the same. Play Console shows its number under **App content › Content rating**. Without one, the dashboard opens IARC's questionnaire, which is free.":
        '**Altersfreigabe**: Eine App, die ein anderer Store schon eingestuft hat, kann [dasselbe IARC-Zertifikat verwenden](https://developers.meta.com/vr/policy/app-policies/), wenn Inhalt und Funktionen gleich sind. Die Play Console zeigt seine Nummer unter **App content › Content rating**. Ohne Zertifikat öffnet das Dashboard den kostenlosen Fragebogen der IARC.',
    "**Data use**: Only an app that takes user data through Meta's Platform SDK needs a [Data Use Checkup](https://developers.meta.com/vr/resources/publish-data-use/).":
        '**Datennutzung**: Nur eine App, die über Metas Platform SDK Nutzerdaten bezieht, braucht einen [Data Use Checkup](https://developers.meta.com/vr/resources/publish-data-use/).',
    "Meta's review": 'Metas Prüfung',
    '**Submit for Review** stays off until the Production channel has a build. Copy the one your testers have there:':
        '**Submit for Review** bleibt gesperrt, bis der Kanal Production einen Build hat. Kopiere den Build deiner Testgruppe dorthin:',
    'For a new app, [nothing goes out yet](https://developers.meta.com/vr/resources/publish-release-channels/). Fill in the rest of the submission first:':
        'Bei einer neuen App [geht damit noch nichts hinaus](https://developers.meta.com/vr/resources/publish-release-channels/). Fülle zuerst den Rest der Einreichung aus:',
    'Why the app needs each permission the dashboard lists, such as the camera, the microphone or the location. Name the feature that uses it.':
        'Wozu die App jede Berechtigung braucht, die das Dashboard auflistet, etwa Kamera, Mikrofon oder Standort. Nenne die Funktion, die sie verwendet.',
    'Whether the app shows ads.': 'Ob die App Werbung zeigt.',
    'For an app with a sign-in, a test account with something in it to look at. Make one for the review alone, as the reviewer may delete it.':
        'Für eine App mit Anmeldung ein Testkonto, in dem es etwas zu sehen gibt. Lege es nur für die Prüfung an, denn wer die App prüft, löscht es vielleicht.',
    "A contact address you read: Meta's questions go there.":
        'Eine Kontaktadresse, die du liest: Dorthin gehen Metas Fragen.',
    'Then press **Submit for Review**, [at least two weeks](https://developers.meta.com/vr/resources/publish-submit/) before the day the app is to be out. You set the release date once Meta has approved the app.':
        'Klicke dann auf **Submit for Review**, [mindestens zwei Wochen](https://developers.meta.com/vr/resources/publish-submit/) vor dem Tag, an dem die App erscheinen soll. Das Erscheinungsdatum legst du fest, sobald Meta die App genehmigt hat.',
    Updates: 'Updates',
    'Once Meta has approved the app, `crossbind release meta-horizon-store` gives the newest tested build to everyone at once. To start with a share of the users, set up a [phased release](https://developers.meta.com/vr/resources/publish-phased-releases/) in the dashboard: the command takes no `--rollout`.':
        'Sobald Meta die App genehmigt hat, gibt `crossbind release meta-horizon-store` den neuesten getesteten Build an alle auf einmal. Um mit einem Teil der Nutzer zu beginnen, richte im Dashboard eine [stufenweise Freigabe](https://developers.meta.com/vr/resources/publish-phased-releases/) ein: Der Befehl nimmt kein `--rollout`.',
    'From CI': 'Aus der CI',
    "CI asks nothing, so it takes the token from `CROSSBIND_META_HORIZON_STORE_TOKEN`, a secret. Meta's program has to be on the `PATH` there. The release key goes in as it does for [Google Play](/guide/google-play/#ci). Meta calls its Linux program experimental.":
        'Die CI fragt nichts, deshalb nimmt sie das Token aus `CROSSBIND_META_HORIZON_STORE_TOKEN`, einem Secret. Metas Programm muss dort im `PATH` liegen. Der Release-Schlüssel kommt wie bei [Google Play](/guide/google-play/#ci) hinein. Meta nennt sein Linux-Programm experimentell.',
    'The [meta-horizon-store](/extensions/meta-horizon-store/) extension is this publisher; an extension of yours with that name replaces it ([Extensions](/guide/using-extensions/#replace)). Full reference: [Stores](/reference/app/stores/).':
        'Die Erweiterung [meta-horizon-store](/extensions/meta-horizon-store/) ist dieser Publisher; eine eigene Erweiterung mit diesem Namen ersetzt sie ([Erweiterungen](/guide/using-extensions/#replace)). Vollständige Referenz: [Stores](/reference/app/stores/).',
};
