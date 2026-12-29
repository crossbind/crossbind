// The meta-horizon-store extension's page, its README (extensions/meta-horizon-store/README.md), in Polish, keyed by its English.
export default {
    'meta-horizon-store': 'meta-horizon-store',
    'Sends an Android app to a testing channel of the Meta Horizon Store, and puts what the testers have out to everyone.':
        'Wysyła aplikację dla systemu Android na kanał testowy Meta Horizon Store i publikuje dla wszystkich to, co mają testerzy.',
    npm: 'npm',
    Source: 'Kod źródłowy',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`:":
        'To polecenie instaluje je menedżerem pakietów aplikacji i wpisuje na listę w pliku `crossbind.config.js` aplikacji:',
    "`appId` is the App ID that Meta's dashboard shows under Development › API. `ageGroup` is `TEENS_AND_ADULTS`, `MIXED_AGES` or `CHILDREN`.":
        '`appId` to App ID, które panel Meta pokazuje w sekcji Development › API. `ageGroup` to `TEENS_AND_ADULTS`, `MIXED_AGES` lub `CHILDREN`.',
    Use: 'Użycie',
    "An upload builds the APK, signs it with the app's release key and puts it on a testing channel: `alpha` unless `--channel` names another. The text in `store/meta-horizon-store/release_notes.txt` goes with it as its release notes. A release copies the newest build of the testing channels to the store, with no build. Invite your own account to the testing channel in the dashboard: Meta shows its builds to members alone, and a release needs to see them.":
        'Przesyłanie buduje plik APK, podpisuje go kluczem wydania aplikacji i umieszcza na kanale testowym: `alpha`, chyba że `--channel` wskazuje inny. Tekst z `store/meta-horizon-store/release_notes.txt` jest wysyłany razem z nim jako informacje o wersji. Wydanie bez budowania kopiuje do sklepu najnowszą kompilację z kanałów testowych. Zaproś w panelu na kanał testowy także własne konto: Meta pokazuje jego kompilacje tylko członkom, a wydanie musi je widzieć.',
    "A new app goes to Meta's review once you press Submit for Review in the dashboard. After Meta has approved it, a release goes out to everyone at once. The app's page, its pictures and a phased release are set in the dashboard alone. [The guide](/guide/meta-horizon-store/) goes through all of it, from your organization's verification to the review.":
        'Nowa aplikacja trafia do weryfikacji Meta, gdy naciśniesz Submit for Review w panelu. Gdy Meta ją zatwierdzi, wydanie trafia od razu do wszystkich. Stronę aplikacji, jej obrazy i wydanie etapowe ustawia się tylko w panelu. [Przewodnik](/guide/meta-horizon-store/) prowadzi przez całość, od weryfikacji organizacji po weryfikację aplikacji.',
    "An upload runs [Meta's `ovr-platform-util`](https://developers.meta.com/vr/resources/publish-reference-platform-command-line-utility/), from the PATH or from where `crossbind config set OVR_PLATFORM_UTIL` says. On a terminal it asks for your account's token, which the dashboard makes under Account › Account settings, and keeps it in the system keychain. CI sets `CROSSBIND_META_HORIZON_STORE_TOKEN`. Meta's program takes the token on its command line, where other users of the machine can see it while it runs.":
        'Przesyłanie uruchamia [`ovr-platform-util` od Meta](https://developers.meta.com/vr/resources/publish-reference-platform-command-line-utility/), ze zmiennej PATH lub z miejsca, które wskazuje `crossbind config set OVR_PLATFORM_UTIL`. W terminalu pyta o token Twojego konta, który panel tworzy w sekcji Account › Account settings, i przechowuje go w systemowym pęku kluczy. CI ustawia `CROSSBIND_META_HORIZON_STORE_TOKEN`. Program Meta przyjmuje token w wierszu poleceń, gdzie inni użytkownicy komputera mogą go zobaczyć, dopóki program działa.',
    Platforms: 'Platformy',
    'An Android app, in a window with [`quest()`](/extensions/quest/) or with a VR scene.':
        'Aplikacja dla systemu Android, w oknie z [`quest()`](/extensions/quest/) lub ze sceną VR.',
};
