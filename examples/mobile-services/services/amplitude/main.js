import '/crossbind.js';
import * as sdk from '@crossbind/extension-amplitude/page';
import { eventDemo } from '../../ui/events.js';

eventDemo({
    defaults: { key: import.meta.env.VITE_AMPLITUDE_API_KEY },
    initialize: (apiKey) => sdk.initialize({ apiKey }),
    send: sdk.track,
    identify: sdk.identify,
    reset: sdk.reset,
    flush: sdk.flush,
});
