# @crossbind/extension-page-files

The system's picker for a page's file input, on macOS and Android.

It comes with `@crossbind/extension-app`: there is nothing to install or list.

## What it does

A page's file input opens the system's picker, with the types and the multiple choice the input asks for. The picker
closes as its page goes before its user picks: as another page replaces it, its origin ends or its window closes.

## Platforms

macOS and Android; the other webviews show their own picker.

## Replace or leave out

It holds the role `page-files`. An extension with `replaces: 'page-files'` takes it; `without: ['page-files']` in `crossbind.config.js` leaves it out. [The guide](https://crossbind.dev/guide/using-extensions/#replace) shows how, and [the reference](https://crossbind.dev/reference/extension-api/host/#the-host-s-own-extensions) what a replacement answers.

[The reference](https://crossbind.dev/reference/extension-api/page/#the-page-s-requests) has the hooks a replacement answers.
