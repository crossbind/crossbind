import '/crossbind.js';
import * as sdk from '@crossbind/extension-posthog/page';
import { eventDemo, value } from '../../ui/events.js';

eventDemo({
    defaults: { key: import.meta.env.VITE_POSTHOG_TOKEN, host: import.meta.env.VITE_POSTHOG_HOST },
    initialize: (token) => sdk.initialize({ token, host: value('host') || undefined }),
    send: sdk.capture,
    identify: sdk.identify,
    reset: sdk.reset,
    flush: sdk.flush,
});
