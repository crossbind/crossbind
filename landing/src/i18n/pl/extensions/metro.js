// The metro extension's page, its README (extensions/metro/README.md), in Polish, keyed by its English.
export default {
    metro: 'metro',
    "`crossbind(config)` around Metro's config, for React Native and Expo apps and Expo's web.":
        '`crossbind(config)` wokół konfiguracji narzędzia Metro, dla aplikacji React Native i Expo oraz wersji webowej Expo.',
    npm: 'npm',
    Source: 'Kod źródłowy',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'crossbind ma je jako zależność: nie trzeba niczego instalować ani dodawać do listy.',
    Use: 'Użycie',
    '`crossbind(config)` gives Metro a Promise of the config, which Metro and Expo wait for, so it wraps the others: a wrapper that adds to the config, as one for styles does, goes inside it.':
        '`crossbind(config)` przekazuje narzędziu Metro Promise z konfiguracją, na który czekają Metro i Expo, więc opakowuje pozostałe opakowania: to, które coś dodaje do konfiguracji, na przykład opakowanie dla stylów, trafia do jej środka.',
    "Expo's web": 'Wersja webowa Expo',
    "`expo start --web` and `expo export --platform web` run as they are. In an app with `react-native-web`, the config stages the web build's dependencies before Metro starts, the dev server serves the glue the page asks for, and an export puts `crossbind.js` and `crossbind.wasm` beside the page.":
        '`expo start --web` i `expo export --platform web` działają bez zmian. W aplikacji z `react-native-web` konfiguracja przygotowuje zależności kompilacji webowej przed uruchomieniem narzędzia Metro, serwer deweloperski udostępnia kod sklejający, o który prosi strona, a eksport umieszcza `crossbind.js` i `crossbind.wasm` obok strony.',
    Replace: 'Zastąpienie',
    'An extension named `metro` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        'Rozszerzenie o nazwie `metro` z własną integracją, wymienione w `crossbind.config.js`, zajmuje jego miejsce.',
};
