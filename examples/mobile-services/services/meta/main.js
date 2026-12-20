import '/crossbind.js';
import * as sdk from '@crossbind/extension-meta/page';
import { action, el, report, start, value } from '../../ui/demo.js';

let count = 0;

action('initialize', async () => {
    const appId = value('appId');
    const clientToken = value('clientToken');
    if (!/^\d+$/.test(appId) || !clientToken) return report('Enter the numeric app ID and client token.', true);
    await sdk.initialize({ appId, clientToken });
    el('setup').hidden = true;
    el('workspace').hidden = false;
    report('App events ready');
}, 'Check the app ID and client token.');

action('logEvent', async () => {
    const name = value('name');
    if (!name) return report('Enter an event name.', true);
    const text = value('params');
    const params = text ? JSON.parse(text) : undefined;
    await sdk.logEvent({ name, params });
    count += 1;
    el('state').textContent = count === 1 ? '1 event' : count + ' events';
    report('Event logged');
}, 'Event failed. Check the name and JSON object.');

action('flush', async () => {
    await sdk.flush();
    report('Flush requested');
});

start({ appId: import.meta.env.VITE_META_APP_ID, clientToken: import.meta.env.VITE_META_CLIENT_TOKEN });
