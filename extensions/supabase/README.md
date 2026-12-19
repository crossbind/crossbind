# @crossbind/extension-supabase

Supabase · Auth, database and realtime

## Install

```sh
npx crossbind add @crossbind/extension-supabase
```

```js
import supabase from '@crossbind/extension-supabase';

supabase()
```

## Use

```js
import * as sdk from '@crossbind/extension-supabase/page';

const client = await sdk.createClient({ url, publishableKey });
const { data, error } = await client.from('notes').select('id, title');
```

[`@crossbind/extension-app/page`](https://crossbind.dev/reference/js/app/)
