# @crossbind/extension-page-location

navigator.geolocation on macOS, which WKWebView leaves out.

It comes with `@crossbind/extension-app`: there is nothing to install or list.

## What it does

A macOS page gets `navigator.geolocation`, which WKWebView does not give it, when `app({ permissions })` lists the location.
The system asks its user first.

## Options

`app({ permissions: { location } })` turns it on, with the reason the system shows, as `{ location: 'To show where you are' }`.

## Platforms

macOS alone.

## Replace or leave out

It holds the role `page-location`. An extension with `replaces: 'page-location'` takes it; `without: ['page-location']` in `crossbind.config.js` leaves it out. Leaving it out while `app({ permissions: { location } })` is set stops the build. [The guide](https://crossbind.dev/guide/using-extensions/#replace) shows how, and [the reference](https://crossbind.dev/reference/extension-api/host/#the-host-s-own-extensions) what a replacement answers.

[The reference](https://crossbind.dev/reference/extension-api/page/#the-page-s-requests) has the hooks a replacement answers.
