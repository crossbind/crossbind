# @crossbind/extension-page-drops

The paths of files dropped on a desktop page, which a web page never gets.

It comes with `@crossbind/extension-app`: there is nothing to install or list.

## What it does

When its user drops files on a desktop page, the page gets the event `drop`, `{ paths, x, y }`: their absolute paths,
which a web page never gets, and where they were dropped. The page's own `drop` event still fires, with its `File`s.

```js
import { events } from '@crossbind/extension-app/page';

events.on('drop', ({ paths }) => importAll(paths));
```

## Platforms

macOS, Linux and Windows.

## Replace or leave out

It holds the role `page-drops`. An extension with `replaces: 'page-drops'` takes it; `without: ['page-drops']` in `crossbind.config.js` leaves it out. [The guide](https://crossbind.dev/guide/using-extensions/#replace) shows how, and [the reference](https://crossbind.dev/reference/extension-api/host/#the-host-s-own-extensions) what a replacement answers.

[The reference](https://crossbind.dev/reference/extension-api/page/#the-page-s-requests) has the hooks a replacement answers.
