# @crossbind/extension-firebase-messaging

Firebase Cloud Messaging · Notification permissions, tokens and topics

## Install

```sh
npx crossbind add @crossbind/extension-firebase-messaging
```

```js
import firebaseMessaging from '@crossbind/extension-firebase-messaging';

firebaseMessaging({ environment: 'development' })
```

## Use

```js
import * as sdk from '@crossbind/extension-firebase-messaging/page';

await sdk.initialize({ appId, apiKey, projectId, senderId });
if (await sdk.requestPermission()) {
    const token = await sdk.getToken();
}
const stopMessages = sdk.onMessage(showMessage, reportError);
const stopOpened = sdk.onNotificationOpened(openMessage, reportError);
const stopTokens = sdk.onTokenRefresh(saveToken, reportError);
onPageClose(() => { stopMessages(); stopOpened(); stopTokens(); });
```

[`@crossbind/extension-app/page`](https://crossbind.dev/reference/js/app/)
