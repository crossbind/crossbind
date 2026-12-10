# @crossbind/extension-page-downloads

Where a page's downloads go, asking on macOS, iOS and Android and saving to Downloads on Linux.

It comes with `@crossbind/extension-app`: there is nothing to install or list.

## What it does

A download the page starts, as a link with the `download` attribute, asks where to save: in a save panel on macOS, in the system's
export sheet on iOS and in its save picker on Android. On Linux it goes to the user's Downloads folder.

## Platforms

macOS, iOS, Android and Linux; on Windows, WebView2 shows its own downloads.

## Replace or leave out

It holds the role `page-downloads`. An extension with `replaces: 'page-downloads'` takes it; `without: ['page-downloads']` in `crossbind.config.js` leaves it out. [The guide](https://crossbind.dev/guide/using-extensions/#replace) shows how, and [the reference](https://crossbind.dev/reference/extension-api/host/#the-host-s-own-extensions) what a replacement answers.

[The reference](https://crossbind.dev/reference/extension-api/page/#the-page-s-requests) has the hooks a replacement answers.
