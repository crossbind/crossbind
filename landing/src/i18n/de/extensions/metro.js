// The metro extension's page, its README (extensions/metro/README.md), in German, keyed by its English.
export default {
    metro: 'metro',
    "`crossbind(config)` around Metro's config, for React Native and Expo apps and Expo's web.":
        '`crossbind(config)` um die Konfiguration von Metro, für React-Native- und Expo-Apps und Expo im Web.',
    npm: 'npm',
    Source: 'Quelle',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'crossbind hat sie als Abhängigkeit: Es gibt nichts zu installieren oder einzutragen.',
    Use: 'Verwendung',
    '`crossbind(config)` gives Metro a Promise of the config, which Metro and Expo wait for, so it wraps the others: a wrapper that adds to the config, as one for styles does, goes inside it.':
        '`crossbind(config)` gibt Metro ein Promise der Konfiguration, auf das Metro und Expo warten, daher umschließt es die anderen: Ein Wrapper, der die Konfiguration ergänzt, wie einer für Styles, gehört in den Aufruf hinein.',
    "Expo's web": 'Expo im Web',
    "`expo start --web` and `expo export --platform web` run as they are. In an app with `react-native-web`, the config stages the web build's dependencies before Metro starts, the dev server serves the glue the page asks for, and an export puts `crossbind.js` and `crossbind.wasm` beside the page.":
        '`expo start --web` und `expo export --platform web` laufen unverändert. In einer App mit `react-native-web` stellt die Konfiguration die Abhängigkeiten des Web-Builds bereit, bevor Metro startet, der Entwicklungsserver liefert den Glue-Code, den die Seite anfordert, und ein Export legt `crossbind.js` und `crossbind.wasm` neben die Seite.',
    Replace: 'Ersetzen',
    'An extension named `metro` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        'Eine Erweiterung namens `metro`, die `crossbind.config.js` mit einer eigenen Integration auflistet, nimmt ihren Platz ein.',
};
