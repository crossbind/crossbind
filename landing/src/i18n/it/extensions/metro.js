// The metro extension's page, its README (extensions/metro/README.md), in Italian, keyed by its English.
export default {
    metro: 'metro',
    "`crossbind(config)` around Metro's config, for React Native and Expo apps and Expo's web.":
        '`crossbind(config)` attorno alla configurazione di Metro, per le app React Native ed Expo e per il web di Expo.',
    npm: 'npm',
    Source: 'Codice sorgente',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'crossbind la include come dipendenza: non c’è nulla da installare né da elencare.',
    Use: 'Utilizzo',
    '`crossbind(config)` gives Metro a Promise of the config, which Metro and Expo wait for, so it wraps the others: a wrapper that adds to the config, as one for styles does, goes inside it.':
        '`crossbind(config)` fornisce a Metro una Promise della configurazione, che Metro ed Expo attendono, quindi avvolge gli altri: un wrapper che aggiunge qualcosa alla configurazione, come quello per gli stili, va al suo interno.',
    "Expo's web": 'Il web di Expo',
    "`expo start --web` and `expo export --platform web` run as they are. In an app with `react-native-web`, the config stages the web build's dependencies before Metro starts, the dev server serves the glue the page asks for, and an export puts `crossbind.js` and `crossbind.wasm` beside the page.":
        '`expo start --web` ed `expo export --platform web` funzionano così come sono. In un’app con `react-native-web`, la configurazione prepara le dipendenze della build web prima che Metro parta, il server di sviluppo serve il codice di raccordo (glue code) che la pagina chiede, e un’esportazione mette `crossbind.js` e `crossbind.wasm` accanto alla pagina.',
    Replace: 'Sostituire',
    'An extension named `metro` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        'Un’estensione chiamata `metro` elencata in `crossbind.config.js`, con una propria integrazione, ne prende il posto.',
};
