import '/crossbind.js';
import * as sdk from '@crossbind/extension-sentry/page';
import { action, el, report, start, value } from '../../ui/demo.js';

action('connect', async () => {
    const dsn = value('dsn');
    if (!dsn) return report('Enter the public DSN.', true);
    const url = new URL(dsn);
    if (url.protocol !== 'https:' || !url.username || url.password || url.pathname === '/') {
        return report('Use a public HTTPS DSN with a project ID.', true);
    }
    await sdk.initialize({ dsn });
    el('dsn').value = '';
    el('setup').hidden = true;
    el('workspace').hidden = false;
    report('Sentry initialized');
}, 'Check the public DSN and project settings.');

function clearResult() {
    el('result').hidden = true;
    el('eventId').textContent = '';
    el('state').textContent = 'No events yet';
}

for (const [button, label, capture] of [
    ['messageButton', 'Message', sdk.captureMessage],
    ['exceptionButton', 'Handled exception', sdk.captureException],
]) {
    action(button, async () => {
        clearResult();
        const message = value('message');
        if (!message) return report('Enter a sample message.', true);
        const id = await capture({ message });
        if (!id || /^[0-]+$/.test(id)) return report('No event ID returned.', true);
        el('state').textContent = label;
        el('eventId').textContent = id;
        el('result').hidden = false;
        report(label + ' captured by the SDK');
    }, 'Could not capture the event.');
}

action('dismiss', () => {
    clearResult();
    report('Result cleared');
});
start({ dsn: import.meta.env.VITE_SENTRY_DSN });
