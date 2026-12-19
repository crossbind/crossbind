# @crossbind/extension-firebase-storage

Cloud Storage for Firebase · File storage

## Install

```sh
npx crossbind add @crossbind/extension-firebase-storage
```

```js
import firebaseStorage from '@crossbind/extension-firebase-storage';

firebaseStorage()
```

## Use

```js
import * as sdk from '@crossbind/extension-firebase-storage/page';

await sdk.initialize({ appId, apiKey, projectId, senderId });
const file = { bucket: 'example.firebasestorage.app', path: 'notes/hello.txt' };
await sdk.upload({ ...file, base64: 'SGVsbG8=', contentType: 'text/plain' });
const url = await sdk.getDownloadURL(file);
```

[`@crossbind/extension-app/page`](https://crossbind.dev/reference/js/app/)
