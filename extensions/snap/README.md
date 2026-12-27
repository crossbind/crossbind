# @crossbind/extension-snap

A Linux app's snap, strictly confined, for the Snap Store.

## Use

```sh
npx crossbind add @crossbind/extension-snap
```

```js
import app from '@crossbind/extension-app';
import snap from '@crossbind/extension-snap';

export default {
    name: 'my-app',
    extensions: [app({ id: 'com.example.myapp' }), snap({ plugs: ['camera'] })],
    output: 'app',
};
```

A Linux build then writes a `.snap` named after the app and its architecture beside the app's folder. It holds the app alone: WebKitGTK and GTK come from the GNOME runtime snap, which snapd installs with it.

Try it on a Linux machine with `sudo snap install --dangerous ./my-app-linux-x64.snap`, then send it to the Snap Store with [`snapStore()`](https://crossbind.dev/guide/snap-store/).

The Store updates the app. It keeps a prerelease, such as `1.2.3-beta.1`, to its `edge` and `beta` channels.

## Permissions

A snap reaches only what its plugs name. The app gets its windows, sound, network, sign-in and the user's files without asking. `plugs` adds others by [snapd's names](https://snapcraft.io/docs/supported-interfaces), as `camera` and `audio-record`. The user turns those two on, in the system's settings or with `sudo snap connect my-app:camera`, and opens the app again.

## Platforms

Linux, x64 and arm64.

## Replace or leave out

An extension named `snap` with an installer takes its place, and `without: ['snap']` in `crossbind.config.js` leaves it out. [The reference](https://crossbind.dev/reference/extension-api/publishers/#installers) says what one gives.
