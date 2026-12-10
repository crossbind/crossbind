# @crossbind/extension-zip

A Windows zip, for those who take no setup program.

It comes with `@crossbind/extension-app`: there is nothing to install or list.

## Use

```sh
npx crossbind app build -p windows
```

A Windows build writes a `.zip` of the signed app beside its folder. It registers nothing on the system.

## Platforms

Windows, x64 and arm64.

## Replace or leave out

An extension named `zip` with an installer takes its place, and `without: ['zip']` in `crossbind.config.js` leaves it out. [The reference](https://crossbind.dev/reference/extension-api/publishers/#installers) says what one gives.

[The reference](https://crossbind.dev/reference/app/installers/#installers) has every installer, and `app({ installers })` names those a build runs, as `['dmg']`.
