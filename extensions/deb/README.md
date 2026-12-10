# @crossbind/extension-deb

A Debian package for Linux, whose dependencies bring WebKitGTK.

It comes with `@crossbind/extension-app`: there is nothing to install or list.

## Use

```sh
npx crossbind app build -p linux
```

A Linux build writes a `.deb` named after the app beside its folder. Its dependencies bring the WebKitGTK and GTK the
app runs on, and whatever its extensions list.

## Platforms

Linux, x64 and arm64.

## Replace or leave out

An extension named `deb` with an installer takes its place, and `without: ['deb']` in `crossbind.config.js` leaves it out. [The reference](https://crossbind.dev/reference/extension-api/publishers/#installers) says what one gives.

[The reference](https://crossbind.dev/reference/app/installers/#installers) has every installer, and `app({ installers })` names those a build runs, as `['dmg']`.
