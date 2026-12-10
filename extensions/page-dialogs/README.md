# @crossbind/extension-page-dialogs

A page's alert, confirm and prompt, as the system's dialogs.

It comes with `@crossbind/extension-app`: there is nothing to install or list.

## What it does

The page's `alert()`, `confirm()` and `prompt()` show as the system's own dialogs, under the app's name, or for a page
of an origin an extension serves under that origin's label, and the page waits for their answer, as in a browser.

## Platforms

macOS, iOS, Linux, Windows and Android.

## Replace or leave out

It holds the role `page-dialogs`. An extension with `replaces: 'page-dialogs'` takes it; `without: ['page-dialogs']` in `crossbind.config.js` leaves it out. [The guide](https://crossbind.dev/guide/using-extensions/#replace) shows how, and [the reference](https://crossbind.dev/reference/extension-api/host/#the-host-s-own-extensions) what a replacement answers.

[The reference](https://crossbind.dev/reference/extension-api/page/#the-page-s-requests) has the hooks a replacement answers.
