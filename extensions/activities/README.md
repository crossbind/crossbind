# @crossbind/extension-activities

Handoff on iOS and macOS, for the user activities the page sets and continues.

## Install

```sh
npx crossbind add @crossbind/extension-activities
```

That installs it with the app's package manager and lists it in the app's `crossbind.config.js`, with the types of the
user activities the app sets and continues:

```js
import activities from '@crossbind/extension-activities/crossbind.extension.js';

export default {
    target: { runtimeEnv: 'app' },
    extensions: [activities({ types: ['com.example.notes.edit'] })],
};
```

## Use

```js
import { events } from 'crossbind/app';
import { app } from '@crossbind/extension-activities/page';

await app.setUserActivity({ type: 'com.example.notes.edit', userInfo: { id: 7 } });
events.on('user-activity', ({ type, userInfo }) => open(type, userInfo));
```

## Platforms

iOS and macOS. Elsewhere `app.setUserActivity` rejects.

## Its own types alone

It declares the types its call lists and gets their activities. Another extension that declares types of its own gets
theirs, and two that declare one type stop the build.

[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#user-activities) has the rules of a type.
