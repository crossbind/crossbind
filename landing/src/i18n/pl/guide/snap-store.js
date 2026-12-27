// The guide's "Snap Store" page (src/guide/pages/snap-store.js) in Polish, keyed by its English.
export default {
    'Snap Store': 'Snap Store',
    'Release a Linux app in the Snap Store with one command, to its testers first and then to everyone, with its page kept in files.':
        'Wydaj aplikację dla systemu Linux w Snap Store jednym poleceniem, najpierw dla testerów, a potem dla wszystkich, z jej stroną w plikach.',
    "`crossbind upload snap-store -p linux` builds the Linux app's snaps, x64 and arm64, and puts them out to the testers of a Snap Store channel, `edge` unless you name another; `crossbind release snap-store -p linux` then puts them out to everyone.":
        '`crossbind upload snap-store -p linux` buduje snapy aplikacji dla systemu Linux, x64 i arm64, i udostępnia je testerom kanału Snap Store: `edge`, chyba że wskażesz inny; `crossbind release snap-store -p linux` udostępnia je potem wszystkim.',
    'What it needs': 'Czego potrzebuje',
    'Both extensions: `crossbind add @crossbind/extension-snap @crossbind/extension-snap-store` installs and lists them.':
        'Oba rozszerzenia: `crossbind add @crossbind/extension-snap @crossbind/extension-snap-store` instaluje je i wpisuje na listę.',
    "The snap's name, registered to your account on [the Store's page](https://dashboard.snapcraft.io/register-snap/). It is the `name` in `crossbind.config.js`, in lower case with a hyphen for each underscore and dot.":
        'Nazwa snapa, zarejestrowana na Twoim koncie na [stronie sklepu](https://dashboard.snapcraft.io/register-snap/). Jest to `name` z pliku `crossbind.config.js`, zapisane małymi literami, z łącznikiem zamiast każdego podkreślenia i kropki.',
    'A [sign-in](#sign-in) to that account.': '[Logowanie](#sign-in) na to konto.',
    'The upload checks all of it before the build, and `crossbind store snap-store` lists it at any time, with what each channel has now.':
        'Przesyłanie sprawdza to wszystko przed budowaniem, a `crossbind store snap-store` w każdej chwili to wyświetla, razem z tym, co jest teraz na każdym kanale.',
    'Signing in': 'Logowanie',
    "The Snap Store takes uploads from an Ubuntu One account. The first upload in a terminal signs you in to it in your browser, on Ubuntu One's own page, so crossbind never sees your password. The browser has to run on the same machine. The system keychain keeps the sign-in, which lasts a year; `crossbind config delete SNAP_STORE_CREDENTIALS` removes it.":
        'Snap Store przyjmuje pliki przesyłane z konta Ubuntu One. Pierwsze przesyłanie w terminalu loguje Cię na to konto w przeglądarce, na własnej stronie Ubuntu One, więc crossbind nigdy nie widzi Twojego hasła. Przeglądarka musi działać na tej samej maszynie. Systemowy magazyn poświadczeń przechowuje logowanie, które jest ważne przez rok; `crossbind config delete SNAP_STORE_CREDENTIALS` je usuwa.',
    'Channels and rollouts': 'Kanały i stopniowe wdrażanie',
    'The testing channel an upload puts the snaps on: `edge`, `beta` or `candidate`. A prerelease version, such as `1.2.3-beta.1`, goes to `edge` and `beta` alone.':
        'Kanał testowy, na który przesyłanie wysyła snapy: `edge`, `beta` lub `candidate`. Wersja przedpremierowa, taka jak `1.2.3-beta.1`, trafia tylko na `edge` i `beta`.',
    'Testers get the app with `sudo snap install <name> --edge`. The Store checks each snap, and a person may look at the first one and at one with a new permission: the upload says so, and the snap goes out to its channel once it is let through.':
        'Testerzy pobierają aplikację poleceniem `sudo snap install <name> --edge`. Sklep sprawdza każdy snap, a pierwszy oraz taki z nowym uprawnieniem może obejrzeć człowiek: przesyłanie o tym informuje, a snap pojawia się na swoim kanale po zatwierdzeniu.',
    '`crossbind release snap-store` puts the newest snaps the testing channels have on `stable`, with no build, after the [page](#page). `--rollout 10` gives them to that percent of the devices first, and a release with a higher `--rollout`, or none, raises it.':
        '`crossbind release snap-store` najpierw wysyła [stronę](#page), a potem bez budowania umieszcza na kanale `stable` najnowsze snapy z kanałów testowych. `--rollout 10` udostępnia je najpierw takiemu odsetkowi urządzeń, a wydanie z wyższym `--rollout` lub bez niego go zwiększa.',
    "The app's page": 'Strona aplikacji',
    "The first snap brings its title, summary and description to the page. A release or `crossbind store snap-store --send` adds the app's icon where the page has none. `store/snap-store` holds the rest, in one language, as the Snap Store shows a page in one:":
        'Pierwszy snap wnosi na stronę swój tytuł, podsumowanie i opis. Wydanie lub `crossbind store snap-store --send` dodaje ikonę aplikacji, jeśli strona żadnej nie ma. `store/snap-store` zawiera resztę, w jednym języku, bo Snap Store pokazuje stronę tylko w jednym:',
    '`crossbind store snap-store --send` sends what differs from the page the Store has, and a release sends it too. What the folder leaves out stays as the Store has it. Images are PNG or JPEG, and one the Store would refuse stops the command before anything goes.':
        '`crossbind store snap-store --send` wysyła to, co różni się od strony w sklepie, i robi to też wydanie. To, czego folder nie zawiera, pozostaje takie, jakie jest w sklepie. Obrazy mają format PNG lub JPEG, a taki, który sklep by odrzucił, zatrzymuje polecenie, zanim cokolwiek zostanie wysłane.',
    Permissions: 'Uprawnienia',
    "The user turns on the camera and the microphone of a snap, as [`snap()`](/extensions/snap/#permissions) says. The Store's reviewers can turn one on from the start for an app that needs it: ask in [the Store's forum](https://forum.snapcraft.io/c/store-requests/19).":
        'Kamerę i mikrofon snapa włącza użytkownik, jak opisuje [`snap()`](/extensions/snap/#permissions). Recenzenci sklepu mogą włączyć jedno z nich od razu w aplikacji, która tego potrzebuje: poproś o to na [forum sklepu](https://forum.snapcraft.io/c/store-requests/19).',
    'From CI': 'Z CI',
    "CI asks nothing, so it takes the sign-in from `CROSSBIND_SNAP_STORE_CREDENTIALS`, a secret that holds what this command of Canonical's snapcraft prints:":
        'CI o nic nie pyta, więc bierze logowanie z `CROSSBIND_SNAP_STORE_CREDENTIALS`, sekretu zawierającego to, co wypisuje to polecenie narzędzia snapcraft firmy Canonical:',
    "The snaps build in crossbind's linux image, so any Linux runner with Docker uploads them. A release builds nothing and runs anywhere.":
        'Snapy są budowane w obrazie linux platformy crossbind, więc prześle je każdy runner z systemem Linux i narzędziem Docker. Wydanie niczego nie buduje i działa wszędzie.',
    'The [snap-store](/extensions/snap-store/) extension is this publisher; an extension of yours with that name replaces it ([Extensions](/guide/using-extensions/#replace)). Full reference: [Stores](/reference/app/stores/).':
        'Tym wydawcą jest rozszerzenie [snap-store](/extensions/snap-store/); Twoje rozszerzenie o tej nazwie je zastępuje ([Rozszerzenia](/guide/using-extensions/#replace)). Pełna dokumentacja: [Sklepy](/reference/app/stores/).',
};
