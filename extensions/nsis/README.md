# @crossbind/extension-nsis

A Windows setup program, which a Windows app updates itself from.

It comes with `@crossbind/extension-app`: there is nothing to install or list.

## Use

```sh
npx crossbind app build -p windows
```

A Windows build writes a `-setup.exe` named after the app beside its folder. It installs the app for the current user,
with a Start menu shortcut, its URL schemes and file types, and an uninstaller; Settings lists the app with
`package.json`'s `author` as its publisher. With a signing key in the environment, the setup program and its uninstaller
are signed. A Windows app that lists `updater()` updates itself from it.

## Platforms

Windows.

It carries NSIS 3.11's license (zlib, and MIT for its System plugin), whose stub and plugins the setup program holds, in
`third_party/nsis/`; provenance in its README.

## Replace or leave out

An extension named `nsis` with an installer takes its place, and `without: ['nsis']` in `crossbind.config.js` leaves it out. [The reference](https://crossbind.dev/reference/extension-api/publishers/#installers) says what one gives.

[The reference](https://crossbind.dev/reference/app/installers/#installers) has every installer, and `app({ installers })` names those a build runs, as `['dmg']`.
