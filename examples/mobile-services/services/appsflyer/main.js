import '/crossbind.js';
import { device } from '@crossbind/extension-app/page';
import * as sdk from '@crossbind/extension-appsflyer/page';
import { eventDemo, value } from '../../ui/events.js';
import { el } from '../../ui/demo.js';

const ios = device.platform === 'ios';
el('apple').hidden = !ios;

eventDemo({
    defaults: { key: import.meta.env.VITE_APPSFLYER_DEV_KEY, appleAppId: import.meta.env.VITE_APPSFLYER_APPLE_APP_ID },
    initialize(devKey) {
        if (!ios) return sdk.start({ devKey });
        const appleAppId = value('appleAppId');
        if (!/^\d+$/.test(appleAppId)) throw new Error('Missing numeric Apple app ID');
        return sdk.start({ devKey, appleAppId });
    },
    send: sdk.logEvent,
    identify: sdk.setCustomerUserId,
});
