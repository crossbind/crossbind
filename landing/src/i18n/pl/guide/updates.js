// The guide's "Updates" page (src/guide/pages/updates.js) in Polish, keyed by its English.
export default {
    Updates: 'Aktualizacje',
    'Update a desktop app as a whole, or the page of an app from a store, with updates that only your key signs.':
        'Aktualizuj całą aplikację desktopową albo stronę aplikacji ze sklepu, z aktualizacjami podpisanymi tylko Twoim kluczem.',
    'A desktop app can update itself from the address in `updater({ url })`, with updates signed by a key only you hold. The build writes each update beside the app, and your page decides when to install one. An app from a store updates through its store, but it can [take a new page](/guide/updates/#page-updates) from your server in between.':
        'Aplikacja desktopowa może aktualizować się sama spod adresu w `updater({ url })`, z aktualizacjami podpisanymi kluczem, który masz tylko Ty. Budowanie zapisuje każdą aktualizację obok aplikacji, a Twoja strona decyduje, kiedy ją zainstalować. Aplikacja ze sklepu aktualizuje się przez swój sklep, ale w międzyczasie może [pobrać nową stronę](/guide/updates/#page-updates) z Twojego serwera.',
    'The key': 'Klucz',
    "`crossbind add @crossbind/extension-updater` installs the updater and lists it, and `crossbind key create updater` makes the key pair. The public key goes in its call, beside the address of the update's manifest:":
        '`crossbind add @crossbind/extension-updater` instaluje moduł aktualizacji i wpisuje go na listę, a `crossbind key create updater` tworzy parę kluczy. Klucz publiczny trafia do jego wywołania, obok adresu manifestu aktualizacji:',
    'The private key goes in `CROSSBIND_UPDATER_PRIVATE_KEY` where the app is built, and nowhere else: whoever has it can sign an update the app installs.':
        'Klucz prywatny trafia do `CROSSBIND_UPDATER_PRIVATE_KEY` tam, gdzie budowana jest aplikacja, i nigdzie indziej: każdy, kto go ma, może podpisać aktualizację, którą aplikacja zainstaluje.',
    'What the build writes': 'Co zapisuje budowanie',
    "With the private key, `crossbind build` writes each desktop app's update beside the app, signed with Ed25519:":
        'Z kluczem prywatnym `crossbind build` zapisuje aktualizację każdej aplikacji desktopowej obok aplikacji, podpisaną algorytmem Ed25519:',
    "`release/<name>-<platform>-<arch>.update.json`, the manifest: `package.json`'s version, the update's file and its signature.":
        '`release/<name>-<platform>-<arch>.update.json`, manifest: wersja z `package.json`, plik aktualizacji i jego podpis.',
    'The update file: on macOS `release/<name>-darwin-<arch>.app.zip`, the signed and notarized app; on Linux the `.tar.gz` of the `tar-gz` installer; on Windows the setup program of the `nsis` installer. Keep those packagers out of `without`.':
        'Plik aktualizacji: w systemie macOS `release/<name>-darwin-<arch>.app.zip`, podpisana i poświadczona aplikacja; w systemie Linux plik `.tar.gz` instalatora `tar-gz`; w systemie Windows program instalacyjny instalatora `nsis`. Trzymaj te moduły pakujące poza `without`.',
    'Upload both where `url` points, the file beside the manifest; `{platform}` is `darwin`, `linux` or `win32`, and `{arch}` is `x64` or `arm64`. A GitHub release works as it is: [GitHub Releases](/guide/github-releases/#updates) uploads them and gives the address.':
        'Prześlij oba pliki tam, gdzie wskazuje `url`, plik obok manifestu; `{platform}` to `darwin`, `linux` lub `win32`, a `{arch}` to `x64` lub `arm64`. Wydanie w serwisie GitHub działa bez zmian: [GitHub Releases](/guide/github-releases/#updates) przesyła je i podaje adres.',
    'Checking from the page': 'Sprawdzanie ze strony',
    'The page checks for an update and installs it when it decides to, such as after its user agrees; the app never asks on its own:':
        'Strona sprawdza, czy jest aktualizacja, i instaluje ją, kiedy zdecyduje, na przykład po zgodzie użytkownika; aplikacja nigdy nie pyta sama:',
    "`updater.check()` resolves to `{ version }` when the manifest's version is newer than the app's (by semver), else `null`.":
        '`updater.check()` zwraca `{ version }`, gdy wersja w manifeście jest nowsza niż wersja aplikacji (według semver), a w przeciwnym razie `null`.',
    "`updater.install()` downloads the file and installs it only if the signature covers the app's id, platform, architecture, version and the file's SHA-512. The app then quits and opens the new version, so save what you need first; the promise rejects if installing fails.":
        '`updater.install()` pobiera plik i instaluje go tylko wtedy, gdy podpis obejmuje identyfikator aplikacji, platformę, architekturę, wersję i skrót SHA-512 pliku. Aplikacja zamyka się wtedy i otwiera nową wersję, więc najpierw zapisz to, czego potrzebujesz; zwrócony Promise zostaje odrzucony, jeśli instalacja się nie powiedzie.',
    'One check or install runs at a time; another rejects meanwhile. A manifest over 64 KiB or a file over 2 GiB fails.':
        'Naraz działa jedno sprawdzanie lub jedna instalacja; kolejne w tym czasie jest odrzucane. Manifest większy niż 64 KiB lub plik większy niż 2 GiB kończy się błędem.',
    'In development, `check()` works but `install()` replaces nothing.':
        'W trybie deweloperskim `check()` działa, ale `install()` niczego nie zastępuje.',
    'The app\'s C++ calls the same by name, with `invoke("updater.check", …)` from `<crossbind/extension.h>`.':
        'Kod C++ aplikacji wywołuje to samo po nazwie, przez `invoke("updater.check", …)` z `<crossbind/extension.h>`.',
    'How it installs': 'Jak przebiega instalacja',
    "**macOS:** the bundle in the zip takes the app's place, and opens.":
        '**macOS:** pakiet aplikacji z archiwum zip zajmuje miejsce aplikacji i się otwiera.',
    "**Linux:** the folder in the archive takes the app's place, and its executable opens.":
        '**Linux:** folder z archiwum zajmuje miejsce aplikacji, a jego plik wykonywalny się otwiera.',
    '**Windows:** the setup program waits up to 30 seconds for the app to quit, installs the update and opens it; if the app does not quit, it opens the old one again.':
        '**Windows:** program instalacyjny czeka do 30 sekund na zamknięcie aplikacji, instaluje aktualizację i ją otwiera; jeśli aplikacja się nie zamknie, ponownie otwiera starą wersję.',
    'On macOS and Linux the swap happens in one step, which local file systems such as APFS and ext4 support; on a network share the update fails and the app stays as it is. An app updates only where its user can change it: a macOS app run from its disk image or download folder updates once moved to Applications, and a Linux app installed from its Debian package updates through the package manager.':
        'W systemach macOS i Linux zamiana odbywa się w jednym kroku, co obsługują lokalne systemy plików, takie jak APFS i ext4; w udziale sieciowym aktualizacja się nie udaje, a aplikacja pozostaje bez zmian. Aplikacja aktualizuje się tylko tam, gdzie jej użytkownik może ją zmienić: aplikacja dla systemu macOS uruchomiona z obrazu dysku lub folderu pobranych plików aktualizuje się po przeniesieniu do folderu „Aplikacje”, a aplikacja dla systemu Linux zainstalowana z pakietu systemu Debian aktualizuje się przez menedżer pakietów.',
    'Who an update comes from': 'Od kogo pochodzi aktualizacja',
    'An app signed for its platform accepts updates only from its own signer, so the updater key alone cannot install anything else:':
        'Aplikacja podpisana dla swojej platformy akceptuje aktualizacje tylko od tego samego podpisującego, więc sam klucz aktualizacji nie może zainstalować niczego innego:',
    "**macOS:** the bundle in the zip must meet the requirement the app's own signature states; for a Developer ID, that names its identifier and team.":
        '**macOS:** pakiet aplikacji w archiwum zip musi spełniać wymaganie określone we własnym podpisie aplikacji; w przypadku Developer ID wymienia ono jego identyfikator i zespół.',
    "**Windows:** the setup program must carry an Authenticode signature Windows trusts, whose certificate has the same common name as the app's. A common name is only a name: any authority Windows trusts may certify it for whoever it finds holds it, and Windows checks no revocation for it.":
        '**Windows:** program instalacyjny musi mieć podpis Authenticode, któremu ufa system Windows, a jego certyfikat musi mieć tę samą nazwę pospolitą (common name) co certyfikat aplikacji. Nazwa pospolita to tylko nazwa: każdy urząd certyfikacji zaufany przez system Windows może ją poświadczyć dla każdego, kogo uzna za jej posiadacza, a Windows nie sprawdza dla niej odwołania.',
    'A renewed certificate keeps the team and the common name, so its updates install. An app signed ad hoc or not at all, and a Linux app, accept any update the key signed. A Windows app signed with a certificate Windows does not trust, such as a self-signed one, installs no update and says why.':
        'Odnowiony certyfikat zachowuje zespół i nazwę pospolitą, więc jego aktualizacje się instalują. Aplikacja podpisana doraźnie albo wcale oraz aplikacja dla systemu Linux akceptują każdą aktualizację podpisaną kluczem. Aplikacja dla systemu Windows podpisana certyfikatem, któremu Windows nie ufa, na przykład certyfikatem z podpisem własnym, nie instaluje żadnej aktualizacji i podaje przyczynę.',
    'Updating the page of a store app': 'Aktualizowanie strony aplikacji ze sklepu',
    'An app from the App Store, Google Play or another store can take a new page from your server without a new version in the store: its HTML, CSS, JavaScript and the files beside them. Its C++, its extensions and their options stay as the store installed them. Add `pageUrl` to the call before you send the app to the store, as an app without it never asks:':
        'Aplikacja z App Store, Google Play lub innego sklepu może pobrać nową stronę z Twojego serwera bez nowej wersji w sklepie: jej HTML, CSS, JavaScript i pliki, które im towarzyszą. Jej C++, rozszerzenia i ich opcje pozostają takie, jak zainstalował je sklep. Dodaj `pageUrl` do wywołania, zanim wyślesz aplikację do sklepu, bo aplikacja bez tego adresu nigdy nie zapyta:',
    'An app that has no desktop version outside the stores needs no `url`. In the page, call `updater.ready()` once the page has drawn and its calls to the C++ answer, then look for an update:':
        'Aplikacja, która nie ma wersji desktopowej poza sklepami, nie potrzebuje `url`. Na stronie wywołaj `updater.ready()`, gdy strona się narysuje, a jej wywołania C++ odpowiadają, a potem poszukaj aktualizacji:',
    '`updater.ready()` keeps an update. If its page does not call it within 10 seconds in front of the user, or in three starts, the app goes back to the page before and does not install that version again.':
        '`updater.ready()` zachowuje aktualizację. Jeśli jej strona nie wywoła tej funkcji w ciągu 10 sekund na oczach użytkownika albo w trzech uruchomieniach, aplikacja wraca do poprzedniej strony i nie instaluje tej wersji ponownie.',
    '`restart: false` shows the new page from the next start of the app. Without it every window shows the new page at once, so save what you need first.':
        '`restart: false` pokazuje nową stronę od następnego uruchomienia aplikacji. Bez tego każde okno pokazuje nową stronę od razu, więc najpierw zapisz to, czego potrzebujesz.',
    'To send an update, raise the version in `package.json`, build the page for each platform with the private key set, and upload what is in `release/updates/` to where `pageUrl` points, the `.page-update` file last:':
        'Aby wysłać aktualizację, podnieś wersję w `package.json`, zbuduj stronę dla każdej platformy z ustawionym kluczem prywatnym i prześlij zawartość `release/updates/` tam, dokąd wskazuje `pageUrl`, a plik `.page-update` na końcu:',
    "Where `pageUrl` shows a bucket of Cloudflare R2, `crossbind updater upload` does the upload. Name the bucket in `updater()` as `uploadTo: 'https://<account>.r2.cloudflarestorage.com/<bucket>'`, and keep its access key with `crossbind config set UPDATER_ACCESS_KEY_ID` and `crossbind config set UPDATER_SECRET_ACCESS_KEY`.":
        "Jeśli `pageUrl` pokazuje zawartość bucketu w Cloudflare R2, przesłaniem zajmie się `crossbind updater upload`. Podaj bucket w `updater()` jako `uploadTo: 'https://<account>.r2.cloudflarestorage.com/<bucket>'`, a jego klucz dostępu zapisz poleceniami `crossbind config set UPDATER_ACCESS_KEY_ID` i `crossbind config set UPDATER_SECRET_ACCESS_KEY`.",
    'Do the same for each version you send to a store, so that its address answers from the first day. After a change of the C++, an extension or crossbind, the apps that are out do not take the update, and the command says so: send that change through the store.':
        'Zrób to samo dla każdej wersji, którą wysyłasz do sklepu, aby jej adres odpowiadał od pierwszego dnia. Po zmianie w C++, w rozszerzeniu lub w crossbind wydane już aplikacje nie przyjmą aktualizacji, a polecenie o tym informuje: wyślij taką zmianę przez sklep.',
    "Use this for fixes, texts and small changes. Apple's App Review Guideline 2.5.2 does not allow an app to download code that adds or changes its features, so a new feature goes through the store. [Page updates](/reference/app/updates/#page-updates) has the files, the limits and which apps an update fits.":
        'Używaj tego do poprawek, tekstów i małych zmian. App Review Guideline 2.5.2 firmy Apple nie pozwala aplikacji pobierać kodu, który dodaje lub zmienia jej funkcje, więc nowa funkcja trafia przez sklep. [Aktualizacje strony](/reference/app/updates/#page-updates) opisują pliki, limity i to, do których aplikacji pasuje aktualizacja.',
    'What the build checks': 'Co sprawdza budowanie',
    "`crossbind build` stops before compiling unless `url` is https (or http on localhost) and names a manifest, the public key is a valid one, the `package.json` version is semver, and the private key is the public key's pair.":
        '`crossbind build` zatrzymuje się przed kompilacją, jeśli `url` nie jest adresem https (lub http na localhost) wskazującym manifest, klucz publiczny jest nieprawidłowy, wersja w `package.json` nie jest zgodna z semver albo klucz prywatny nie tworzy pary z kluczem publicznym.',
    'The [updater](/extensions/updater/) extension does all of this; an app has it only where its config lists it. Full reference: [Updates](/reference/app/updates/).':
        'Rozszerzenie [updater](/extensions/updater/) robi to wszystko; aplikacja ma je tylko tam, gdzie jej konfiguracja ma je na liście. Pełna dokumentacja: [Aktualizacje](/reference/app/updates/).',
};
