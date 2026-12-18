# @crossbind/extension-files

The files the system opens the app with.

It comes with `@crossbind/extension-app`: there is nothing to install or list.

## Use

```js
import { app, events } from '@crossbind/extension-app/page';

events.on('open-files', ({ paths }) => openAll(paths));
openAll(await app.launchFiles());
```

## Options

`app({ fileTypes })` lists the types of files the app opens, as `[{ name: 'GeoJSON', extensions: ['geojson'] }]`. The page
gets those no extension's type takes. The app has this extension only where a type is listed.

## Platforms

macOS, Linux, Windows, iOS and Android.

## Replace or leave out

It holds the role `files`. An extension with `replaces: 'files'` takes it; `without: ['files']` in `crossbind.config.js` leaves it out. Leaving it out while `app({ fileTypes })` is set stops the build. [The guide](https://crossbind.dev/guide/using-extensions/#replace) shows how, and [the reference](https://crossbind.dev/reference/extension-api/host/#the-host-s-own-extensions) what a replacement answers.

[The reference](https://crossbind.dev/reference/app/links/#files) has each platform's rules.
