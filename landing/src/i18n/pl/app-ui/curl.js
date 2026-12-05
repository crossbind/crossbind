// The curl demo apps (src/apps/curl.jsx) in Polish, keyed by the English.
export default {
    'No request is made: these are libcurl {version} parsers running in this tab.':
        'Żadne żądanie nie jest wysyłane: to parsery biblioteki libcurl {version} działające w tej karcie.',
    'A backslash before @': 'Ukośnik wsteczny przed @',
    'A port, then a backslash': 'Port, a po nim ukośnik wsteczny',
    'The same trick on ftp://': 'Ta sama sztuczka w ftp://',
    'The allowed host as a user name': 'Dozwolony host jako nazwa użytkownika',
    'The allowed host after #': 'Dozwolony host po #',
    'An @ after ?': 'Znak @ po ?',
    'The backslash trick the other way round': 'Sztuczka z ukośnikiem wstecznym na odwrót',
    'A backslash inside the host': 'Ukośnik wsteczny wewnątrz hosta',
    'No slashes after the scheme': 'Brak ukośników po schemacie',
    'The check rejects it: this browser cannot parse it':
        'Sprawdzenie go odrzuca: ta przeglądarka nie potrafi go sparsować',
    'The check stops it': 'Sprawdzenie go zatrzymuje',
    'Passes the check; libcurl refuses it: {error}': 'Przechodzi sprawdzenie; libcurl go odrzuca: {error}',
    'Passes the check; libcurl goes to {host} too': 'Przechodzi sprawdzenie; libcurl też trafia do hosta {host}',
    'Passes the check, and libcurl connects to {host}': 'Przechodzi sprawdzenie, a libcurl łączy się z hostem {host}',
    'Enter two host names, such as example.com.': 'Wpisz dwie nazwy hostów, na przykład example.com.',
    'Enter two different host names.': 'Wpisz dwie różne nazwy hostów.',
    "A server that checks a URL with JavaScript's URL parser and then fetches it with libcurl runs two parsers. Where they disagree, a URL can pass the check and send libcurl to a host the check never saw. Enter the host your check allows and one it must keep out: each URL below is parsed by libcurl {version}, with the flags curl_easy_perform uses, beside this browser's URL.":
        'Serwer, który sprawdza adres URL parserem URL z języka JavaScript, a potem pobiera go przez bibliotekę libcurl, uruchamia dwa parsery. Tam, gdzie się nie zgadzają, adres URL może przejść sprawdzenie i skierować bibliotekę libcurl do hosta, którego sprawdzenie nigdy nie widziało. Wpisz host, który dopuszcza Twoje sprawdzenie, i taki, który musi ono zatrzymać: każdy adres URL poniżej jest parsowany przez bibliotekę libcurl {version}, z flagami, których używa curl_easy_perform, obok obiektu URL tej przeglądarki.',
    'THE CHECK ALLOWS': 'SPRAWDZENIE DOPUSZCZA',
    'AND MUST KEEP OUT': 'I MUSI ZATRZYMAĆ',
    'Run both parsers': 'Uruchom oba parsery',
    'The check is the usual one: new URL(input).hostname must equal the allowed host. libcurl parses CURLOPT_URL with CURLU_GUESS_SCHEME and CURLU_NON_SUPPORT_SCHEME, so the host below is the one a transfer would connect to.':
        'Sprawdzenie jest typowe: new URL(input).hostname musi być równe dozwolonemu hostowi. libcurl parsuje CURLOPT_URL z CURLU_GUESS_SCHEME i CURLU_NON_SUPPORT_SCHEME, więc host poniżej to ten, z którym połączyłby się transfer.',
    '{count} of {total}': '{count} z {total}',
    'pass the check and send libcurl away from {host}':
        'adresy URL, które przechodzą sprawdzenie i kierują bibliotekę libcurl poza host {host}',
    'stopped by the check': 'adresy zatrzymane przez sprawdzenie',
    'pass the check, refused by libcurl': 'adresy, które przechodzą sprawdzenie, ale odrzuca je libcurl',
    'no URL': 'brak adresu URL',
    refused: 'odrzucono',
    'libcurl ends the host part at the first /, ? or # and reads what comes before its first @ as user information, so a backslash stays inside it. WHATWG URL parsers read a backslash in an http, https or ftp URL as a slash, which ends the host.':
        'libcurl kończy część hosta na pierwszym /, ? lub # i odczytuje to, co jest przed pierwszym @, jako informacje o użytkowniku, więc ukośnik wsteczny pozostaje w środku. Parsery URL WHATWG odczytują ukośnik wsteczny w adresie URL http, https lub ftp jako ukośnik, który kończy host.',
    'Run both parsers to see which URLs pass the check and where libcurl would go.':
        'Uruchom oba parsery, aby zobaczyć, które adresy URL przechodzą sprawdzenie i dokąd trafiłaby biblioteka libcurl.',
    'libcurl reads example.com\\ as a user name and connects to attacker.example. A WHATWG parser reads the backslash as a slash.':
        'libcurl odczytuje example.com\\ jako nazwę użytkownika i łączy się z attacker.example. Parser WHATWG odczytuje ukośnik wsteczny jako ukośnik.',
    'Capitals and the default port': 'Wielkie litery i port domyślny',
    'libcurl lowercases the scheme but keeps the host as written and keeps :443. A WHATWG parser lowercases the host and drops a default port.':
        'libcurl zamienia schemat na małe litery, ale zachowuje host w zapisanej postaci i zachowuje :443. Parser WHATWG zamienia host na małe litery i usuwa port domyślny.',
    'A backslash in the path': 'Ukośnik wsteczny w ścieżce',
    'libcurl keeps the backslash in the path. A WHATWG parser turns it into a second slash.':
        'libcurl zachowuje ukośnik wsteczny w ścieżce. Parser WHATWG zamienia go na drugi ukośnik.',
    'A host name in Japanese': 'Nazwa hosta po japońsku',
    'This libcurl is built without IDN support, so it keeps the name in UTF-8. Browsers convert it to punycode.':
        'Ta biblioteka libcurl jest zbudowana bez obsługi IDN, więc zachowuje nazwę w UTF-8. Przeglądarki konwertują ją na punycode.',
    'An IPv4 address in hex shorthand': 'Adres IPv4 w skróconym zapisie szesnastkowym',
    'Both parsers read 0x7f.1 as 127.0.0.1, a loopback address that a filter on the text 127.0.0.1 would miss.':
        'Oba parsery odczytują 0x7f.1 jako 127.0.0.1, adres pętli zwrotnej, który umknąłby filtrowi na tekst 127.0.0.1.',
    'A host of five numbers': 'Host z pięciu liczb',
    'libcurl takes 1.2.3.4.5 as a host name. The URL standard tries it as an IPv4 address and fails.':
        'libcurl przyjmuje 1.2.3.4.5 jako nazwę hosta. Standard URL próbuje odczytać go jako adres IPv4 i zawodzi.',
    'A space in the host': 'Spacja w hoście',
    'libcurl refuses it, and so does the URL standard; Chromium accepts it as a%20b.com.':
        'libcurl go odrzuca, tak samo jak standard URL; Chromium akceptuje go jako a%20b.com.',
    'An IPv6 address with a zone id': 'Adres IPv6 z identyfikatorem strefy',
    'libcurl reads the zone id, eth0. WHATWG URLs have no zone ids. This build has IPv6 off, so it parses the address but cannot connect to it.':
        'libcurl odczytuje identyfikator strefy, eth0. Adresy URL WHATWG nie mają identyfikatorów stref. Ta kompilacja ma wyłączone IPv6, więc parsuje adres, ale nie może się z nim połączyć.',
    'Dot segments': 'Segmenty kropkowe',
    'Both parsers remove them. CURLOPT_PATH_AS_IS keeps them in libcurl.':
        'Oba parsery je usuwają. CURLOPT_PATH_AS_IS zachowuje je w bibliotece libcurl.',
    'No scheme at all': 'Brak schematu',
    'libcurl guesses a scheme from the host name, as it does for any URL set with CURLOPT_URL: a name starting with ftp. gets ftp://, one without a known prefix gets http://. A browser needs a scheme.':
        'libcurl zgaduje schemat z nazwy hosta, tak jak dla każdego adresu URL ustawionego przez CURLOPT_URL: nazwa zaczynająca się od ftp. dostaje ftp://, a nazwa bez znanego prefiksu – http://. Przeglądarka wymaga schematu.',
    'A redirect to ..\\evil': 'Przekierowanie do ..\\evil',
    'Following a Location header, libcurl keeps the backslash in the path. A WHATWG parser reads it as a slash and climbs a directory.':
        'Podążając za nagłówkiem Location, libcurl zachowuje ukośnik wsteczny w ścieżce. Parser WHATWG odczytuje go jako ukośnik i przechodzi katalog wyżej.',
    'A reference from RFC 3986': 'Odwołanie z RFC 3986',
    'The example from RFC 3986, section 5.4.1: both parsers give http://a/g.':
        'Przykład z RFC 3986, sekcja 5.4.1: oba parsery dają http://a/g.',
    scheme: 'schemat',
    user: 'użytkownik',
    password: 'hasło',
    host: 'host',
    port: 'port',
    'connects to port': 'port połączenia',
    path: 'ścieżka',
    query: 'zapytanie',
    fragment: 'fragment',
    'zone id': 'identyfikator strefy',
    'refused: {error}': 'odrzucono: {error}',
    'no such part': 'brak takiej części',
    none: 'brak',
    PART: 'CZĘŚĆ',
    'THIS BROWSER': 'TA PRZEGLĄDARKA',
    'Enter a URL.': 'Wpisz adres URL.',
    "Paste a URL, and a Location header to follow if you like, to see every part libcurl reads next to what this browser's URL reads. Parts that differ are marked. The examples are known differences: backslashes, capitals and default ports, host names in other scripts, IPv4 shorthand, zone ids and redirects.":
        'Wklej adres URL i, jeśli chcesz, nagłówek Location, za którym ma podążyć przekierowanie, aby zobaczyć każdą część odczytaną przez bibliotekę libcurl obok tego, co odczytuje obiekt URL tej przeglądarki. Części, które się różnią, są oznaczone. Przykłady to znane różnice: ukośniki wsteczne, wielkie litery i porty domyślne, nazwy hostów w innych pismach, skrócony zapis IPv4, identyfikatory stref i przekierowania.',
    EXAMPLES: 'PRZYKŁADY',
    'LOCATION HEADER TO FOLLOW (OPTIONAL)': 'NAGŁÓWEK LOCATION DO PRZEKIEROWANIA (OPCJONALNIE)',
    'Parse with libcurl': 'Sparsuj biblioteką libcurl',
    'libcurl parses the URL with the flags it uses for CURLOPT_URL, CURLU_GUESS_SCHEME and CURLU_NON_SUPPORT_SCHEME, and a Location header with the ones it uses when it follows a redirect, CURLU_URLENCODE and CURLU_ALLOW_SPACE.':
        'libcurl parsuje adres URL z flagami, których używa dla CURLOPT_URL, czyli CURLU_GUESS_SCHEME i CURLU_NON_SUPPORT_SCHEME, a nagłówek Location z flagami, których używa przy wykonywaniu przekierowania, czyli CURLU_URLENCODE i CURLU_ALLOW_SPACE.',
    'LIBCURL FOLLOWS THE REDIRECT TO': 'LIBCURL WYKONUJE PRZEKIEROWANIE DO',
    'THIS BROWSER RESOLVES IT TO': 'TA PRZEGLĄDARKA ROZWIĄZUJE JE DO',
    'Only one parser accepts this URL.': 'Tylko jeden parser akceptuje ten adres URL.',
    '{count} of {total} parts differ.': 'Różniące się części: {count} z {total}.',
    'Both parsers read every part the same way.': 'Oba parsery odczytują każdą część tak samo.',
    'Parse a URL to see each part as libcurl and this browser read it.':
        'Sparsuj adres URL, aby zobaczyć każdą część tak, jak odczytują ją libcurl i ta przeglądarka.',
    'The format HTTP servers send (RFC 9110)': 'Format wysyłany przez serwery HTTP (RFC 9110)',
    'The obsolete RFC 850 format, with a two-digit year': 'Przestarzały format RFC 850 z dwucyfrowym rokiem',
    "C's asctime format, which has no zone: curl takes GMT":
        'Format asctime z języka C, bez strefy: curl przyjmuje GMT',
    'A date servers send to delete a cookie. curl reads a two-digit 70 as 2070, RFC 6265 as 1970':
        'Data, którą serwery wysyłają, aby usunąć plik cookie. curl odczytuje dwucyfrowe 70 jako 2070, a RFC 6265 jako 1970',
    'A zone written as its name: curl knows CEST, UTC+2': 'Strefa zapisana nazwą: curl zna CEST, UTC+2',
    'An offset after GMT: curl reads the time as plain GMT': 'Przesunięcie po GMT: curl odczytuje czas jako zwykły GMT',
    'ISO 8601, which curl_getdate does not read': 'ISO 8601, którego curl_getdate nie odczytuje',
    'A day February does not have: curl rolls it over to 2 March':
        'Dzień, którego nie ma luty: curl przenosi go na 2 marca',
    '{count} years': {
        one: '{count} rok',
        few: '{count} lata',
        many: '{count} lat',
        other: '{count} roku',
    },
    '{count} days': {
        one: '{count} dzień',
        few: '{count} dni',
        many: '{count} dni',
        other: '{count} dnia',
    },
    '{count} hours': {
        one: '{count} godzina',
        few: '{count} godziny',
        many: '{count} godzin',
        other: '{count} godziny',
    },
    '{count} minutes': {
        one: '{count} minuta',
        few: '{count} minuty',
        many: '{count} minut',
        other: '{count} minuty',
    },
    'Neither reads it': 'Żadne z nich jej nie odczytuje',
    'Only this browser reads it': 'Odczytuje ją tylko ta przeglądarka',
    'Only curl reads it': 'Odczytuje ją tylko curl',
    'Same instant': 'Ta sama chwila',
    '{gap} apart': 'Różnica: {gap}',
    'Enter at least one date.': 'Wpisz co najmniej jedną datę.',
    'Enter at most {count} dates.': {
        one: 'Wpisz najwyżej {count} datę.',
        few: 'Wpisz najwyżej {count} daty.',
        many: 'Wpisz najwyżej {count} dat.',
        other: 'Wpisz najwyżej {count} daty.',
    },
    'not a date': 'to nie data',
    'an unknown zone': 'nieznana strefa',
    "curl_getdate is how libcurl reads Last-Modified, Expires and cookie dates. Paste dates, one per line, to see what it makes of each next to this browser's Date.parse. They part ways on dates without a zone, on two-digit years such as 70, on zone names Date.parse does not know, and on ISO 8601.":
        'curl_getdate to sposób, w jaki libcurl odczytuje daty Last-Modified, Expires i plików cookie. Wklej daty, po jednej w wierszu, aby zobaczyć, co robi z każdą z nich, obok Date.parse tej przeglądarki. Rozchodzą się przy datach bez strefy, przy dwucyfrowych latach, takich jak 70, przy nazwach stref, których Date.parse nie zna, i przy ISO 8601.',
    'DATES, ONE PER LINE': 'DATY, PO JEDNEJ W WIERSZU',
    'Read the dates': 'Odczytaj daty',
    "read differently by curl_getdate and this browser's Date.parse":
        'daty odczytane inaczej przez curl_getdate i Date.parse tej przeglądarki',
    'Both columns are UTC. Date.parse reads a date without a zone as local time, here {zone}; curl_getdate reads it as GMT.':
        'Obie kolumny są w UTC. Date.parse odczytuje datę bez strefy jako czas lokalny, tutaj {zone}; curl_getdate odczytuje ją jako GMT.',
    'Read the dates to see each one through curl_getdate and through Date.parse.':
        'Odczytaj daty, aby zobaczyć każdą z nich przez curl_getdate i przez Date.parse.',
};
