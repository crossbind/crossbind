import '/crossbind.js';
import * as sdk from '@crossbind/extension-onesignal/page';
import { action, el, report, start, value } from '../../ui/demo.js';

action('initialize', async () => {
    const appId = value('appId');
    if (!/^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i.test(appId)) return report('Enter a OneSignal app UUID.', true);
    await sdk.initialize({ appId });
    el('setup').hidden = true;
    el('workspace').hidden = false;
    report('OneSignal ready');
}, 'Could not initialize OneSignal.');

action('permission', async () => {
    const allowed = await sdk.requestPermission();
    el('state').textContent = allowed ? 'Allowed' : 'Not allowed';
    report(allowed ? 'Notifications allowed' : 'Notifications are off');
}, 'Could not request notification permission.');

action('login', async () => {
    const externalId = value('externalId');
    if (!externalId) return report('Enter an external ID.', true);
    await sdk.login({ externalId });
    report('External ID submitted');
});

action('logout', async () => {
    await sdk.logout();
    el('externalId').value = '';
    report('Logged out');
});

start({ appId: import.meta.env.VITE_ONESIGNAL_APP_ID });
