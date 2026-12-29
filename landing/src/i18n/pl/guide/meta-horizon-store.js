// The guide's "Meta Horizon Store" page (src/guide/pages/meta-horizon-store.js) in Polish, keyed by its English.
export default {
    'Meta Horizon Store': 'Meta Horizon Store',
    "Release a Quest app in the Meta Horizon Store, from your organization's verification and a private testing channel to Meta's review.":
        'Wydaj aplikację na Questa w Meta Horizon Store: od weryfikacji organizacji i prywatnego kanału testowego po weryfikację aplikacji przez Meta.',
    "`crossbind upload meta-horizon-store -p android` builds the app's APK and puts it on a private testing channel of the Meta Horizon Store. `crossbind release meta-horizon-store -p android` copies the tested build to the store's own channel, with no build. Meta reviews a new app before it goes out to everyone.":
        '`crossbind upload meta-horizon-store -p android` buduje plik APK aplikacji i umieszcza go na prywatnym kanale testowym Meta Horizon Store. `crossbind release meta-horizon-store -p android` kopiuje przetestowaną kompilację na własny kanał sklepu, bez ponownego budowania. Meta sprawdza nową aplikację, zanim trafi ona do wszystkich.',
    'What it needs': 'Czego potrzebuje',
    "The store's extension: `crossbind add @crossbind/extension-meta-horizon-store` installs and lists it. An app in a window also takes [`quest()`](/guide/virtual-reality/#quest).":
        'Rozszerzenie sklepu: `crossbind add @crossbind/extension-meta-horizon-store` instaluje je i wpisuje na listę. Aplikacja w oknie używa też [`quest()`](/guide/virtual-reality/#quest).',
    "An app in [Meta's dashboard](https://developers.meta.com/vr/manage/). Its App ID is under **Development › API**.":
        'Aplikacja w [panelu Meta](https://developers.meta.com/vr/manage/). Jej App ID znajduje się w sekcji **Development › API**.',
    "[Meta's `ovr-platform-util`](https://developers.meta.com/vr/resources/publish-reference-platform-command-line-utility/), the program that sends the build.":
        '[Program `ovr-platform-util` firmy Meta](https://developers.meta.com/vr/resources/publish-reference-platform-command-line-utility/), który wysyła kompilację.',
    'A [release key](/guide/google-play/#upload-key). Keep a copy of it and its password: Meta takes each update [signed with the key of the first build](https://developers.meta.com/vr/resources/publish-mobile-app-signing/) alone.':
        '[Klucz wydania](/guide/google-play/#upload-key). Zachowaj jego kopię wraz z hasłem: Meta przyjmuje każdą aktualizację tylko [podpisaną kluczem pierwszej kompilacji](https://developers.meta.com/vr/resources/publish-mobile-app-signing/).',
    '`ageGroup` says who the app is for: `TEENS_AND_ADULTS`, `MIXED_AGES` or `CHILDREN`. Unless the program is on the `PATH`, say where it is:':
        '`ageGroup` mówi, dla kogo jest aplikacja: `TEENS_AND_ADULTS`, `MIXED_AGES` lub `CHILDREN`. Jeśli programu nie ma w `PATH`, podaj, gdzie jest:',
    '`crossbind store meta-horizon-store` lists what is left to do at any time, with what each channel has now.':
        '`crossbind store meta-horizon-store` w każdej chwili wyświetla, co zostało do zrobienia, razem z tym, co jest teraz na każdym kanale.',
    'Verifying your organization': 'Weryfikacja organizacji',
    "Meta publishes no app of [an organization it has not verified](https://developers.meta.com/vr/resources/publish-organization-verification/), so start with this. If you have no registered business, answer **No / I'm not sure** when the dashboard asks. [Admin verification](https://developers.meta.com/vr/resources/publish-organization-verification-admin/) then checks your own photo ID:":
        "Meta nie publikuje aplikacji [organizacji, której nie zweryfikowała](https://developers.meta.com/vr/resources/publish-organization-verification/), więc zacznij od tego. Jeśli nie masz zarejestrowanej firmy, na pytanie w panelu odpowiedz **No / I'm not sure**. [Weryfikacja administratora](https://developers.meta.com/vr/resources/publish-organization-verification-admin/) sprawdza wtedy Twój własny dokument ze zdjęciem:",
    'The name and the date of birth of your Meta account have to match the ID. Correct them first: the date can change four times in all, a week apart.':
        'Imię i nazwisko oraz data urodzenia na koncie Meta muszą się zgadzać z dokumentem. Popraw je wcześniej: datę można zmienić łącznie cztery razy, w odstępach tygodnia.',
    "Have the ID itself at hand, a passport, a driver's license or an identity card, and a phone with a camera.":
        'Miej pod ręką sam dokument, czyli paszport, prawo jazdy lub dowód osobisty, oraz telefon z aparatem.',
    'The token': 'Token',
    "Meta takes builds with your account's token. Make one in the dashboard under **Account › Account settings › Get Oculus platform utility token**. The first upload in a terminal asks for it, and the system keychain keeps it; `crossbind config delete META_HORIZON_STORE_TOKEN` removes it. Meta's program takes the token on its command line, where other users of the machine can see it while it runs.":
        'Meta przyjmuje kompilacje z tokenem Twojego konta. Utwórz go w panelu, w sekcji **Account › Account settings › Get Oculus platform utility token**. Pierwsze przesyłanie w terminalu o niego pyta, a systemowy pęk kluczy go przechowuje; `crossbind config delete META_HORIZON_STORE_TOKEN` go usuwa. Program Meta przyjmuje token w wierszu poleceń, gdzie inni użytkownicy komputera mogą go zobaczyć, gdy program działa.',
    'Testing on a headset': 'Testowanie na goglach',
    'The testing channel an upload puts the build on: `alpha`, `beta`, `rc` or one of your own.':
        'Kanał testowy, na którym przesyłanie umieszcza kompilację: `alpha`, `beta`, `rc` lub własny.',
    'The text of `store/meta-horizon-store/release_notes.txt` goes with the build as its release notes. Then:':
        'Tekst z `store/meta-horizon-store/release_notes.txt` jest wysyłany z kompilacją jako informacje o wersji. Następnie:',
    'Under **Release Channels** in the dashboard, invite your testers by email. Invite your own account too, and accept the invitation: Meta lists a channel to its members alone, even where you own the app, and a release needs to see its builds.':
        'W panelu, w sekcji **Release Channels**, zaproś testerów e-mailem. Zaproś też własne konto i przyjmij zaproszenie: Meta pokazuje kanał tylko jego członkom, nawet jeśli aplikacja należy do Ciebie, a wydanie musi widzieć jego kompilacje.',
    "Wait until Meta has checked the build. Its results are on the build's page in the dashboard.":
        'Poczekaj, aż Meta sprawdzi kompilację. Wyniki są na stronie kompilacji w panelu.',
    'Remove the app from the headset if `crossbind app open` put it there. That build has another key, so the one from the store does not install over it. Its data goes with it.':
        'Usuń aplikację z gogli, jeśli umieściło ją tam polecenie `crossbind app open`. Tamta kompilacja ma inny klucz, więc ta ze sklepu nie zainstaluje się na niej. Wraz z nią znikają jej dane.',
    'Install the app from the store with the invited account, and try all of it, with the controllers and with your hands.':
        'Zainstaluj aplikację ze sklepu na zaproszonym koncie i wypróbuj ją całą, kontrolerami i dłońmi.',
    "The app's page": 'Strona aplikacji',
    "Meta takes the page in its dashboard alone, under the app's submission, so crossbind sends none of it. The name takes 40 characters, the short description 500 and the long one 1500. Prepare these pictures as PNG ([Meta's rules](https://developers.meta.com/vr/resources/asset-guidelines/)):":
        'Meta przyjmuje stronę tylko w swoim panelu, w zgłoszeniu aplikacji, więc crossbind niczego z niej nie wysyła. Nazwa może mieć 40 znaków, krótki opis 500, a długi 1500. Przygotuj te obrazy w formacie PNG ([zasady Meta](https://developers.meta.com/vr/resources/asset-guidelines/)):',
    'Store image': 'Obraz w sklepie',
    Pixels: 'Piksele',
    'Hero cover': 'Okładka główna (hero)',
    '3000 × 900': '3000 × 900',
    'Landscape cover': 'Okładka pozioma',
    '2560 × 1440': '2560 × 1440',
    'Square cover': 'Okładka kwadratowa',
    '1440 × 1440': '1440 × 1440',
    'Portrait cover': 'Okładka pionowa',
    '1008 × 1440': '1008 × 1440',
    Icon: 'Ikona',
    '512 × 512': '512 × 512',
    'Logo, transparent': 'Logo, przezroczyste',
    'at most 9000 × 1440': 'najwyżej 9000 × 1440',
    'Five screenshots': 'Pięć zrzutów ekranu',
    "The covers carry the app's title, away from the edges. The screenshots show five different scenes of the app as it is, with no text or frame added. Two more parts of the submission:":
        'Okładki zawierają tytuł aplikacji, z dala od krawędzi. Zrzuty pokazują pięć różnych scen aplikacji takiej, jaka jest, bez dodanego tekstu i ramek. Dwie kolejne części zgłoszenia:',
    "**Age rating**: An app that another store has rated can [use the same IARC certificate](https://developers.meta.com/vr/policy/app-policies/), if its content and features are the same. Play Console shows its number under **App content › Content rating**. Without one, the dashboard opens IARC's questionnaire, which is free.":
        '**Kategoria wiekowa**: Aplikacja oceniona już w innym sklepie może [użyć tego samego certyfikatu IARC](https://developers.meta.com/vr/policy/app-policies/), jeśli jej treść i funkcje są takie same. Play Console pokazuje jego numer w sekcji **App content › Content rating**. Bez certyfikatu panel otwiera bezpłatny kwestionariusz IARC.',
    "**Data use**: Only an app that takes user data through Meta's Platform SDK needs a [Data Use Checkup](https://developers.meta.com/vr/resources/publish-data-use/).":
        '**Wykorzystanie danych**: Tylko aplikacja, która pobiera dane użytkowników przez Platform SDK firmy Meta, potrzebuje [Data Use Checkup](https://developers.meta.com/vr/resources/publish-data-use/).',
    "Meta's review": 'Weryfikacja przez Meta',
    '**Submit for Review** stays off until the Production channel has a build. Copy the one your testers have there:':
        '**Submit for Review** pozostaje nieaktywne, dopóki na kanale Production nie ma kompilacji. Skopiuj tam tę, którą mają testerzy:',
    'For a new app, [nothing goes out yet](https://developers.meta.com/vr/resources/publish-release-channels/). Fill in the rest of the submission first:':
        'W przypadku nowej aplikacji [nic jeszcze nie zostaje wydane](https://developers.meta.com/vr/resources/publish-release-channels/). Najpierw wypełnij resztę zgłoszenia:',
    'Why the app needs each permission the dashboard lists, such as the camera, the microphone or the location. Name the feature that uses it.':
        'Dlaczego aplikacja potrzebuje każdego uprawnienia z listy w panelu, na przykład do kamery, mikrofonu lub lokalizacji. Podaj funkcję, która go używa.',
    'Whether the app shows ads.': 'Czy aplikacja wyświetla reklamy.',
    'For an app with a sign-in, a test account with something in it to look at. Make one for the review alone, as the reviewer may delete it.':
        'W przypadku aplikacji z logowaniem: konto testowe, na którym jest co oglądać. Utwórz je tylko na potrzeby weryfikacji, bo osoba sprawdzająca może je usunąć.',
    "A contact address you read: Meta's questions go there.":
        'Adres kontaktowy, który czytasz: tam trafiają pytania Meta.',
    'Then press **Submit for Review**, [at least two weeks](https://developers.meta.com/vr/resources/publish-submit/) before the day the app is to be out. You set the release date once Meta has approved the app.':
        'Potem naciśnij **Submit for Review**, [co najmniej dwa tygodnie](https://developers.meta.com/vr/resources/publish-submit/) przed dniem, w którym aplikacja ma się ukazać. Datę wydania ustawiasz, gdy Meta zatwierdzi aplikację.',
    Updates: 'Aktualizacje',
    'Once Meta has approved the app, `crossbind release meta-horizon-store` gives the newest tested build to everyone at once. To start with a share of the users, set up a [phased release](https://developers.meta.com/vr/resources/publish-phased-releases/) in the dashboard: the command takes no `--rollout`.':
        'Gdy Meta zatwierdzi aplikację, `crossbind release meta-horizon-store` udostępnia najnowszą przetestowaną kompilację od razu wszystkim. Aby zacząć od części użytkowników, ustaw w panelu [wydanie etapowe](https://developers.meta.com/vr/resources/publish-phased-releases/): polecenie nie przyjmuje `--rollout`.',
    'From CI': 'Z CI',
    "CI asks nothing, so it takes the token from `CROSSBIND_META_HORIZON_STORE_TOKEN`, a secret. Meta's program has to be on the `PATH` there. The release key goes in as it does for [Google Play](/guide/google-play/#ci). Meta calls its Linux program experimental.":
        'CI o nic nie pyta, więc bierze token z `CROSSBIND_META_HORIZON_STORE_TOKEN`, czyli z sekretu. Program Meta musi być tam w `PATH`. Klucz wydania podaje się tak jak dla [Google Play](/guide/google-play/#ci). Meta określa swój program dla systemu Linux jako eksperymentalny.',
    'The [meta-horizon-store](/extensions/meta-horizon-store/) extension is this publisher; an extension of yours with that name replaces it ([Extensions](/guide/using-extensions/#replace)). Full reference: [Stores](/reference/app/stores/).':
        'Tym wydawcą jest rozszerzenie [meta-horizon-store](/extensions/meta-horizon-store/); Twoje rozszerzenie o tej nazwie je zastępuje ([Rozszerzenia](/guide/using-extensions/#replace)). Pełna dokumentacja: [Sklepy](/reference/app/stores/).',
};
