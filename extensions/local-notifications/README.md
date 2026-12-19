# @crossbind/extension-local-notifications

Local notifications · Scheduled reminders

## Install

```sh
npx crossbind add @crossbind/extension-local-notifications
```

```js
import localNotifications from '@crossbind/extension-local-notifications';

localNotifications()
```

## Use

```js
import * as sdk from '@crossbind/extension-local-notifications/page';

if (await sdk.requestPermission()) {
    await sdk.schedule({ id: 'break', title: 'Reminder', body: 'Take a break', at: Date.now() + 60000 });
}
```

[`@crossbind/extension-app/page`](https://crossbind.dev/reference/js/app/)
