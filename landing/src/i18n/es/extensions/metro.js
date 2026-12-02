// The metro extension's page, its README (extensions/metro/README.md), in Spanish, keyed by its English.
export default {
    metro: 'metro',
    "`crossbind(config)` around Metro's config, for React Native and Expo apps and Expo's web.":
        '`crossbind(config)` alrededor de la configuración de Metro, para apps de React Native y Expo y para la web de Expo.',
    npm: 'npm',
    Source: 'Código fuente',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'crossbind la tiene como dependencia: no hay nada que instalar ni enumerar.',
    Use: 'Uso',
    '`crossbind(config)` gives Metro a Promise of the config, which Metro and Expo wait for, so it wraps the others: a wrapper that adds to the config, as one for styles does, goes inside it.':
        '`crossbind(config)` da a Metro una Promise de la configuración, que Metro y Expo esperan, así que envuelve a los demás: un wrapper que añade algo a la configuración, como uno para estilos, va dentro de él.',
    "Expo's web": 'La web de Expo',
    "`expo start --web` and `expo export --platform web` run as they are. In an app with `react-native-web`, the config stages the web build's dependencies before Metro starts, the dev server serves the glue the page asks for, and an export puts `crossbind.js` and `crossbind.wasm` beside the page.":
        '`expo start --web` y `expo export --platform web` se ejecutan tal cual. En una app con `react-native-web`, la configuración prepara las dependencias de la compilación web antes de que arranque Metro, el servidor de desarrollo sirve el código de unión que pide la página, y una exportación pone `crossbind.js` y `crossbind.wasm` junto a la página.',
    Replace: 'Reemplazar',
    'An extension named `metro` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        'Una extensión llamada `metro` que enumera `crossbind.config.js`, con una integración propia, ocupa su lugar.',
};
