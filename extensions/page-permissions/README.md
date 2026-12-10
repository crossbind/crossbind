# @crossbind/extension-page-permissions

What a page may use, such as the camera and the microphone.

It comes with `@crossbind/extension-app`: there is nothing to install or list.

## What it does

The page gets the devices `app({ permissions })` lists, such as the camera and the microphone, and the clipboard's text on a
user gesture, and nothing else, so the webview never asks the app's user anything itself. The system still asks for each
device.

## Options

`app({ permissions })` lists each device with the reason the system shows, as `{ camera: 'To scan barcodes' }`.

## Platforms

macOS, iOS, Linux, Windows and Android.

## Replace or leave out

It holds the role `page-permissions`. An extension with `replaces: 'page-permissions'` takes it; `without: ['page-permissions']` in `crossbind.config.js` leaves it out. Leaving it out while `app({ permissions })` is set stops the build. [The guide](https://crossbind.dev/guide/using-extensions/#replace) shows how, and [the reference](https://crossbind.dev/reference/extension-api/host/#the-host-s-own-extensions) what a replacement answers.

[The reference](https://crossbind.dev/reference/extension-api/page/#the-page-s-requests) has the hooks a replacement answers.
