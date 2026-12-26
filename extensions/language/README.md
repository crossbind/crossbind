# @crossbind/extension-language

The language of an app whose page has several: it follows its user's system, or the one they choose in the app or in the
system's settings.

It comes with `@crossbind/extension-app`: there is nothing to install, and an app has it once its `crossbind.config.js`
lists its languages, the default first:

```js
app({ languages: ['en', 'tr', 'pt-BR'] })
```

## Use

```js
import { language } from '@crossbind/extension-app/page';

const { current, chosen, languages } = await language.read(); // 'tr', null, ['en', 'tr', 'pt-BR']
await language.choose('pt-BR');
await language.choose(null); // follows the system again
```

[The guide](https://crossbind.dev/guide/app-languages/) shows it in an app, and
[the reference](https://crossbind.dev/reference/js/app/#language) says how the language is chosen and kept.

## Replace or leave out

It holds the role `language`. An extension with `replaces: 'language'` takes it; `without: ['language']` in `crossbind.config.js` leaves it out. [The guide](https://crossbind.dev/guide/using-extensions/#replace) shows how, and [the reference](https://crossbind.dev/reference/extension-api/host/#the-host-s-own-extensions) what a replacement answers.
