# @crossbind/extension-page-navigation

Loads the app's pages and the origins it lists, and opens other links the user follows in the browser.

It comes with `@crossbind/extension-app`, which has it in every app. An app that sets its options installs it and lists
it with them in `crossbind.config.js`:

```sh
npx crossbind add @crossbind/extension-page-navigation
```

```js
import pageNavigation from '@crossbind/extension-page-navigation';

export default {
    output: 'app',
    platforms: ['host'],
    outDir: 'release',
    extensions: [pageNavigation({ load: ['https://login.example.com'] })],
};
```

## What it does

The app's own pages load, and so do those of the origins `load` lists. A link to another origin that the
user follows opens in the default browser; any other navigation loads nothing. It also holds `page-authentication` and
answers nothing there, so the host cancels HTTP sign-ins and certificate errors; an extension that takes
`page-authentication` can answer them.

## Options

`load` lists the origins that load in the app, as `['https://login.example.com']`.

## Platforms

macOS, iOS, Linux, Windows and Android.

## Replace or leave out

It holds the roles `page-authentication` and `page-navigation`. An extension with `replaces: 'page-authentication'` takes that role alone, and this one keeps the rest; `without: ['page-navigation']` in `crossbind.config.js` leaves it out. [The guide](https://crossbind.dev/guide/using-extensions/#replace) shows how, and [the reference](https://crossbind.dev/reference/extension-api/host/#the-host-s-own-extensions) what a replacement answers.

[The reference](https://crossbind.dev/reference/extension-api/page/#the-page-s-requests) has the hooks a replacement answers.
