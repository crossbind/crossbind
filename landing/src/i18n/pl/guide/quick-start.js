// The guide's "Quick start" page (src/guide/pages/quick-start.js) in Polish, keyed by its English.
export default {
    'Quick start': 'Szybki start',
    'Prerequisites, a new project or an existing one, and your first call into C++.':
        'Wymagania wstępne, nowy lub istniejący projekt i pierwsze wywołanie kodu C++.',
    "Scaffold a new project, or add crossbind to an app you already have. Either way you end up with `crossbind()` in your bundler's config, a `crossbind.config.js` and a header you import from JavaScript.":
        'Utwórz szkielet nowego projektu albo dodaj platformę crossbind do aplikacji, którą już masz. W obu przypadkach otrzymasz `crossbind()` w konfiguracji bundlera, plik `crossbind.config.js` i plik nagłówkowy importowany w kodzie JavaScript.',
    'Rather try it first?': 'Wolisz najpierw wypróbować?',
    'The [tutorial](/tutorial/) runs in your browser with nothing to install: short steps from a first function to Rust and packages.':
        '[Samouczek](/tutorial/) działa w przeglądarce i niczego nie trzeba instalować: krótkie kroki od pierwszej funkcji po język Rust i pakiety.',
    Prerequisites: 'Wymagania wstępne',
    'The toolchains come as Docker images, so you need little on your machine:':
        'Łańcuchy narzędzi są dostarczane jako obrazy Docker, więc na komputerze potrzebujesz niewiele:',
    '**Docker**, for the WebAssembly, WASI and Android toolchains. The first build pulls the images. Without Docker, [Remote builds](/guide/remote-builds/) run them on another machine.':
        '**Docker** dla łańcuchów narzędzi WebAssembly, WASI i Android. Pierwsze budowanie pobiera obrazy. Gdy Docker jest niedostępny, [Zdalne budowanie](/guide/remote-builds/) uruchamia je na innej maszynie.',
    '**Node.js 24.20+**.': '**Node.js 24.20+**.',
    '**CMake 3.28+**, for mobile only.': '**CMake 3.28+**, tylko dla platform mobilnych.',
    '**Xcode** and **CocoaPods**, for iOS only, on a Mac. Xcode must find Node.js; see [React Native](/guide/react-native/#ios).':
        '**Xcode** i **CocoaPods**, tylko dla iOS, na komputerze Mac. Xcode musi znaleźć środowisko Node.js; zobacz [React Native](/guide/react-native/#ios).',
    '**A Rust toolchain** (`cargo` and the platform targets), only for Rust on iOS or macOS, or with `RUNNER=LOCAL`. Other builds run cargo in the image. See [Rust](/guide/rust/).':
        '**Łańcuch narzędzi Rust** (`cargo` i cele kompilacji dla platform), tylko dla kodu Rust w systemach iOS i macOS albo z `RUNNER=LOCAL`. Pozostałe kompilacje uruchamiają cargo w obrazie. Zobacz [Rust](/guide/rust/).',
    '**wasmtime**, only to run WASI output and the prebuilt `-standalone-wasi` tools.':
        '**wasmtime**, tylko do uruchamiania wyników WASI i gotowych narzędzi `-standalone-wasi`.',
    'Set it up with a coding agent': 'Konfiguracja z agentem kodującym',
    'Using a coding agent such as Claude Code, Codex, Cursor or Copilot? Paste this line into it. The agent installs the crossbind skill, adds crossbind to the project and checks one call from JavaScript, following [these instructions](/agent/prompt.md).':
        'Używasz agenta kodującego, takiego jak Claude Code, Codex, Cursor czy Copilot? Wklej mu ten wiersz. Agent instaluje umiejętność (skill) crossbind, dodaje platformę crossbind do projektu i sprawdza jedno wywołanie z kodu JavaScript zgodnie z [tymi instrukcjami](/agent/prompt.md).',
    'Prefer to do it yourself? Keep going.': 'Wolisz zrobić to samodzielnie? Czytaj dalej.',
    'A new project': 'Nowy projekt',
    'The scaffolder sets up the bundler with `crossbind()` and a starter `crossbind.config.js`. Answer the prompts; if unsure, pick Web, React and Vite. For a desktop or mobile app, pick Desktop and App, then follow [Apps](/guide/apps/).':
        'Generator konfiguruje bundler z `crossbind()` i początkowym plikiem `crossbind.config.js`. Odpowiedz na pytania; jeśli nie masz pewności, wybierz Web, React i Vite. W przypadku aplikacji desktopowej lub mobilnej wybierz Desktop i App, a potem przejdź do strony [Aplikacje](/guide/apps/).',
    'Arguments answer the prompts in order, for CI and scripts:':
        'Argumenty odpowiadają na pytania po kolei, na potrzeby CI i skryptów:',
    'Then install, start the dev server, and skip to [your first call](#first-call).':
        'Następnie zainstaluj zależności, uruchom serwer deweloperski i przejdź do sekcji [Pierwsze wywołanie](#first-call).',
    'An existing project': 'Istniejący projekt',
    "Install crossbind and add `crossbind()` to your bundler's plugins. Vite is shown here; Webpack, Rspack, Rsbuild, Rollup, esbuild, Bun and Next.js are on [Bundler plugins](/reference/extension-options/tools/), Metro on [React Native](/guide/react-native/#metro).":
        'Zainstaluj platformę crossbind i dodaj `crossbind()` do wtyczek bundlera. Tutaj pokazano narzędzie Vite; Webpack, Rspack, Rsbuild, Rollup, esbuild, Bun i Next.js są na stronie [Wtyczki bundlerów](/reference/extension-options/tools/), a Metro na stronie [React Native](/guide/react-native/#metro).',
    'Versions on this page': 'Wersje na tej stronie',
    'Install commands here follow the npm `{tag}` tag. When this page was built, that meant `{brand}@{release}` ([changelog]({changelog})) and `create-crossbind@{creator}`. To set up the same versions later, pin them:':
        'Polecenia instalacji na tej stronie korzystają z tagu npm `{tag}`. Gdy ta strona była budowana, oznaczało to `{brand}@{release}` ([lista zmian]({changelog})) i `create-crossbind@{creator}`. Aby później skonfigurować te same wersje, przypnij je:',
    '`crossbind()` reads `crossbind.config.js` from your project root. The minimal one sets `paths.config`, which every other path resolves from:':
        '`crossbind()` odczytuje plik `crossbind.config.js` z katalogu głównego projektu. Minimalny plik ustawia `paths.config`, od którego wyznaczane są wszystkie inne ścieżki:',
    'Everything else it takes: [Configuration](/reference/config/crossbind-config/).':
        'Wszystkie pozostałe opcje: [Konfiguracja](/reference/config/crossbind-config/).',
    'Your first call': 'Pierwsze wywołanie',
    'C++ lives in `src/native`. Declare the class in a header: the binder reads only headers.':
        'Kod C++ znajduje się w `src/native`. Zadeklaruj klasę w pliku nagłówkowym: generator bindingów czyta tylko pliki nagłówkowe.',
    'Import the header from your app and call it. The header module exports `initNative()`; one call starts every native module you imported. In a browser the module runs in a Web Worker by default, so each call returns a promise.':
        'Zaimportuj plik nagłówkowy w aplikacji i wywołaj jego kod. Moduł pliku nagłówkowego eksportuje `initNative()`; jedno wywołanie uruchamia wszystkie zaimportowane moduły natywne. W przeglądarce moduł domyślnie działa w Web Workerze, więc każde wywołanie zwraca Promise.',
    'First build': 'Pierwsze budowanie',
    'The first `npm run dev` compiles in Docker and takes a while. Later builds reuse the cache, and editing the header reloads the page.':
        'Pierwsze `npm run dev` kompiluje w kontenerze Docker i trwa dłuższą chwilę. Kolejne budowania korzystają z pamięci podręcznej, a edycja pliku nagłówkowego przeładowuje stronę.',
    'Build for production': 'Budowanie wersji produkcyjnej',
    "Your bundler's build compiles a release build through `crossbind()`.":
        'Budowanie w bundlerze tworzy przez `crossbind()` kompilację produkcyjną.',
    'Building for another platform? Each one has its own page: [Node.js](/guide/node/), [Edge](/guide/edge/), [Electron](/guide/electron/), [Apps](/guide/apps/), [React Native](/guide/react-native/) and [Executables](/guide/executables/).':
        'Budujesz dla innej platformy? Każda ma własną stronę: [Node.js](/guide/node/), [Edge](/guide/edge/), [Electron](/guide/electron/), [Aplikacje](/guide/apps/), [React Native](/guide/react-native/) i [Programy](/guide/executables/).',
    'Where to next': 'Co dalej',
    '[C++](/guide/cpp/): what binds, and the C++ and JavaScript types.':
        '[C++](/guide/cpp/): co jest udostępniane w kodzie JavaScript i jak odpowiadają sobie typy C++ i JavaScript.',
    '[Prebuilt libraries](/guide/prebuilt-libraries/): use a prebuilt library instead of compiling one.':
        '[Gotowe biblioteki](/guide/prebuilt-libraries/): użyj gotowej biblioteki zamiast kompilować własną.',
    '[Files](/guide/files/): where files live in the browser, in Node.js and on the edge.':
        '[Pliki](/guide/files/): gdzie są pliki w przeglądarce, w środowisku Node.js i na brzegu sieci.',
    '[Troubleshooting](/guide/troubleshooting/): when the first build fails.':
        '[Rozwiązywanie problemów](/guide/troubleshooting/): gdy pierwsze budowanie się nie powiedzie.',
    'Install commands here follow the default npm tag. When this page was built, that meant `{brand}@{release}` ([changelog]({changelog})) and `create-crossbind@{creator}`. To set up the same versions later, pin them:':
        'Polecenia instalacji na tej stronie korzystają z domyślnego tagu npm. Gdy ta strona była budowana, oznaczało to `{brand}@{release}` ([lista zmian]({changelog})) i `create-crossbind@{creator}`. Aby później skonfigurować te same wersje, przypnij je:',
};
