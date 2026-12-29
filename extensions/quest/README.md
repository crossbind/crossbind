# @crossbind/extension-quest

An Android app in a window on Meta Quest headsets.

## Use

```js
import app from '@crossbind/extension-app';
import quest from '@crossbind/extension-quest';

export default {
    output: 'app',
    platforms: ['android'],
    extensions: [app({ id: 'dev.example.app' }), quest()],
};
```

[An app in a window on Quest](https://crossbind.dev/guide/virtual-reality/#quest)

[Enter VR from a Quest window](https://crossbind.dev/guide/virtual-reality/#hybrid)
