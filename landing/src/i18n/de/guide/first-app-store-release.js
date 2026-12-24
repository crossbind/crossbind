// The guide's "Your first App Store release" page (src/guide/pages/first-app-store-release.js) in German, keyed by its
// English.
export default {
    'Your first App Store release': 'Dein erster App-Store-Release',
    'Take a new iOS or macOS app from its first upload to App Review: what to decide first, what crossbind sends, what you answer yourself and what a reviewer needs.':
        'Bring eine neue iOS- oder macOS-App vom ersten Upload bis zu App Review: was du zuerst entscheidest, was crossbind sendet, was du selbst beantwortest und was für die Prüfung nötig ist.',
    'A first release has steps no later one has, and some of them only you can do, in App Store Connect. This page puts them in order. The [App Store](/guide/app-store/) page has each command, file and limit.':
        'Ein erster Release hat Schritte, die kein späterer mehr hat, und einige davon kannst nur du erledigen, in App Store Connect. Diese Seite bringt sie in die richtige Reihenfolge. Alle Befehle, Dateien und Grenzwerte stehen auf der Seite [App Store](/guide/app-store/).',
    Step: 'Schritt',
    'Who does it': 'Wer ihn erledigt',
    '[Decide what stays](#decide): the app ID and the name':
        '[Entscheiden, was bleibt](#decide): die App-ID und der Name',
    You: 'Du',
    '[Upload a build](#upload) and create the app in App Store Connect':
        '[Einen Build hochladen](#upload) und die App in App Store Connect anlegen',
    'crossbind uploads, you fill in one form': 'crossbind lädt hoch, du füllst ein Formular aus',
    '[Write the store page](#store-page)': '[Den Store-Eintrag schreiben](#store-page)',
    'You write files, crossbind sends them': 'Du schreibst Dateien, crossbind sendet sie',
    "[Answer App Store Connect's questions](#questions): price, privacy, rights":
        '[Die Fragen von App Store Connect beantworten](#questions): Preis, Datenschutz, Rechte',
    'You, on its site': 'Du, auf der Website von Apple',
    '[Prepare App Review](#review): a demo account, notes, a recording':
        '[App Review vorbereiten](#review): ein Demokonto, Notizen, eine Aufnahme',
    '[Try the TestFlight build](#try) as the reviewer will':
        '[Den TestFlight-Build ausprobieren](#try), wie es bei der Prüfung geschieht',
    'You, on a real device': 'Du, auf einem echten Gerät',
    '[Submit](#submit)': '[Einreichen](#submit)',
    'crossbind, when you run the command': 'crossbind, sobald du den Befehl ausführst',
    'Decide what stays': 'Entscheiden, was bleibt',
    '**The app ID**, `app({ id })`. App Store Connect keeps it for good. Sign in with Apple and the links that open your app are tied to it too, so settle it before you set those up. Use a domain you own, reversed: `com.example.myapp`.':
        '**Die App-ID**, `app({ id })`. App Store Connect behält sie für immer. Auch Sign in with Apple und die Links, die deine App öffnen, hängen an ihr. Lege sie also fest, bevor du beides einrichtest. Nimm eine Domain, die dir gehört, in umgekehrter Reihenfolge: `com.example.myapp`.',
    '**The name in the store**, at most 30 characters. No other app may have it in the same language.':
        '**Der Name im Store**, höchstens 30 Zeichen. Keine andere App darf ihn in derselben Sprache tragen.',
    '**The name under the icon**, `app({ name })`. iOS shortens one that does not fit, and may drop its space. Look at it on a phone.':
        '**Der Name unter dem Symbol**, `app({ name })`. iOS kürzt einen Namen, der nicht passt, und lässt dabei womöglich das Leerzeichen weg. Sieh ihn dir auf einem Smartphone an.',
    'Then check the app against the [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/). Start with these four:':
        'Vergleiche die App dann mit den [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/). Fang mit diesen vier Punkten an:',
    'The app is finished: no demo, no beta, no placeholder text, no dead link (2.1, 2.2).':
        'Die App ist fertig: keine Demo, keine Beta, kein Platzhaltertext, kein toter Link (2.1, 2.2).',
    'An app that lets people create an account lets them delete it too, inside the app (5.1.1).':
        'Eine App, in der man ein Konto anlegen kann, lässt es auch in der App löschen (5.1.1).',
    "An app that signs people in with Google or another company's account also offers a login that lets them hide their email address, such as Sign in with Apple (4.8).":
        'Eine App, bei der man sich mit einem Konto von Google oder einem anderen Unternehmen anmeldet, bietet auch eine Anmeldung an, bei der die eigene E-Mail-Adresse verborgen bleiben kann, etwa Sign in with Apple (4.8).',
    'The privacy policy is linked in the app as well as on its store page (5.1.1).':
        'Die Datenschutzerklärung ist in der App ebenso verlinkt wie im Store-Eintrag (5.1.1).',
    'Upload a build and create the app': 'Einen Build hochladen und die App anlegen',
    'Upload first, as the upload registers the app ID with Apple, and the form for a new app lists only registered ones:':
        'Lade zuerst hoch, denn der Upload registriert die App-ID bei Apple, und das Formular für eine neue App zeigt nur registrierte an:',
    'Run it in a terminal. It stops at the missing app and opens App Store Connect. Choose **Apps › + › New App**, tick iOS, and macOS if the app goes there too, and pick your app ID as the bundle ID. The SKU is a name for your own records, which nobody else sees: the app ID will do. Then press Enter in the terminal, and the upload goes on without building again.':
        'Führe den Befehl in einem Terminal aus. Er hält an, weil die App fehlt, und öffnet App Store Connect. Wähle **Apps › + › New App**, hake iOS an, und macOS, falls die App auch dort erscheint, und nimm deine App-ID als Bundle-ID. Die SKU ist ein Name für deine eigenen Unterlagen, den sonst niemand sieht: Die App-ID genügt. Drücke dann im Terminal die Eingabetaste, und der Upload geht weiter, ohne neu zu bauen.',
    'Write the store page': 'Den Store-Eintrag schreiben',
    'The page is a folder of files in your project, `store/app-store` ([its files](/guide/app-store/#listing)). A first release needs a description, keywords, a support address, a privacy policy address, a category, the age rating, a copyright line and screenshots.':
        'Der Store-Eintrag ist ein Ordner mit Dateien in deinem Projekt, `store/app-store` ([seine Dateien](/guide/app-store/#listing)). Ein erster Release braucht eine Beschreibung, Schlüsselwörter, eine Support-Adresse, die Adresse der Datenschutzerklärung, eine Kategorie, die Altersfreigabe, eine Copyright-Zeile und Screenshots.',
    "**Screenshots**: one set for the large iPhone (`APP_IPHONE_67`), one for the 13-inch iPad (`APP_IPAD_PRO_3GEN_129`) and one for the Mac (`APP_DESKTOP`). App Store Connect scales the iPhone's down for smaller ones: their tabs show the pictures faded, with 0 of 10, and that is fine. Show the app in use.":
        '**Screenshots**: ein Satz für das große iPhone (`APP_IPHONE_67`), einer für das 13-Zoll-iPad (`APP_IPAD_PRO_3GEN_129`) und einer für den Mac (`APP_DESKTOP`). App Store Connect verkleinert den Satz des iPhones für kleinere Modelle: Deren Tabs zeigen die Bilder blass und mit 0 of 10, und das ist in Ordnung. Zeig die App im Einsatz.',
    '**Copyright**: the year and the person or company that owns the app, as `2026 Example Ltd.` Apple adds the © sign.':
        '**Copyright**: das Jahr und die Person oder das Unternehmen, der die App gehört, etwa `2026 Example Ltd.` Das ©-Zeichen ergänzt Apple.',
    'Then look at the page in App Store Connect. Change what you do not like in the files and send again: the next send replaces what you type there. The icon shows once a build is attached, which the release does.':
        'Sieh dir den Eintrag dann in App Store Connect an. Was dir nicht gefällt, änderst du in den Dateien und sendest es noch einmal: Der nächste Versand ersetzt, was du dort eintippst. Das Symbol erscheint, sobald ein Build zugeordnet ist, und das erledigt die Freigabe.',
    "Answer App Store Connect's questions": 'Die Fragen von App Store Connect beantworten',
    'Apple takes these on its site alone. crossbind cannot see all of them, so go through the list yourself:':
        'Diese Angaben nimmt Apple nur auf der eigenen Website entgegen. crossbind sieht nicht alle davon, geh die Liste also selbst durch:',
    '**Pricing and Availability**: the price, 0 for a free app, and the countries.':
        '**Pricing and Availability**: der Preis, 0 für eine kostenlose App, und die Länder.',
    '**App Privacy**: each kind of data that the app, your server and the code you use collect. Then press **Publish**: answers that are only saved do not count.':
        '**App Privacy**: jede Art von Daten, die die App, dein Server und der verwendete Code erheben. Klick danach auf **Publish**: Antworten, die nur gespeichert sind, zählen nicht.',
    "**App Information › Content Rights**: whether the app has or shows other people's content, and that you may use it.":
        '**App Information › Content Rights**: ob die App fremde Inhalte enthält oder zeigt, und dass du sie nutzen darfst.',
    "**Business**: the agreements Apple asks you to accept, and whether you are a trader under European Union law. A trader's address, phone and email show on the store page there.":
        '**Business**: die Verträge, denen du bei Apple zustimmen musst, und ob du nach dem Recht der Europäischen Union als Händler (trader) giltst. Adresse, Telefonnummer und E-Mail-Adresse eines Händlers stehen dort im Store-Eintrag.',
    "**App Compliance**: for China mainland, whether the app makes content with AI or needs a security assessment. An open answer holds the app back there alone ([Apple's page](https://developer.apple.com/help/app-store-connect/manage-compliance-information/view-china-mainland-compliance-information)).":
        '**App Compliance**: für Festlandchina, ob die App Inhalte mit KI erzeugt oder eine Sicherheitsbewertung braucht. Eine offene Antwort hält die App nur dort zurück ([Seite von Apple](https://developer.apple.com/help/app-store-connect/manage-compliance-information/view-china-mainland-compliance-information)).',
    "**App Store Version Release**, on the version's own page: whether an approved version goes out by itself or waits for you. By itself means that nobody asks you again.":
        '**App Store Version Release**, auf der Seite der Version: ob eine genehmigte Version von selbst erscheint oder auf dich wartet. Von selbst heißt, dass dich niemand noch einmal fragt.',
    'Prepare App Review': 'App Review vorbereiten',
    'A person at Apple opens the app with nothing but what you send. Apple rejects a submission that leaves something out ([its list](https://developer.apple.com/help/app-review/before-submitting-for-review/complete-review)). Everything goes in `store/app-store/review_information/`:':
        'Bei Apple öffnet ein Mensch die App und hat nur das, was du mitschickst. Apple lehnt Einreichungen ab, in denen etwas fehlt ([Liste von Apple](https://developer.apple.com/help/app-review/before-submitting-for-review/complete-review)). Alles kommt in `store/app-store/review_information/`:',
    '**Your contact details**, in `private.json`: name, phone and email. Keep this file out of Git.':
        '**Deine Kontaktdaten**, in `private.json`: Name, Telefonnummer und E-Mail-Adresse. Halte diese Datei aus Git heraus.',
    '**A demo account**, in `private.json` too, if the app has a login. It has to work every time, on several devices, until the review ends. A code sent by email or text message never reaches the reviewer, so give this one account a fixed code, and keep nothing of value in it.':
        '**Ein Demokonto**, ebenfalls in `private.json`, falls die App eine Anmeldung hat. Es muss jedes Mal funktionieren, auf mehreren Geräten, bis die Prüfung endet. Ein Code per E-Mail oder SMS kommt bei der Prüfung nie an. Gib also diesem einen Konto einen festen Code, und bewahre nichts Wertvolles darin auf.',
    '**Something to look at**: put sample content in that account, enough to reach every feature and every permission the app asks for.':
        '**Etwas zum Ansehen**: Leg Beispielinhalte in dieses Konto, genug, um jede Funktion und jede Berechtigung zu erreichen, nach der die App fragt.',
    '**Notes**, in `notes.txt`: what the app is, how to sign in, where each permission is asked for, which services it uses and what you tested it on.':
        '**Notizen**, in `notes.txt`: was die App ist, wie man sich anmeldet, wo sie nach welcher Berechtigung fragt, welche Dienste sie nutzt und worauf du sie getestet hast.',
    '**A screen recording**, in `attachments/`: a minute that shows the main use and the permissions, one for iOS and one for macOS. Apple requires a video only of an app that needs other hardware, filmed with a camera. For any other app a recording helps where the main use takes more than opening it. Check it for your own location, messages and notifications.':
        '**Eine Bildschirmaufnahme**, in `attachments/`: eine Minute, die den Hauptzweck und die Berechtigungen zeigt, eine für iOS und eine für macOS. Apple verlangt nur für Apps, die weitere Hardware brauchen, ein Video, und zwar mit einer Kamera gefilmt. Bei jeder anderen App hilft eine Aufnahme, wenn der Hauptzweck mehr verlangt, als die App zu öffnen. Prüfe, ob dein Standort, Nachrichten oder Mitteilungen darin zu sehen sind.',
    '`crossbind store app-store --send` sends these too. Where the iOS and macOS apps differ, give each [its own notes and files](/reference/app/stores/#store-metadata-files).':
        '`crossbind store app-store --send` sendet auch diese Dateien. Wo sich die iOS- und die macOS-App unterscheiden, gib jeder [eigene Notizen und Dateien](/reference/app/stores/#store-metadata-files).',
    'Try the TestFlight build': 'Den TestFlight-Build ausprobieren',
    'The build TestFlight has is the one the reviewer gets. Install it on a real device, not a simulator, and follow your own notes line by line:':
        'Geprüft wird genau der Build, den TestFlight hat. Installiere ihn auf einem echten Gerät, nicht in einem Simulator, und folge deinen eigenen Notizen Zeile für Zeile:',
    'Sign out, then sign in with the demo account.': 'Melde dich ab und dann mit dem Demokonto an.',
    'Create a new account, and delete it.': 'Leg ein neues Konto an und lösche es.',
    'Allow each permission, then refuse it: the app says what is missing and goes on.':
        'Erlaube jede Berechtigung, dann lehne sie ab: Die App sagt, was fehlt, und läuft weiter.',
    'Open every link of the store page and of the app.': 'Öffne jeden Link des Store-Eintrags und der App.',
    'A fault you find here costs you an upload. The same fault costs a rejection once the reviewer finds it.':
        'Ein Fehler, den du hier findest, kostet dich einen Upload. Derselbe Fehler kostet eine Ablehnung, wenn er erst bei der Prüfung auffällt.',
    Submit: 'Einreichen',
    'This attaches the newest TestFlight build, sends the page and hands each version to App Review. Apple reviews iOS and macOS apart, so one may go out before the other. It asks nothing first: when an agent works for you, have it wait for your word before this command.':
        'Der Befehl ordnet den neuesten TestFlight-Build zu, sendet den Eintrag und übergibt jede Version an App Review. Apple prüft iOS und macOS getrennt, also kann eine Version vor der anderen erscheinen. Vorher fragt er nichts: Arbeitet ein Agent für dich, lass ihn vor diesem Befehl auf dein Wort warten.',
    'While a version waits or is in review, its build and its screenshots stay as they are, and so do the name, the subtitle, the privacy policy address, the categories and the age rating, which both platforms share. Keep your server up, and leave the demo account and its content alone.':
        'Solange eine Version wartet oder geprüft wird, bleiben ihr Build und ihre Screenshots, wie sie sind, ebenso der Name, der Untertitel, die Adresse der Datenschutzerklärung, die Kategorien und die Altersfreigabe, die sich beide Plattformen teilen. Lass deinen Server laufen und das Demokonto samt Inhalt unverändert.',
    "To take it back, choose **App Review** in App Store Connect's sidebar, then the submission, then **Cancel Submission**. A later release starts the review over.":
        'Um sie zurückzuziehen, wähle in der Seitenleiste von App Store Connect **App Review**, dann die Einreichung, dann **Cancel Submission**. Eine spätere Freigabe beginnt die Prüfung von vorn.',
    "After Apple's answer": 'Nach der Antwort von Apple',
    '**Approved**: the version goes out by itself, or once you press **Release This Version**. Allow a day for it to show in every country. Then turn off the fixed code of the demo account, and put the store link on your site.':
        '**Genehmigt**: Die Version erscheint von selbst oder sobald du auf **Release This Version** klickst. Rechne mit einem Tag, bis sie in jedem Land zu sehen ist. Schalte dann den festen Code des Demokontos ab und setz den Store-Link auf deine Website.',
    '**Rejected, and the reviewer missed something**: answer with **Reply to App Review**, on the App Review page. Say where to tap, or attach a recording. This needs no new build.':
        '**Abgelehnt, weil bei der Prüfung etwas übersehen wurde**: Antworte auf der Seite „App Review“ mit **Reply to App Review**. Schreib, wohin man tippen muss, oder häng eine Aufnahme an. Dafür ist kein neuer Build nötig.',
    '**Rejected, and the text or a picture is at fault**: cancel the submission, correct the files and run `crossbind release app-store` again.':
        '**Abgelehnt, weil ein Text oder ein Bild nicht stimmt**: Brich die Einreichung ab, korrigiere die Dateien und führe `crossbind release app-store` noch einmal aus.',
    '**Rejected, and the app is at fault**: correct it, cancel the submission, upload a new build, try it, and release again. The version number may stay: each upload takes the next build number.':
        '**Abgelehnt, weil die App einen Fehler hat**: Behebe ihn, brich die Einreichung ab, lade einen neuen Build hoch, probiere ihn aus und gib ihn noch einmal frei. Die Versionsnummer darf bleiben: Jeder Upload bekommt die nächste Build-Nummer.',
};
