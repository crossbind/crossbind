// The cpp extension's page, its README (extensions/cpp/README.md), in Polish, keyed by its English.
export default {
    cpp: 'cpp',
    'C and C++ headers, as crossbind binds them through SWIG, with the settings a library gives its own.':
        'Pliki nagłówkowe C i C++, tak jak crossbind udostępnia je JavaScriptowi przez SWIG, z ustawieniami, które biblioteka nadaje swoim.',
    npm: 'npm',
    Source: 'Kod źródłowy',
    "That installs it with the project's package manager and lists it in `crossbind.config.js`, where it takes where the project's headers are and what it binds:":
        'To instaluje je menedżerem pakietów projektu i wpisuje na listę w `crossbind.config.js`, gdzie przyjmuje informację, gdzie są pliki nagłówkowe projektu i co on udostępnia:',
    "A library that ships headers brings it from its own `crossbind.extension.js`, with what SWIG needs to read them, which reaches that library's headers alone: a project that imports only its libraries' headers installs nothing.":
        'Biblioteka dostarczająca pliki nagłówkowe przynosi je z własnego `crossbind.extension.js`, z tym, czego SWIG potrzebuje do ich odczytania, co dotyczy tylko plików nagłówkowych tej biblioteki: projekt, który importuje tylko pliki nagłówkowe swoich bibliotek, niczego nie instaluje.',
    Use: 'Użycie',
    "The project's own headers bind every function and class, a library's header what the app imports of it, and a SWIG module (`.i`) beside a header what it says. [crossbind-config.md](https://github.com/crossbind/crossbind/blob/main/docs/api/crossbind-config.md#c-and-c-headers) lists every setting, and [cpp-binding-rules.md](https://github.com/crossbind/crossbind/blob/main/docs/api/cpp-binding-rules.md) what binds.":
        'Własne pliki nagłówkowe projektu udostępniają każdą funkcję i klasę, plik nagłówkowy biblioteki to, co aplikacja z niego importuje, a moduł SWIG (`.i`) obok pliku nagłówkowego to, co w nim zapisano. [crossbind-config.md](https://github.com/crossbind/crossbind/blob/main/docs/api/crossbind-config.md#c-and-c-headers) wymienia każde ustawienie, a [cpp-binding-rules.md](https://github.com/crossbind/crossbind/blob/main/docs/api/cpp-binding-rules.md) to, co zostaje udostępnione.',
    Platforms: 'Platformy',
    "Every platform crossbind builds. On a Mac, `@crossbind/bridge-tools` runs SWIG and the preprocessor for every bridge but Android's, and the toolchain images run them for the rest. `crossbind doctor` checks that the bridge tools load.":
        'Każda platforma, dla której crossbind buduje. Na Macu `@crossbind/bridge-tools` uruchamia SWIG i preprocesor dla każdego mostu poza mostem Androida, a dla pozostałych uruchamiają je obrazy toolchaina. `crossbind doctor` sprawdza, czy narzędzia mostów się ładują.',
};
