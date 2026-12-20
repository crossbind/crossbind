import '/crossbind.js';
import * as sdk from '@crossbind/extension-mixpanel/page';
import { eventDemo } from '../../ui/events.js';

eventDemo({
    defaults: { key: import.meta.env.VITE_MIXPANEL_TOKEN },
    initialize: (token) => sdk.initialize({ token }),
    send: sdk.track,
    identify: sdk.identify,
    reset: sdk.reset,
    flush: sdk.flush,
});
