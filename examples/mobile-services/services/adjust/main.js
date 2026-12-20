import '/crossbind.js';
import * as sdk from '@crossbind/extension-adjust/page';
import { action, el, report, start, value } from '../../ui/demo.js';

let count = 0;
el('production').addEventListener('change', () => {
    const production = el('production').checked;
    el('state').textContent = production ? 'Production' : 'Sandbox';
    el('connect').textContent = production ? 'Start in production' : 'Start in sandbox';
});

action('connect', async () => {
    const appToken = value('key');
    if (!appToken) return report('Enter the app token.', true);
    const sandbox = !el('production').checked;
    await sdk.initialize({ appToken, sandbox });
    el('state').textContent = sandbox ? 'Sandbox' : 'Production';
    el('key').value = '';
    el('setup').hidden = true;
    el('workspace').hidden = false;
    report('Adjust initialized');
}, 'Could not start Adjust. Check the app token.');

for (const enabled of [true, false]) {
    action(enabled ? 'enable' : 'disable', async () => {
        await sdk.setEnabled({ enabled });
        el('send').disabled = !enabled;
        el('collection').textContent = enabled ? 'Enabled' : 'Disabled';
        report(enabled ? 'Collection enabled' : 'Collection disabled');
    }, 'Could not update collection settings.');
}

action('send', async () => {
    const eventToken = value('event');
    if (!eventToken) return report('Enter an event token.', true);
    await sdk.trackEvent({ eventToken });
    count += 1;
    el('count').textContent = String(count);
    report('Event submitted to Adjust');
}, 'Could not submit the event. Check the event token.');

start({ key: import.meta.env.VITE_ADJUST_APP_TOKEN, event: import.meta.env.VITE_ADJUST_EVENT_TOKEN });
