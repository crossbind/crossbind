import '/crossbind.js';
import * as sdk from '@crossbind/extension-firebase-remote-config/page';
import { action, connect, el, report, value } from '../../ui/firebase.js';

action('fetch', async () => {
    const changed = await sdk.fetchAndActivate();
    el('state').textContent = changed ? 'Activated' : 'No new values';
    for (const id of ['text', 'flag', 'limit']) el(id + 'Result').textContent = 'Unread';
    report('Fetch finished. Read the active values.');
}, 'Fetch failed. Check connectivity and the fetch interval.');

for (const [id, read] of [['text', sdk.getString], ['flag', sdk.getBoolean], ['limit', sdk.getNumber]]) {
    const result = el(id + 'Result');
    el(id + 'Key').addEventListener('input', () => { result.textContent = 'Unread'; });
    action(id, async () => {
        const key = value(id + 'Key');
        result.textContent = 'Unread';
        result.textContent = JSON.stringify(await read({ key }));
        report('Active value read');
    }, 'Check the parameter key and try again.');
}
connect(sdk);
