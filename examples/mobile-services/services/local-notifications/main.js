import '/crossbind.js';
import * as sdk from '@crossbind/extension-local-notifications/page';
import { action, el, report, start, value } from '../../ui/demo.js';

const id = 'crossbind-demo-break';

action('permission', async () => {
    el('schedule').disabled = true;
    el('access').textContent = 'Checking permission…';
    try {
        const allowed = await sdk.requestPermission();
        el('schedule').disabled = !allowed;
        el('access').textContent = allowed ? 'Permission granted' : 'Allow notifications in device settings.';
        report(allowed ? 'Notifications allowed' : 'Permission denied');
    } catch {
        el('access').textContent = 'Permission unknown';
        report('Could not request permission.', true);
    }
});

action('schedule', async () => {
    const seconds = Number(value('seconds'));
    const title = value('title');
    const body = value('body');
    if (!title || !body) return report('Enter a title and message.', true);
    if (!Number.isInteger(seconds) || seconds < 5 || seconds > 86400) {
        return report('Choose 5 to 86400 whole seconds.', true);
    }
    const at = Date.now() + seconds * 1000;
    await sdk.schedule({ id, title, body, at });
    el('state').textContent = 'Scheduled for ' + new Date(at).toLocaleString();
    report('Reminder scheduled');
}, 'Could not schedule. Check notification access.');

action('cancel', async () => {
    await sdk.cancel({ id });
    el('state').textContent = 'Reminder cleared';
    report('Cancellation requested');
}, 'Could not clear the reminder.');
start();
