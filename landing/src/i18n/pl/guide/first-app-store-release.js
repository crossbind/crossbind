// The guide's "Your first App Store release" page (src/guide/pages/first-app-store-release.js) in Polish, keyed by its
// English.
export default {
    'Your first App Store release': 'Pierwsze wydanie w App Store',
    'Take a new iOS or macOS app from its first upload to App Review: what to decide first, what crossbind sends, what you answer yourself and what a reviewer needs.':
        'Przeprowadź nową aplikację na iOS lub macOS od pierwszego przesłania do App Review: co ustalić najpierw, co wysyła crossbind, na co odpowiadasz samodzielnie i czego wymaga weryfikacja.',
    'A first release has steps no later one has, and some of them only you can do, in App Store Connect. This page puts them in order. The [App Store](/guide/app-store/) page has each command, file and limit.':
        'Pierwsze wydanie ma kroki, których nie ma żadne późniejsze, a część z nich możesz wykonać tylko Ty, w serwisie App Store Connect. Ta strona układa je po kolei. Wszystkie polecenia, pliki i limity opisuje strona [App Store](/guide/app-store/).',
    Step: 'Krok',
    'Who does it': 'Kto go wykonuje',
    '[Decide what stays](#decide): the app ID and the name':
        '[Ustal to, co zostaje na stałe](#decide): identyfikator aplikacji i nazwę',
    You: 'Ty',
    '[Upload a build](#upload) and create the app in App Store Connect':
        '[Prześlij kompilację](#upload) i utwórz aplikację w serwisie App Store Connect',
    'crossbind uploads, you fill in one form': 'crossbind przesyła, Ty wypełniasz jeden formularz',
    '[Write the store page](#store-page)': '[Napisz informacje o aplikacji](#store-page)',
    'You write files, crossbind sends them': 'Ty piszesz pliki, crossbind je wysyła',
    "[Answer App Store Connect's questions](#questions): price, privacy, rights":
        '[Odpowiedz na pytania serwisu App Store Connect](#questions): cena, prywatność, prawa',
    'You, on its site': 'Ty, w witrynie Apple',
    '[Prepare App Review](#review): a demo account, notes, a recording':
        '[Przygotuj się do App Review](#review): konto demonstracyjne, uwagi, nagranie',
    '[Try the TestFlight build](#try) as the reviewer will':
        '[Wypróbuj kompilację z TestFlight](#try) tak, jak podczas weryfikacji',
    'You, on a real device': 'Ty, na prawdziwym urządzeniu',
    '[Submit](#submit)': '[Zgłoś do weryfikacji](#submit)',
    'crossbind, when you run the command': 'crossbind, gdy uruchomisz polecenie',
    'Decide what stays': 'Ustal to, co zostaje na stałe',
    '**The app ID**, `app({ id })`. App Store Connect keeps it for good. Sign in with Apple and the links that open your app are tied to it too, so settle it before you set those up. Use a domain you own, reversed: `com.example.myapp`.':
        '**Identyfikator aplikacji**, `app({ id })`. App Store Connect zachowuje go na zawsze. Zależą od niego także Sign in with Apple i linki otwierające aplikację, więc ustal go, zanim je skonfigurujesz. Użyj własnej domeny zapisanej od końca: `com.example.myapp`.',
    '**The name in the store**, at most 30 characters. No other app may have it in the same language.':
        '**Nazwa w sklepie**, najwyżej 30 znaków. Żadna inna aplikacja nie może mieć jej w tym samym języku.',
    '**The name under the icon**, `app({ name })`. iOS shortens one that does not fit, and may drop its space. Look at it on a phone.':
        '**Nazwa pod ikoną**, `app({ name })`. iOS skraca nazwę, która się nie mieści, i może usunąć z niej spację. Sprawdź ją na telefonie.',
    'Then check the app against the [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/). Start with these four:':
        'Następnie porównaj aplikację z zasadami [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/). Zacznij od tych czterech:',
    'The app is finished: no demo, no beta, no placeholder text, no dead link (2.1, 2.2).':
        'Aplikacja jest gotowa: nie jest wersją demo ani beta, nie ma tekstów zastępczych ani martwych linków (2.1, 2.2).',
    'An app that lets people create an account lets them delete it too, inside the app (5.1.1).':
        'Aplikacja, w której można utworzyć konto, pozwala je też usunąć, w samej aplikacji (5.1.1).',
    "An app that signs people in with Google or another company's account also offers a login that lets them hide their email address, such as Sign in with Apple (4.8).":
        'Aplikacja z logowaniem przez konto Google lub innej firmy oferuje też metodę logowania, która pozwala ukryć adres e-mail, na przykład Sign in with Apple (4.8).',
    'The privacy policy is linked in the app as well as on its store page (5.1.1).':
        'Link do polityki prywatności jest w aplikacji, a nie tylko w informacjach o aplikacji w sklepie (5.1.1).',
    'Upload a build and create the app': 'Prześlij kompilację i utwórz aplikację',
    'Upload first, as the upload registers the app ID with Apple, and the form for a new app lists only registered ones:':
        'Najpierw prześlij kompilację, bo to przesyłanie rejestruje identyfikator aplikacji w Apple, a formularz nowej aplikacji pokazuje tylko zarejestrowane:',
    'Run it in a terminal. It stops at the missing app and opens App Store Connect. Choose **Apps › + › New App**, tick iOS, and macOS if the app goes there too, and pick your app ID as the bundle ID. The SKU is a name for your own records, which nobody else sees: the app ID will do. Then press Enter in the terminal, and the upload goes on without building again.':
        'Uruchom polecenie w terminalu. Zatrzyma się, bo aplikacji jeszcze nie ma, i otworzy App Store Connect. Wybierz **Apps › + › New App**, zaznacz iOS, a także macOS, jeśli aplikacja ma trafić i tam, i wybierz identyfikator aplikacji jako Bundle ID. SKU to nazwa na Twój własny użytek, której nikt inny nie widzi: wystarczy identyfikator aplikacji. Potem naciśnij Enter w terminalu, a przesyłanie potoczy się dalej bez ponownego budowania.',
    'Write the store page': 'Napisz informacje o aplikacji',
    'The page is a folder of files in your project, `store/app-store` ([its files](/guide/app-store/#listing)). A first release needs a description, keywords, a support address, a privacy policy address, a category, the age rating, a copyright line and screenshots.':
        'Informacje o aplikacji to folder z plikami w Twoim projekcie, `store/app-store` ([jego pliki](/guide/app-store/#listing)). Pierwsze wydanie wymaga opisu, słów kluczowych, adresu pomocy technicznej, adresu polityki prywatności, kategorii, klasyfikacji wiekowej, informacji o prawach autorskich i zrzutów ekranu.',
    "**Screenshots**: one set for the large iPhone (`APP_IPHONE_67`), one for the 13-inch iPad (`APP_IPAD_PRO_3GEN_129`) and one for the Mac (`APP_DESKTOP`). App Store Connect scales the iPhone's down for smaller ones: their tabs show the pictures faded, with 0 of 10, and that is fine. Show the app in use.":
        '**Zrzuty ekranu**: jeden zestaw dla dużego iPhone’a (`APP_IPHONE_67`), jeden dla 13-calowego iPada (`APP_IPAD_PRO_3GEN_129`) i jeden dla Maca (`APP_DESKTOP`). App Store Connect pomniejsza zestaw iPhone’a dla mniejszych modeli: ich karty pokazują wyblakłe obrazy i napis 0 of 10, i tak ma być. Pokaż aplikację w użyciu.',
    '**Copyright**: the year and the person or company that owns the app, as `2026 Example Ltd.` Apple adds the © sign.':
        '**Prawa autorskie**: rok oraz osoba lub firma, do której należy aplikacja, na przykład `2026 Example Ltd.` Znak © dodaje Apple.',
    'Then look at the page in App Store Connect. Change what you do not like in the files and send again: the next send replaces what you type there. The icon shows once a build is attached, which the release does.':
        'Potem obejrzyj stronę w serwisie App Store Connect. To, co Ci się nie podoba, zmień w plikach i wyślij je ponownie: następna wysyłka zastępuje to, co wpiszesz w serwisie. Ikona pojawia się po dołączeniu kompilacji, a to robi wydanie.',
    "Answer App Store Connect's questions": 'Odpowiedz na pytania serwisu App Store Connect',
    'Apple takes these on its site alone. crossbind cannot see all of them, so go through the list yourself:':
        'Apple przyjmuje te odpowiedzi tylko w swojej witrynie. crossbind nie widzi ich wszystkich, więc przejdź tę listę samodzielnie:',
    '**Pricing and Availability**: the price, 0 for a free app, and the countries.':
        '**Pricing and Availability**: cena, 0 dla bezpłatnej aplikacji, oraz kraje.',
    '**App Privacy**: each kind of data that the app, your server and the code you use collect. Then press **Publish**: answers that are only saved do not count.':
        '**App Privacy**: każdy rodzaj danych, które zbierają aplikacja, Twój serwer i używany kod. Potem kliknij **Publish**: odpowiedzi tylko zapisane się nie liczą.',
    "**App Information › Content Rights**: whether the app has or shows other people's content, and that you may use it.":
        '**App Information › Content Rights**: czy aplikacja zawiera lub pokazuje cudze treści i czy masz prawo ich używać.',
    "**Business**: the agreements Apple asks you to accept, and whether you are a trader under European Union law. A trader's address, phone and email show on the store page there.":
        '**Business**: umowy, o których akceptację prosi Apple, oraz to, czy w świetle prawa Unii Europejskiej jesteś przedsiębiorcą (trader). Adres, telefon i e-mail przedsiębiorcy są tam widoczne w informacjach o aplikacji.',
    "**App Compliance**: for China mainland, whether the app makes content with AI or needs a security assessment. An open answer holds the app back there alone ([Apple's page](https://developer.apple.com/help/app-store-connect/manage-compliance-information/view-china-mainland-compliance-information)).":
        '**App Compliance**: w przypadku Chin kontynentalnych, czy aplikacja tworzy treści z pomocą AI lub wymaga oceny bezpieczeństwa. Brak odpowiedzi wstrzymuje aplikację tylko tam ([strona Apple](https://developer.apple.com/help/app-store-connect/manage-compliance-information/view-china-mainland-compliance-information)).',
    "**App Store Version Release**, on the version's own page: whether an approved version goes out by itself or waits for you. By itself means that nobody asks you again.":
        '**App Store Version Release**, na stronie danej wersji: czy zatwierdzona wersja ukazuje się sama, czy czeka na Ciebie. Jeśli sama, nikt już o nic nie zapyta.',
    'Prepare App Review': 'Przygotuj się do App Review',
    'A person at Apple opens the app with nothing but what you send. Apple rejects a submission that leaves something out ([its list](https://developer.apple.com/help/app-review/before-submitting-for-review/complete-review)). Everything goes in `store/app-store/review_information/`:':
        'W Apple aplikację otwiera człowiek, który ma tylko to, co wyślesz. Apple odrzuca zgłoszenia, w których czegoś brakuje ([lista Apple](https://developer.apple.com/help/app-review/before-submitting-for-review/complete-review)). Wszystko trafia do `store/app-store/review_information/`:',
    '**Your contact details**, in `private.json`: name, phone and email. Keep this file out of Git.':
        '**Dane kontaktowe**, w `private.json`: imię i nazwisko, telefon i e-mail. Nie dodawaj tego pliku do Gita.',
    '**A demo account**, in `private.json` too, if the app has a login. It has to work every time, on several devices, until the review ends. A code sent by email or text message never reaches the reviewer, so give this one account a fixed code, and keep nothing of value in it.':
        '**Konto demonstracyjne**, także w `private.json`, jeśli aplikacja wymaga logowania. Musi działać za każdym razem, na kilku urządzeniach, do końca weryfikacji. Kod wysłany e-mailem lub SMS-em nigdy nie dotrze do osoby weryfikującej, więc nadaj temu jednemu kontu stały kod i nie trzymaj na nim niczego cennego.',
    '**Something to look at**: put sample content in that account, enough to reach every feature and every permission the app asks for.':
        '**Coś do obejrzenia**: umieść na tym koncie przykładowe treści, tak aby dało się dotrzeć do każdej funkcji i każdego uprawnienia, o które prosi aplikacja.',
    '**Notes**, in `notes.txt`: what the app is, how to sign in, where each permission is asked for, which services it uses and what you tested it on.':
        '**Uwagi**, w `notes.txt`: czym jest aplikacja, jak się zalogować, gdzie prosi o każde uprawnienie, z jakich usług korzysta i na czym została przetestowana.',
    '**A screen recording**, in `attachments/`: a minute that shows the main use and the permissions, one for iOS and one for macOS. Apple requires a video only of an app that needs other hardware, filmed with a camera. For any other app a recording helps where the main use takes more than opening it. Check it for your own location, messages and notifications.':
        '**Nagranie ekranu**, w `attachments/`: minuta, która pokazuje główne zastosowanie i uprawnienia, jedno nagranie dla iOS i jedno dla macOS. Apple wymaga filmu tylko od aplikacji, które potrzebują innego sprzętu, i musi on być nakręcony kamerą. W przypadku każdej innej aplikacji nagranie pomaga, gdy główne zastosowanie wymaga czegoś więcej niż jej otwarcia. Sprawdź, czy nie widać na nim Twojej lokalizacji, wiadomości i powiadomień.',
    '`crossbind store app-store --send` sends these too. Where the iOS and macOS apps differ, give each [its own notes and files](/reference/app/stores/#store-metadata-files).':
        '`crossbind store app-store --send` wysyła także te pliki. Jeśli aplikacje na iOS i macOS się różnią, daj każdej [własne uwagi i pliki](/reference/app/stores/#store-metadata-files).',
    'Try the TestFlight build': 'Wypróbuj kompilację z TestFlight',
    'The build TestFlight has is the one the reviewer gets. Install it on a real device, not a simulator, and follow your own notes line by line:':
        'Weryfikowana jest ta sama kompilacja, którą ma TestFlight. Zainstaluj ją na prawdziwym urządzeniu, nie w symulatorze, i wykonaj własne uwagi wiersz po wierszu:',
    'Sign out, then sign in with the demo account.': 'Wyloguj się, a potem zaloguj na konto demonstracyjne.',
    'Create a new account, and delete it.': 'Utwórz nowe konto i usuń je.',
    'Allow each permission, then refuse it: the app says what is missing and goes on.':
        'Przyznaj każde uprawnienie, a potem odmów: aplikacja mówi, czego brakuje, i działa dalej.',
    'Open every link of the store page and of the app.':
        'Otwórz każdy link w informacjach o aplikacji i w samej aplikacji.',
    'A fault you find here costs you an upload. The same fault costs a rejection once the reviewer finds it.':
        'Błąd znaleziony tutaj kosztuje jedno przesłanie. Ten sam błąd znaleziony podczas weryfikacji kosztuje odrzucenie.',
    Submit: 'Zgłoś do weryfikacji',
    'This attaches the newest TestFlight build, sends the page and hands each version to App Review. Apple reviews iOS and macOS apart, so one may go out before the other. It asks nothing first: when an agent works for you, have it wait for your word before this command.':
        'Polecenie dołącza najnowszą kompilację z TestFlight, wysyła informacje o aplikacji i przekazuje każdą wersję do App Review. Apple weryfikuje iOS i macOS osobno, więc jedna może się ukazać przed drugą. Polecenie o nic wcześniej nie pyta: jeśli pracuje dla Ciebie agent, każ mu przed nim czekać na Twoją zgodę.',
    'While a version waits or is in review, its build and its screenshots stay as they are, and so do the name, the subtitle, the privacy policy address, the categories and the age rating, which both platforms share. Keep your server up, and leave the demo account and its content alone.':
        'Dopóki wersja czeka lub jest weryfikowana, jej kompilacja i zrzuty ekranu pozostają bez zmian, podobnie jak nazwa, podtytuł, adres polityki prywatności, kategorie i klasyfikacja wiekowa, wspólne dla obu platform. Nie wyłączaj serwera i nie zmieniaj konta demonstracyjnego ani jego treści.',
    "To take it back, choose **App Review** in App Store Connect's sidebar, then the submission, then **Cancel Submission**. A later release starts the review over.":
        'Aby ją wycofać, wybierz **App Review** na pasku bocznym serwisu App Store Connect, potem zgłoszenie, a potem **Cancel Submission**. Późniejsze wydanie rozpoczyna weryfikację od nowa.',
    "After Apple's answer": 'Po odpowiedzi Apple',
    '**Approved**: the version goes out by itself, or once you press **Release This Version**. Allow a day for it to show in every country. Then turn off the fixed code of the demo account, and put the store link on your site.':
        '**Zatwierdzona**: wersja ukazuje się sama albo po kliknięciu **Release This Version**. Daj jej dzień, aby pojawiła się w każdym kraju. Potem wyłącz stały kod konta demonstracyjnego i umieść link do sklepu w swojej witrynie.',
    '**Rejected, and the reviewer missed something**: answer with **Reply to App Review**, on the App Review page. Say where to tap, or attach a recording. This needs no new build.':
        '**Odrzucona, bo coś umknęło podczas weryfikacji**: odpowiedz przez **Reply to App Review** na stronie App Review. Napisz, gdzie stuknąć, albo dołącz nagranie. Nowa kompilacja nie jest potrzebna.',
    '**Rejected, and the text or a picture is at fault**: cancel the submission, correct the files and run `crossbind release app-store` again.':
        '**Odrzucona z powodu tekstu lub obrazu**: anuluj zgłoszenie, popraw pliki i uruchom ponownie `crossbind release app-store`.',
    '**Rejected, and the app is at fault**: correct it, cancel the submission, upload a new build, try it, and release again. The version number may stay: each upload takes the next build number.':
        '**Odrzucona z powodu błędu aplikacji**: popraw go, anuluj zgłoszenie, prześlij nową kompilację, wypróbuj ją i wydaj ponownie. Numer wersji może pozostać ten sam: każde przesłanie dostaje następny numer kompilacji.',
};
