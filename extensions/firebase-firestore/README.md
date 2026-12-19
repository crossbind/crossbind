# @crossbind/extension-firebase-firestore

Cloud Firestore · Document storage

## Install

```sh
npx crossbind add @crossbind/extension-firebase-firestore
```

```js
import firebaseFirestore from '@crossbind/extension-firebase-firestore';

firebaseFirestore()
```

## Use

```js
import * as sdk from '@crossbind/extension-firebase-firestore/page';

await sdk.initialize({ appId, apiKey, projectId, senderId });
const path = 'notes/first';
await sdk.setDocument({ path, data: { title: 'Hello' }, merge: true });
const note = await sdk.getDocument({ path });
const stop = sdk.onDocument({ path }, renderNote, reportError);
onPageClose(stop);
```

[`@crossbind/extension-app/page`](https://crossbind.dev/reference/js/app/)
