# @crossbind/extension-shortcuts

The quick actions of a phone app's icon.

## Install

```sh
npx crossbind add @crossbind/extension-shortcuts
```

That installs it with the app's package manager and lists it in the app's `crossbind.config.js`, with the quick actions
of the app's icon:

```js
import shortcuts from '@crossbind/extension-shortcuts';

export default {
    output: 'app',
    platforms: ['host'],
    outDir: 'release',
    extensions: [shortcuts({ items: [{ type: 'new-note', title: 'New note' }] })],
};
```

## Use

```js
import { events } from '@crossbind/extension-app/page';

events.on('shortcut-item', ({ type }) => start(type));
for (const { type } of await events.held('shortcut-item')) start(type);
```

A TypeScript page has the event's types with `import type { ShortcutItem } from '@crossbind/extension-shortcuts/page';`.

## Platforms

iOS and Android.

## Its own quick actions alone

It declares the quick actions its call lists and gets their taps. Another extension that declares quick actions of its
own gets theirs, and two that declare one type stop the build.

[The reference](https://crossbind.dev/reference/app/links/#quick-actions) has what an item takes.
