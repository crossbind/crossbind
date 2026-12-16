# @crossbind/extension-power

Tells a desktop page when the system sleeps and wakes.

It comes with `@crossbind/extension-app`: there is nothing to install or list.

## Use

```js
import { events } from '@crossbind/extension-app/page';

events.on('suspend', () => saveDraft());
events.on('resume', () => reconnect());
```

## Platforms

macOS, Linux and Windows, from the time the app's first window opens.

## Replace or leave out

It holds the role `power`. An extension with `replaces: 'power'` takes it; `without: ['power']` in `crossbind.config.js` leaves it out. [The guide](https://crossbind.dev/guide/using-extensions/#replace) shows how, and [the reference](https://crossbind.dev/reference/extension-api/host/#the-host-s-own-extensions) what a replacement answers.

[The reference](https://crossbind.dev/reference/js/app/#events-and-callbacks) has the app's other events.
