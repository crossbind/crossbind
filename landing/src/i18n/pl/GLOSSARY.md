# Polish glossary

How the site speaks Polish. Every Polish string follows it, and a new term is added here before a page uses it.

## Voice

Sources opened for these decisions, 5 Dec 2026: the Polish Language Council's spelling and punctuation rules (Zasady
pisowni i interpunkcji polskiej, rjp.pan.pl, the 2024 text in force since 1 January 2026), Microsoft's Polish
localization style guide (aka.ms/polish-styleguide, 50 pages) and the Microsoft Terminology Collection's Polish file
(POLISH.tbx), pl.react.dev's translation guide (TRANSLATION.md, with its glossary), Vue's Polish docs
(vuejs-translations/docs-pl), Python's Polish docs (python/python-docs-pl), Firefox's Polish strings, QGIS's Polish
translation (qgis_pl.ts), Apple's and Google Play Console's Polish help pages, Polish Wikipedia and the National Centre
for Culture's note on pronouns and capitals (nck.pl, Zaimki i wielkie litery). Vue's Polish docs have no term list and
write a term several ways (hook 37 times, hak 25; binding as wiązanie, powiązanie and binding), so they count as usage,
never as a rule.

- Polish, with the locale `pl` (Node 25.8, ICU 78.2): four digits ungrouped and a no-break space (U+00A0) between
  thousands after that, a decimal comma, 1234 and 12 345,6, 65% with no space, and "30 listopada 2026", as `Intl`
  writes a date. A list ends with i and no comma before it: "Web, Android i iOS".
- The reader is ty, as Microsoft's guide (4.2.8), Firefox, Apple and Google write to a user, and an instruction is the
  imperative: "Dodaj kod C++ i Rust w razie potrzeby." A pronoun the verb already says is left out, as Microsoft's guide
  asks: "Możesz dodać…", never "Ty możesz dodać…". Where the reader's pronoun is written, it takes a capital, Ty,
  Twój, Twoja, Ciebie, Ci, Tobie: "Twoja aplikacja działa w przeglądarce." Polish developer docs split on it,
  pl.react.dev and Python's Polish docs writing it in lower case, Vue's Polish docs in capitals (61 to 7 in the strings
  aligned with English), so the platforms the reader uses decide: Microsoft's guide asks for the capital, and Firefox
  (204 to 0), Google (24 to 0) and Apple write it. German's du and Russian's вы are in lower case for the same reason
  read the other way: their developer docs and their norm agree there. The Polish Language Council leaves the capital
  to the writer (Zasady 8.1.3). The reflexive swój and się and the first person (nasz, my) are always in lower case:
  "Opublikuj swoją aplikację."
- A button, a link, a menu item and a demo's title are the imperative, as Microsoft, Firefox and Apple label their
  controls: Uruchom, Kopiuj, Zamknij, Resetuj, Zaloguj się, Wyloguj się, Rozpocznij, Wypróbuj, "Przeczytaj przewodnik".
  A state is a word, not a sentence: "Skopiowano", "Uruchamianie…", "Ładowanie…". Prose names a control by what it is
  and its label in „ ”, as Microsoft's guide puts a noun before a control's name (4.2.6): "Naciśnij przycisk „Uruchom”
  jeszcze raz."
- Capitals as Polish writes them: a heading, a page's title, a button and a menu item capitalize their first word and
  proper names alone ("Szybki start", "Wątki i workery", "Przeczytaj przewodnik"), and the word after a colon is in
  lower case, as Microsoft's guide asks.
- Nothing says the reader's gender, as Microsoft's guide (3.1) asks: no past tense of ty and no adjective about the
  reader, but the present tense, the passive or an impersonal form: "Nie pamiętasz hasła?", "Projekt został zbudowany",
  "Zaloguj się, aby kontynuować", never "Zbudowałeś", "jesteś zalogowany". People are named without gender where a
  natural wording exists ("dla osób, które nie chcą programu instalacyjnego"); elsewhere the generic masculine
  (programista, użytkownik, and testerzy, as Google Play Console names a testing track's testers), which Microsoft's
  guide reads as neutral in technical text, never a feminine form beside it, a slash or "(a)".
- Code is never translated, its comments and strings included. Commands, file names, package names, API names and config
  keys stay as they are, and so does the hero's terminal. A product's own label stays as the product shows it in
  English, in „ ”, a path's steps joined by ›: „Settings” › „Accounts” › „Manage Certificates”. An operating system's
  own places, which Windows and macOS show in Polish, take those names: menu Start, „Ustawienia systemowe”, folder
  „Aplikacje”.
- English terms follow Polish developer usage (pl.react.dev's glossary, the majority of Vue's and Python's Polish docs),
  then the platforms' own names (Apple, Google Play, Firefox), then Microsoft's Terminology where they lack a term, each
  for its own sense alone: Microsoft's struktura, punkt zaczepienia and proces roboczy are not what Polish developers
  call a framework, a hook or a worker, and its powiązanie is data binding, not a language binding. A term that stays
  English is a Polish noun with a gender and endings: hook, hooka, hooki; framework, frameworka; bundler, bundlera;
  binding, bindingu, bindingi; worker, workera, workery. On a page's first use, a Polish term the reader may know only in
  English takes it in parentheses: "funkcja zwrotna (callback)", "izolowane środowisko (sandbox)". The parentheses go in
  the first body sentence that uses it, never in a heading, a table cell or the page's description.
- A name takes no Polish ending and no apostrophe, as Microsoft's guide asks (4.2.6: "polecenia Worda" is an error): it
  stands alone where Polish needs no ending, as the subject of its sentence ("React działa w przeglądarce"), and a noun
  that says what it is goes before it in every other case, the accusative included, where Polish speakers would give a
  name an ending ("Zainstaluj bibliotekę React", "w bibliotece React", "z narzędziem Vite", "w języku Rust", "kod
  JavaScript"). The table of names below gives each kind its noun. A placeholder, inline code and a file name take one
  too: "biblioteka {name}", "w bibliotece {name}", "funkcja `initNative`", "plik `crossbind.config.js`". A name repeated
  in the same paragraph is shortened to its noun or a pronoun: "biblioteka", "w niej".
- A sentence with release data in it (a version, a count, the npm tag, a row only a published package brings) is a
  template in the page's source, `fill('…', values)`, and the catalog keys the template: translate the template, keep
  every placeholder, and translate the sentence a stable release shows as well as the beta one.
- A count's noun takes the form CLDR's rule for `pl` gives its number, each with its number: 1 plik, 2 pliki, 5 plików
  and 1,5 pliku (one: 1; few: 2–4, 22–24, 32–34; many: 0, 5–21, 25–31; other: a fraction). The catalog holds the four
  forms under the English plural (`PLURAL_FORMS` in src/i18n/index.js), and 0 takes many: "0 plików". An adjective beside
  the noun takes the form too: "1 gotowa biblioteka", "3 gotowe biblioteki", "16 gotowych bibliotek".
- A count the page does not mark takes a wording in which no word agrees with it: "Gotowe biblioteki: {count}",
  "Wszystkie biblioteki ({count}) →", "Maksymalna liczba plików w projekcie: {count}."
- Numbers and units: the `pl` locale's (1234, 12 345,6, 65%). A version keeps its points (2.0.0-beta.85), and a year, a
  port or an EPSG code is not grouped. A size or a time keeps the Latin units the demos' code prints, after a space, so a
  catalog's sentence and a result beside it agree: "19,6 KB", "1,2 s", "12 ms". A coordinate pair is "{x}; {y}", as each
  number takes a decimal comma. A size in pixels is written as the English writes it: 1024 × 768, 4032×3024.
- Punctuation and quotation marks are Polish's: „ ” with « » inside them, the full stop after the closing mark; a dash
  between clauses is an en dash with a space on each side ("Plik – to…"), and a range keeps it unspaced (2024–2026); no
  comma before the i, oraz or lub that closes a list ("Web, Android i iOS"), and a comma before a subordinate clause
  (że, który, aby, gdy), as Polish grammar asks and English does not. Where the code joins what it shows, Polish writes
  as English does: ", " between a list's items and a description's parts, "; " where English puts a semicolon, ": "
  between a label and its value, ". " after a sentence and a space between words (`separatorsOf` in src/i18n/index.js).
- A one-letter word (a, i, o, u, w, z) never ends a line, as Polish typesetting and Microsoft's guide (4.2.11: "w
  witrynie") keep it: the site joins it to the next word with a no-break space (U+00A0) as a Polish page shows a
  catalog's string (`typeset` in src/i18n/index.js), so the catalogs keep plain spaces. Inline code and a link's
  address keep their characters.
- Upper case through the page's language (`toLocaleUpperCase('pl')`): an English label in capitals is in Polish
  capitals, its diacritics kept (ŹRÓDŁO, ZAMKNIJ).
- Place names in sample data take their Polish names: Pekin, Tokio, Mumbaj, Nowy Jork.
- Privacy, Terms and License are translated for information, the English being binding, which each page says: "To
  tłumaczenie ma charakter informacyjny; wiążący jest tekst w języku angielskim."

## Terms

Every term Turkish decided, and the ones the Polish pages added.

| English | Polish |
|---|---|
| accelerator (a menu item's) | skrót klawiaturowy: "skróty klawiaturowe pozycji menu"; a browser's keyboard shortcuts are skróty klawiaturowe too |
| access key (a storage's) | klucz dostępu |
| addon (Node-API) | addon (m), addony: "natywny addon Node-API", as Node.js names it |
| agent (coding) | agent (m), agenci; agent AI where agent alone could read as a person; a coding agent is agent kodujący |
| amplification (XML entities) | amplifikacja: "limit amplifikacji", as Polish security writing names an amplification attack |
| anti-pattern | antywzorzec: "Antywzorce" as a section's heading |
| APNs sandbox | środowisko testowe (sandbox) |
| app | aplikacja (Microsoft, Apple, Google Play); a mobile one aplikacja mobilna |
| App Group (Apple) | grupa aplikacji (App Group) |
| area of use (a CRS's) | obszar zastosowania (QGIS) |
| as is (a license's) | „takie, jakie jest”: "OPROGRAMOWANIE JEST DOSTARCZANE „TAKIE, JAKIE JEST”" |
| asset catalog (Apple) | katalog zasobów (asset catalog) |
| attack names (billion laughs, quadratic blowup) | as written: "atak billion laughs" |
| attribute (Rust; a GIS feature's; XML) | atrybut (Microsoft, QGIS) |
| autoplay | automatyczne odtwarzanie |
| Back (Android's) | przycisk Wstecz, as Android labels it in Polish; a page takes it: przejąć przycisk Wstecz |
| balloon (a tray icon's notification on Windows) | dymek |
| band (a raster's) | kanał: "kanał rastra" (QGIS) |
| banner (a notification shown in front) | baner |
| bind, bound (a C++ or Rust name) | udostępnić w kodzie JavaScript, dostępny w kodzie JavaScript: "Publiczne składowe są dostępne w kodzie JavaScript"; powiązać is never used for it |
| binding | binding (m), bindingu, bindingi: "wygenerowane bindingi"; Microsoft's powiązanie is data binding and Python's wiązanie a name's binding, neither this sense |
| blob | Blob, as JavaScript names the object: "obiekt Blob" |
| breadth first | w kolejności wszerz |
| bridge (generated) | most (m): "wygenerowany most", as Polish names the bridge pattern (pl.wikipedia: Most (wzorzec projektowy)) |
| bucket (R2's) | bucket (m), do bucketu, w buckecie |
| budget (an error budget) | dopuszczalny błąd: "w granicach dopuszczalnego błędu"; a size budget is limit rozmiaru: "mieści się w limicie rozmiaru" |
| buffer (memory) | bufor (m), bufora: "bufor pamięci" (Microsoft) |
| build (verb) | budować, zbudować: "zbudować projekt", as Firefox's Polish strings and Polish C++ tooling say it; compile is kompilować |
| build (noun) | kompilacja (Microsoft): "kompilacja produkcyjna", "kompilacja webowa"; the act is budowanie: "budowanie trwa" |
| build number | numer kompilacji |
| bundle (a bundler's output), bundle id (Apple) | bundle (m), bundla: "bundle JavaScript"; Bundle ID, as Apple names it |
| bundler | bundler (m), bundlera (pl.react.dev) |
| cache | pamięć podręczna (Microsoft; Firefox 10 of 10, QGIS 33 of 37); to cache is zapisać w pamięci podręcznej |
| callback | funkcja zwrotna (pl.react.dev; Vue's Polish docs 24 of 57), with (callback) on a page's first use |
| cancel (a call's) | anulowanie; to cancel: anulować |
| caret (a version range) | zakres caret |
| Changelog | Lista zmian |
| certificate, certificate signing request (CSR) | certyfikat (Microsoft), żądanie podpisania certyfikatu (CSR), for which Microsoft has no entry |
| check (one `crossbind doctor` runs); it passes | kontrola; kończy się powodzeniem (VS Code) |
| checksum | suma kontrolna (Microsoft) |
| chroma subsampling | podpróbkowanie chrominancji; (chroma subsampling) on first use |
| client component (React) | komponent kliencki (client component) |
| compile (noun), compiler | kompilacja, kompilator (Microsoft; Python's Polish docs 16 of 16) |
| Conan store (`~/.crossbind/cache/conan/store`) | magazyn pakietów |
| config (a tool's) | konfiguracja: "konfiguracja narzędzia"; its file is plik konfiguracyjny |
| conformal, equal-area (projections) | wiernokątne, wiernopowierzchniowe (QGIS: „Stożkowe wiernokątne Lamberta”, „Azymutalne wiernopowierzchniowe Lamberta”) |
| console | konsola |
| constructor | konstruktor (Microsoft) |
| container | kontener (Microsoft) |
| context menu | menu kontekstowe |
| contour lines | warstwice (QGIS) |
| copyright notice, permission notice | informacja o prawach autorskich (Microsoft), informacja o zezwoleniu |
| coverage (GEOS, polygons that share borders) | pokrycie (QGIS: „Agreguj pokrycie”; Microsoft); (coverage) on first use |
| crate | crate (m), as Rust names it, an apostrophe before an ending as its final e is mute: crate'a, crate'y |
| crossbind app (the app that opens previews) | aplikacja crossbind |
| data files (assets) | pliki danych |
| declarer (of a package or crate) | deklarujący: "którykolwiek deklarujący" |
| decompress | dekompresować, zdekompresować (Microsoft); an archive is rozpakować |
| desktop (a platform) | desktop in a list item's platform tag, "(desktop)"; in prose komputer desktopowy, and a desktop page is strona na komputerze |
| destructor | destruktor (Microsoft) |
| dev server | serwer deweloperski (Vue's Polish docs, QGIS) |
| dialog buttons (OK, Cancel) | „OK” and „Cancel” in „ ”, as a product's own label |
| digest (a hash function's output) | skrót (Microsoft): "skrót SHA-256"; the function by its name: algorytm skrótu |
| dictionary (compression) | słownik (Microsoft) |
| Dock (macOS) | Dock, Docku: "menu w Docku" |
| Docs | Dokumentacja |
| download (a page's) | pobieranie, pobrania (the heading); Linux's Downloads folder is folder „Pobrane” |
| drop (files on a page) | upuszczanie; upuszczone pliki |
| Edit, View, Window (macOS menus) | „Edit”, „View” i „Window”, as the guide shows a product's own labels: "menu „Edit”, „View” i „Window”" |
| effect (React) | efekt (pl.react.dev) |
| element (XML) | element |
| encoding (text), code page | kodowanie, strona kodowa (Microsoft) |
| entitlements (Apple) | uprawnienia (entitlements) |
| entity (XML) | encja (Microsoft, pl.react.dev's "encje HTML"): encja zewnętrzna, encja parametryczna |
| entry (an extension's native code) | punkt wejścia |
| enum | typ wyliczeniowy: "typ wyliczeniowy `GEOSBufCapStyles`" |
| event stream | strumień zdarzeń |
| exception | wyjątek (Microsoft) |
| executable | plik wykonywalny (Microsoft); program where the page means what runs |
| exit code | kod zakończenia (VS Code) |
| export sheet (iOS) | arkusz eksportu |
| extension | rozszerzenie (Microsoft; Firefox 56 of 75) |
| facade (a typed wrapper) | fasada: "typowana fasada" |
| feature (a GIS vector record) | obiekt (QGIS) |
| file input (`<input type=file>`) | pole wyboru pliku |
| file manager | menedżer plików |
| flag (compiler) | flaga (Microsoft) |
| frame (zstd) | ramka (Microsoft) |
| framework | framework (m), frameworka, frameworki (pl.react.dev; Vue's Polish docs 46 of 50); Microsoft's struktura is not what developers say |
| free (a license's: "free under the MIT license") | bezpłatny i wolny, both, as the MIT license grants both: "bezpłatny i wolny na licencji MIT"; beside open source, bezpłatny alone |
| free (a price: a Free plan, a free Personal Team) | bezpłatny (Microsoft): "bezpłatny zespół Personal Team" |
| free (memory) | zwolnić: "zwolnić pamięć" |
| free function (C++) | wolna funkcja |
| Full reference: (a guide page's pointer) | Pełna dokumentacja: "Pełna dokumentacja: [Sklepy](/reference/app/stores/)." |
| garbage collector | mechanizm odśmiecania pamięci (garbage collector), as pl.wikipedia's Odśmiecanie pamięci names the process |
| geodesic, rhumb line | linia geodezyjna, loksodroma (Polish Wikipedia: Loksodroma) |
| glue code | kod sklejający (glue code) |
| graticule | siatka kartograficzna |
| Guide | Przewodnik (Microsoft) |
| handle (a native object's) | uchwyt (Microsoft): "uchwyt obiektu natywnego" |
| handler (a parser's callback) | procedura obsługi (Microsoft, pl.react.dev): "procedura obsługi początku elementu" |
| handshake (TLS) | uzgadnianie (Microsoft): "uzgadnianie TLS" |
| hash | skrót (Microsoft; Python's tablica skrótów): "funkcja skrótu" |
| header (a file format's: JPEG, gzip, a blob's) | nagłówek: "nagłówek JPEG" |
| header (C, C++) | plik nagłówkowy, always with plik (Python's Polish docs, pl.wikipedia: Plik nagłówkowy) |
| header (HTTP) | nagłówek HTTP; named ones: nagłówki COOP/COEP |
| heap (memory) | sterta (Microsoft); the stack is stos |
| held event | zatrzymane zdarzenie; to hold one: zatrzymać |
| helpers (a module's) | funkcje pomocnicze |
| hillshade | cieniowanie (QGIS): "cieniowanie rzeźby terenu" |
| holder (of a role) | rozszerzenie pełniące rolę: "rozszerzenie pełniące rolę `page-downloads`" |
| hook | hook (m), hooka, hooki (pl.react.dev; Vue's Polish docs 37 hook, 25 hak); Microsoft's punkt zaczepienia is not what developers say |
| idempotent | idempotentny (pl.react.dev) |
| image (a container's) | obraz (Microsoft): "obraz łańcucha narzędzi" |
| host (the app's native side) | host (m), hosta: "natywny host aplikacji" |
| host (a server that serves the site) | serwer |
| hot reload | przeładowywanie na gorąco (hot reload) (Microsoft) |
| import (verb) | importować (Microsoft) |
| installer | instalator (Microsoft, Firefox, Python); a setup program: program instalacyjny |
| intent (Android), intent filter | intencja, filtr intencji |
| issue (GitHub) | zgłoszenie (issue): "Otwórz zgłoszenie w serwisie GitHub" |
| JSON merge patch | łatka JSON merge patch |
| keychain | pęk kluczy, as macOS names it in Polish (Dostęp do pęku kluczy) |
| known issues (docs/known-issues.md) | znane problemy |
| layer (GIS) | warstwa (QGIS, Microsoft) |
| legacy provider (OpenSSL) | legacy provider, as OpenSSL names it: "dostawca legacy provider" is never written; "moduł legacy provider" |
| lesson, step (the tutorial's) | lekcja, krok (Microsoft) |
| liability, liable | odpowiedzialność, ponosić odpowiedzialność |
| library | biblioteka (Microsoft, pl.react.dev) |
| link (native code), linker | linkować, linkowanie; linker (m), linkera, as Polish developers say it (pl.wikipedia's Konsolidator names both; Microsoft's konsolidator is the formal one) |
| listing (a store's) | informacje o aplikacji w sklepie (Google Play Console) |
| loader (JavaScript) | moduł ładujący (Microsoft): "moduł ładujący JavaScript" |
| location (a device's) | lokalizacja |
| log (what a program writes) | log (m), logi: "logi budowania"; a log callback: funkcja zwrotna logów |
| loopback | pętla zwrotna |
| macro | makro (Microsoft) |
| menu bar | pasek menu |
| menu item, standard item, submenu | pozycja menu, pozycja standardowa, podmenu; a standard menu is menu standardowe |
| message (a call's) | komunikat |
| metadata | metadane (Microsoft) |
| middleware | middleware |
| modal loop | pętla modalna |
| Module (the reference page) | Moduł |
| mount | montować, zamontować: "zamontowany katalog" |
| multithreaded, single-threaded | wielowątkowy, jednowątkowy |
| mutex | mutex (m) |
| namespace (XML) | przestrzeń nazw (Microsoft) |
| native | natywny (Microsoft) |
| notarize (Apple) | poświadczyć, as Apple says in Polish ("aplikacja poświadczona przez Apple"); the step is poświadczanie |
| notification area (Windows) | obszar powiadomień |
| notification center (Apple) | centrum powiadomień |
| notification service extension, notification content extension | usługa powiadomień, rozszerzenie treści powiadomień |
| open panel, save panel (macOS) | panel otwierania, panel zapisywania |
| optional (`std::optional`) | wartość opcjonalna; in a sample's title, optional: "Błędy i optional" |
| out-parameter | parametr wyjściowy |
| output (a run's) | wynik; what a program prints: dane wyjściowe |
| overlay (GEOS: intersection, union, difference) | nakładanie (QGIS's Nakładki): "operacje nakładania" |
| overload | przeciążenie (Microsoft) |
| override point | punkt nadpisania |
| overview (a raster's) | piramida (QGIS's raster pyramids); (overview) on first use |
| package | pakiet (Microsoft; Python's Polish docs 73 of 97) |
| page alone, the (a function only a page calls) | tylko dla strony |
| page in front (of the window used last) | strona na pierwszym planie |
| page thread | wątek strony |
| page update, update of the page | aktualizacja strony |
| parse, parser | parsować, parser (m) (QGIS, Python's Polish docs) |
| peer dependency | zależność peer |
| picker (a system's) | okno wyboru; a save picker is okno wyboru miejsca zapisu |
| pitfalls (a page's section) | Pułapki |
| plain Rust | czysty Rust, as "czysty JavaScript" says vanilla JavaScript |
| playground | Piaskownica, the page's name too (Vue's Polish docs: Piaskownica Vue SFC); its address stays /pl/playground/; a sandbox is then izolowane środowisko |
| playbook (docs/playbooks) | playbook |
| plugin | wtyczka (Microsoft; QGIS 78 of 101, Vue's Polish docs 24 of 33) |
| pointer | wskaźnik (Microsoft); a Git LFS pointer file: wskaźnik Git LFS |
| port (a crossbind port) | Not used since ADR-0021 (8 Dec 2026): biblioteka (f), biblioteki, bibliotek; "biblioteki crossbind" where it must be told from another's. The guide page "Prebuilt libraries" is "Gotowe biblioteki". |
| post-quantum | postkwantowy: "kryptografia postkwantowa" |
| prebuilt | gotowy: "16 gotowych bibliotek"; wstępnie zbudowany in a sentence |
| predictor (compression) | predyktor, the word Polish uses for a predictor in statistics and signal coding; no Polish platform string names the TIFF one; (predictor) on first use |
| prerelease | wersja przedpremierowa (prerelease) |
| preview gate | bramka dostępu |
| principal class (iOS) | klasa główna |
| private key, public key | klucz prywatny, klucz publiczny (Microsoft) |
| probe extension | rozszerzenie próbne (probe) |
| production | produkcja; produkcyjny: "środowisko produkcyjne", "kompilacja produkcyjna" (Vue's Polish docs 32 of 39) |
| progressive, baseline (JPEG) | progresywny, podstawowy |
| projection, projected CRS | odwzorowanie, odwzorowany układ współrzędnych (QGIS) |
| promise | Promise (m), as JavaScript names it: "zwraca Promise" (Vue's Polish docs) |
| prompt (the line a reader pastes into their agent) | the reader's own words to the agent, in the imperative of ty: "Przeczytaj instrukcje pod adresem {url} i dodaj crossbind do tego projektu."; the word itself: prompty, Prompty as a label |
| proxy | serwer proxy; a JavaScript Proxy is obiekt pośredniczący (proxy) |
| public path (a bundler's) | ścieżka publiczna |
| publish (to an app store) | publikować, opublikować (Microsoft): "Publikowanie w sklepach z aplikacjami" |
| public (a package's headers or API) | publiczny: "publiczne pliki nagłówkowe"; public and private stay as C++ keywords for members |
| publisher (a store's extension) | wydawca |
| push, silent push, push token | wiadomość push, cicha wiadomość push, token push |
| quick action (an app icon's) | szybka czynność: "Szybkie czynności ikony aplikacji" |
| Quit (macOS) | „Quit” |
| recipe | przepis: "przepis Conan" |
| registry (npm, crates.io, container images) | rejestr (Microsoft, QGIS): "rejestr npm" |
| registry (the host's, `registry.events()`) | rejestr |
| release (a version) | wersja (Microsoft, Google Play) |
| release (putting one out), GitHub release | wydanie: "wydanie w GitHub Releases" |
| release train | pociąg wydań (release train) |
| relief, shaded relief | rzeźba terenu, cieniowana rzeźba terenu (QGIS) |
| repository | repozytorium (Microsoft) |
| reproject, reprojection | reprojekcja (QGIS): "reprojekcja do EPSG:3857"; the verb is przeliczyć do innego układu |
| Return, Escape (keys) | klawisz Return, klawisz Escape |
| roaming folder (Windows) | folder mobilny (roaming) |
| role (an extension's) | rola: "pełni rolę `menu`" |
| rollout, staged rollout | wdrażanie, wdrażanie etapowe (Google Play Console, Microsoft) |
| round trip (to the worker) | przejście w obie strony: "przejście do wątku worker i z powrotem" |
| route (an extension's), route handler (Next.js) | trasa; procedura obsługi trasy (route handler) |
| runner | runner (m), runnera, na runnerze: crossbind's build runner keeps the name its command and setting use (`crossbind runner`, `RUNNER`), as a CI runner does; Microsoft's Terminology has no runner, and Qt's and Vue's Polish strings say what a test runner does (uruchamianie testów, narzędzie wykonujące testy) |
| runtime (where code runs: a browser, Node.js) | środowisko uruchomieniowe (Microsoft; Vue's Polish docs) |
| runtime (the layer, run time) | czas działania: "w czasie działania"; the layer crossbind ships: warstwa uruchomieniowa |
| Runtime API (the page) | Runtime API |
| sample (the playground's) | przykład; the Samples menu reads Przykłady |
| sandbox | izolowane środowisko (sandbox), as the playground is Piaskownica; App Sandbox as Apple names it |
| SBOM | SBOM (m), indeclinable |
| scene (iOS) | scena |
| secret (CI) | sekret: "sekrety repozytorium" |
| second (a run's time) | s, the SI symbol after a no-break space: "Czas: 1,2 s" |
| secure context | bezpieczny kontekst |
| self-signed | z podpisem własnym (Microsoft): "certyfikat z podpisem własnym" |
| server component (React) | komponent serwerowy (server component) |
| service account | konto usługi (Microsoft) |
| share sheet, share extension | arkusz udostępniania, rozszerzenie udostępniania |
| ship | wydać, opublikować; dostarczać for files a package carries |
| side (the page side, the native side) | the titles are Kod strony and Część natywna, as strona alone reads as a page; in prose po stronie natywnej |
| sign in, sign out | zalogować się, wylogować się (Microsoft): Zaloguj się, Wyloguj się |
| sign-in (a way to sign in: GitHub, Apple) | metoda logowania |
| skill | umiejętność (skill): "umiejętność crossbind" on first use |
| slice (Rust) | wycinek (slice), as the Polish Rust book names it |
| sliver (a thin gap or overlap) | poligon szczątkowy (QGIS): "poligony szczątkowe" |
| slot (a pointer's, a module's) | gniazdo (Microsoft): "gniazdo wskaźnika" |
| snapshot (a preview's web build) | migawka (Microsoft) |
| socket | gniazdo sieciowe |
| spatial index, spatial filter | indeks przestrzenny (Microsoft, QGIS), filtr przestrzenny |
| specifier (an import's) | ścieżka importu |
| stack (memory) | stos (Microsoft) |
| standalone package | pakiet samodzielny (standalone) |
| static export (Next.js) | eksport statyczny |
| stream (data) | strumień (Microsoft): "strumieniowo" |
| streaming compile (wasm) | kompilacja strumieniowa (streaming compile) |
| string | ciąg znaków (pl.react.dev, Python's Polish docs); `std::string` as written |
| struct (C, C++) | struktura (Python's Polish docs, Microsoft): "struktura C"; a class is klasa |
| sublicense | udzielać sublicencji (Microsoft) |
| submission (a store's) | zgłoszenie (Microsoft): "zgłoszenie do weryfikacji" |
| tarball | archiwum tar (tarball) |
| target | cel; a platform built for: platforma docelowa |
| target triple | triplet celu |
| template (C++) | szablon (template) (Microsoft) |
| template (create-crossbind) | szablon: "Zacznij od szablonu" |
| tester | tester (m), testerzy, as Google Play Console names a testing track's testers |
| third-party | zewnętrzny (Firefox 13 of 13): "narzędzia zewnętrzne" |
| thread, main thread | wątek, wątek główny (Microsoft; Firefox 18 of 18) |
| tiepoint (GeoTIFF) | punkt wiążący, as photogrammetry names it |
| tile (an image's, a map's) | kafelek (Microsoft, QGIS) |
| token | token (Microsoft, QGIS, Firefox) |
| tool (a project's: Vite, Rsbuild, webpack…) | narzędzie (Microsoft): "narzędzie projektu" |
| toolchain | łańcuch narzędzi (toolchain) |
| tooltip | etykietka narzędzia |
| top frame | ramka najwyższego poziomu |
| track (Google Play) | ścieżka (Google Play Console): ścieżka testów, ścieżka produkcyjna |
| track (GPS, GPX) | ślad (QGIS: „Ślad z punktów nawigacyjnych”); a route is trasa, a waypoint punkt nawigacyjny (QGIS) |
| transliterate | transliterować |
| trash (the system's) | kosz |
| tray (the system's) | zasobnik systemowy |
| Try it (the tutorial's) | Wypróbuj (Microsoft) |
| Tutorial | Samouczek (Microsoft) |
| UI thread | wątek UI |
| uninstaller | deinstalator |
| union (C) | unia (Microsoft): "unia `PJ_COORD`" |
| upload, upload key | przesyłanie, klucz przesyłania (Google Play Console) |
| updater | moduł aktualizacji |
| upstream | projekt źródłowy (upstream) |
| user activity (Apple) | aktywność użytkownika |
| variadic | ze zmienną liczbą argumentów (Microsoft) |
| variant (a library's) | wariant (Microsoft) |
| view controller (iOS) | kontroler widoku |
| viewshed | pole widzenia (QGIS) |
| warning; problem (what a check finds) | ostrzeżenie; problem (VS Code) |
| warranty | gwarancja: "BEZ JAKIEJKOLWIEK GWARANCJI" |
| well-formed (XML) | poprawnie sformułowany (Microsoft) |
| widget | widżet |
| work directory (a recipe's) | katalog roboczy |
| worker, worker mode | worker (m), workera, workery, as developers say it; worker mode: tryb worker |
| workflow, job (GitHub Actions) | przepływ pracy (workflow) (Microsoft), zadanie (job) |
| workspace (npm, pnpm) | obszar roboczy (workspace) (Microsoft) |
| cheat sheet | ściągawka (Microsoft) |
| isolate (V8, on the edge) | izolowana instancja (isolate): no Polish developer text found names it, and „izolat” appears in none |
| origin (web) | źródło, as Firefox („Nieznane źródło”) and Microsoft; cross-origin isolation: izolacja między źródłami (cross-origin isolation) |
| staging folder (`paths.build`) | folder pośredni |
| trailers (HTTP) | nagłówki końcowe (trailers) |
| world (WIT) | świat (world): "świat (world) `wasi:http/service`" |
| notices (`--notices`) | informacje o licencjach: "plik z informacjami o licencjach" |
| provenance (npm) | zapis pochodzenia (provenance) |
| meta package | metapakiet |
| stub out | zastąpić zaślepką |
| count the page does not mark ({count} commands) | "Polecenia: {count}", "(liczba takich bibliotek: {count})", by the Voice |
| features (Cargo) | flagi funkcji (features), as Microsoft names feature flags; a language feature: funkcja języka (the Rust site's Polish) |
| lockfile | plik blokady wersji: "Wersje i plik blokady wersji" |
| inline table (TOML) | tabela wbudowana (inline table) |
| commit (git) | zatwierdzić w repozytorium (Microsoft: zatwierdzać, zatwierdzenie) |
| ambient module (TypeScript) | deklaracja modułu ambient |
| autolinking (React Native) | automatyczne łączenie (autolinking) |
| prebuild (Expo) | generowanie projektów natywnych; the command keeps its name, `expo prebuild` |
| crate root | poziom główny crate'a |
| Apple silicon | czip Apple, as Apple's Polish pages: "komputer Mac z czipem Apple" |
| placeholder (in a config value) | symbol zastępczy (Microsoft) |
| webview (the system's) | systemowy komponent WebView; Android System WebView and WebView2 Runtime as their makers name them |
| tray icon | ikona w zasobniku systemowym (Microsoft) |
| reference (the site's Reference) | dokumentacja referencyjna, as the menu names it: "w dokumentacji referencyjnej"; a link's text where the English says "the reference": "[dokumentacja referencyjna](/reference/…)" |
| draft release (GitHub) | szkic wydania |
| ad hoc (signing) | doraźnie (ad hoc): "podpisuje aplikację doraźnie (ad hoc)" |
| staple (a notarization ticket) | dołączyć bilet poświadczenia |
| signing identity (Apple) | tożsamość podpisywania kodu |
| timestamp (Authenticode) | znacznik czasu (Microsoft) |
| Play Console | Konsola Play, as Google's Polish help names it: "w Konsoli Play"; its menu labels stay in English in „ ” |
| Partner Center | Centrum partnerskie, as Microsoft Learn's Polish pages name it: "w Centrum partnerskim"; its labels stay in English in „ ” |
| tenant (Entra ID) | dzierżawa (Microsoft) |
| age ratings | klasyfikacje wiekowe (Microsoft Learn, Google Play Console) |
| certification (a store's review) | certyfikacja: "przesłać do certyfikacji" (Microsoft Learn) |
| keystore | magazyn kluczy |
| release notes | informacje o wersji (Google Play Console) |
| pull request | pull request (m), pull requesta, as GitHub, which has no Polish interface, names it |
| versionCode | kod wersji (versionCode) (Google Play Console) |
| internal testing track | ścieżka testów wewnętrznych (Google Play Console) |
| keychain (the system's, on any OS) | systemowy magazyn poświadczeń, as Microsoft names a credential store; macOS's own is pęk kluczy |
| draft (Google Play) | wersja robocza (Google Play Console) |
| App Review | App Review, Apple's name for its review: "przekazać wersję do weryfikacji App Review" |
| required reason API (Apple) | interfejsy API wymagające podania powodu (required reason APIs) |
| privacy manifest (Apple) | manifest prywatności |
| universal purchase (Apple) | zakup uniwersalny |
| phased release (Apple) | udostępnianie etapowe |
| provisioning profile | profil aprowizacyjny |
| screenshot | zrzut ekranu |
| wrapper (a package or function around a library) | opakowanie; a wrapper function: funkcja opakowująca |
| dataset (GDAL) | zbiór danych (QGIS) |
| georeferencing | georeferencja (QGIS) |
| slope, aspect, roughness (DEM) | nachylenie, ekspozycja, szorstkość (QGIS) |
| elevation model | model wysokościowy (QGIS) |
| virtual raster | raster wirtualny (QGIS) |
| polygon | poligon (QGIS) |
| buffer (geometry), cap style, join style | bufor; styl zakończenia, styl połączenia (QGIS) |
| predicate (spatial) | predykat (QGIS) |
| prepared geometry (GEOS) | przygotowana geometria |
| hole, shell (a polygon's) | dziura, pierścień zewnętrzny (QGIS) |
| reentrant | wielobieżny (reentrant), as Polish computer science names it |
| out-parameter | parametr wyjściowy |
| overlay (GIS) | nakładanie (overlay) |
| blob (a codec's compressed bytes, LERC) | blob (m), bloba: "nagłówek bloba"; the JavaScript object stays obiekt Blob |
| luma | luminancja: "próbkowanie luminancji" |
| tie point (GeoTIFF) | punkt wiążący |
| scaffolder (create-crossbind) | generator: "Generator konfiguruje bundler"; to scaffold a project: utworzyć szkielet projektu |
| debug, release (a build type) | debug, release, as `buildType` writes them, after the noun and uninflected: "kompilacja release", "w kompilacji debug", "plik `.apk` w wersji release" |
| NoData (a raster's) | wartość braku danych (QGIS, in 53 of its 94 strings; it keeps NoData in GDAL's option names): "brak danych: -9999"; (NoData) on first use |
| validity mask (a raster's) | maska poprawności (QGIS, which also writes maska walidacji, a word for a check rather than for a mask of valid pixels) |
| datum | układ odniesienia (QGIS); a datum transformation is transformacja współrzędnych (QGIS) |
| ground control point (GCP) | punkt kontrolny (QGIS: „Tabela punktów kontrolnych”) |
| Tissot's indicatrix | elipsa zniekształceń Tissota (Polish Wikipedia: Twierdzenia Tissota) |
| offset curve (GEOS) | krzywa przesunięta (QGIS: „Przesunięte linie”, „Przesuń krzywą”) |
| convex hull, concave hull | otoczka wypukła, otoczka wklęsła (QGIS; Microsoft for otoczka wypukła) |
| Delaunay triangulation, Voronoi diagram | triangulacja Delone, diagram Woronoja (QGIS) |
| map pin | pinezka (Microsoft: a location marker on a map) |
| certification authority (CA) | urząd certyfikacji (Microsoft) |
| self-signed certificate | certyfikat z podpisem własnym (Microsoft) |
| friendly name (a certificate's) | przyjazna nazwa (Microsoft) |
| key exchange | wymiana kluczy (Microsoft) |
| entity bomb (XML) | bomba encji, from encja (Microsoft): "Bomby encji trafiają na limit amplifikacji" |
| symbolic link, hard link | dowiązanie symboliczne, dowiązanie twarde (Polish Wikipedia; Qt Creator's Polish); Microsoft's link symboliczny is the Windows word |
| chunk (PNG) | fragment (Microsoft: a specified amount of data) |
| entry (an archive's) | wpis (Microsoft) |
| access point (a compressed file's index) | punkt dostępu, Microsoft's word for a network's, here a place to start reading |
| channel (an extension's: `app:part`, opened by the app) | kanał (m): "kanał `app:part`" |
| consumer (a project that uses a library) | projekt korzystający z biblioteki |
| contribution (to a channel) | wkład (m), wkłady |
| interlaced (PNG) | z przeplotem (Microsoft: obraz GIF z przeplotem) |
| lossless, lossy | bezstratny, stratny (Microsoft: kompresja bezstratna, kompresja stratna; QGIS, Qt) |
| incremental (a decoder) | przyrostowy (Microsoft: synchronizacja przyrostowa; Qt: wyszukiwanie przyrostowe) |
| strip (TIFF) | pas (Microsoft: pas trójkątów): "16-wierszowe pasy" |
| preset (an encoder's) | ustawienie wstępne; Firefox writes ustawienie alone, which beside an encoder's other settings would not say which |
| threshold | próg (Microsoft) |
| sticker (a chat's) | naklejka (Microsoft) |
| effort (an encoder's) | wysiłek (Microsoft) |
| launcher (a program that starts another) | program uruchamiający |
| main export (a package's) | główny eksport |
| packager (an extension's: it makes a form, as a `.dmg` or an MSIX package, from an output) | moduł pakujący (m), moduły pakujące |
| part (an app's, `app:part`) | część (f): "natywna część aplikacji" |
| workspace root | katalog główny obszaru roboczego |
| action sheet (iOS) | arkusz akcji: "okna dialogowe, arkusze akcji" |
| browser engine, web engine | silnik przeglądarki |
| global shortcut (a keyboard's, system-wide) | globalny skrót klawiaturowy |
| main process (Electron, Electrobun) | proces główny |
| native view | widok natywny: "widoki natywne" |
| spec (a TypeScript or Nitro spec) | specyfikacja: "specyfikacja TypeScript" |
| start at login | uruchamianie przy logowaniu |
| store review | weryfikacja w sklepie: "bez weryfikacji w sklepie"; App Review keeps its name |
| update without a store | aktualizacja bez sklepu |
| vs (in a comparison's title) | as written: "crossbind vs {tool}"; a heading keeps the name in the nominative: "Kiedy sprawdzi się {tool}" |

## Names

The noun that goes before a name where Polish would give the name an ending (Voice).

| A name of | Noun | Example |
|---|---|---|
| crossbind | platforma | "z platformą crossbind"; as a subject, alone: "crossbind kompiluje…" |
| a library (React, zlib, GDAL, OpenSSL) | biblioteka | "Zainstaluj bibliotekę React", "w bibliotece zlib" |
| a build tool or bundler (Vite, webpack, Rsbuild, Rollup, esbuild, Metro) | narzędzie | "z narzędziem Vite" |
| a framework (Electron, React Native, Next.js, Expo) | framework | "we frameworku Electron"; an app built with it: aplikacja Electron |
| a language (C++, Rust, JavaScript, TypeScript) | język; its code: kod | "w języku Rust", "kod JavaScript", "biblioteka C++" |
| a runtime (Node.js, Bun, Deno) | środowisko | "w środowisku Node.js" |
| an operating system (Android, iOS, macOS, Windows, Linux) | system | "w systemie Android", "dla systemu iOS" |
| a browser (Chrome, Safari, Firefox) | przeglądarka | "w przeglądarce Safari" |
| a service or registry (GitHub, npm, crates.io, Docker Hub) | serwis; rejestr for a registry | "w serwisie GitHub", "w rejestrze npm" |
| a serverless platform (Cloudflare Workers, Vercel Edge, Deno Deploy) | platforma | "na platformie Cloudflare Workers"; one deployed script there is a Worker, inflected as worker: "w Workerze" |
| a package manager (pnpm, Yarn) | menedżer pakietów | "z menedżerem pakietów pnpm" |
| a cloud service (crossbind cloud, Cloud Run, Azure Container Apps) | usługa | "w usłudze crossbind cloud", as Microsoft writes "w usłudze OneDrive" |
| an IDE (Xcode, Android Studio) | środowisko | "w środowisku Xcode", "ze środowiska Android Studio"; a project of it, uninflected: "projekt Xcode" |
| a device (iPhone, iPad, Mac) | urządzenie; komputer for a Mac | "na urządzeniu iPad", "na komputerze Mac" |
| a web console (App Store Connect) | serwis | "w serwisie App Store Connect"; Google's and Microsoft's consoles take their Polish names (Konsola Play, Centrum partnerskie) |
| a store (App Store, Google Play, Microsoft Store) | sklep | "w sklepie App Store" |
| a package, a file, a function, a command | pakiet, plik, funkcja, polecenie | "pakiet `@crossbind/extension-zlib`", "polecenie `npm install`" |

## Release notes

| English | Polish |
|---|---|
| Highlights | Najważniejsze zmiany |
| Breaking changes | Zmiany powodujące niezgodność (Microsoft) |
| Migration notes | Uwagi o migracji |
| Fixes | Poprawki (Microsoft) |
| Known limitations | Znane ograniczenia |
| None. / None known. | Brak. / Brak znanych. |
| What is in it, Upgrading (entries before the notes) | Co zawiera, Aktualizacja |
