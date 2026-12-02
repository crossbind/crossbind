// The metro extension's page, its README (extensions/metro/README.md), in Brazilian Portuguese, keyed by its English.
export default {
    metro: 'metro',
    "`crossbind(config)` around Metro's config, for React Native and Expo apps and Expo's web.":
        '`crossbind(config)` em volta da configuração do Metro, para apps React Native e Expo e para a web do Expo.',
    npm: 'npm',
    Source: 'Código-fonte',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'O crossbind a tem como dependência: não há nada para instalar nem listar.',
    Use: 'Uso',
    '`crossbind(config)` gives Metro a Promise of the config, which Metro and Expo wait for, so it wraps the others: a wrapper that adds to the config, as one for styles does, goes inside it.':
        '`crossbind(config)` dá ao Metro uma Promise da configuração, que o Metro e o Expo esperam, então ele envolve os outros: um wrapper que acrescenta algo à configuração, como um de estilos, fica dentro dele.',
    "Expo's web": 'A web do Expo',
    "`expo start --web` and `expo export --platform web` run as they are. In an app with `react-native-web`, the config stages the web build's dependencies before Metro starts, the dev server serves the glue the page asks for, and an export puts `crossbind.js` and `crossbind.wasm` beside the page.":
        '`expo start --web` e `expo export --platform web` rodam como estão. Em um app com `react-native-web`, a configuração prepara as dependências da compilação web antes de o Metro iniciar, o servidor de desenvolvimento serve o código de ligação que a página pede, e uma exportação coloca `crossbind.js` e `crossbind.wasm` ao lado da página.',
    Replace: 'Substituir',
    'An extension named `metro` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        'Uma extensão chamada `metro` que o `crossbind.config.js` lista, com uma integração própria, ocupa o lugar dela.',
};
