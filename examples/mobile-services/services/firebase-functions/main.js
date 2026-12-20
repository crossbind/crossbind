import '/crossbind.js';
import * as sdk from '@crossbind/extension-firebase-functions/page';
import { action, connect, el, report, value } from '../../ui/firebase.js';

action('call', async () => {
    const name = value('name');
    const region = value('region') || undefined;
    el('result').textContent = '';
    el('state').textContent = 'Check request';
    let data;
    try {
        data = JSON.parse(value('data'));
    } catch {
        return report('Enter valid JSON.', true);
    }
    if (!data || typeof data !== 'object' || Array.isArray(data)) return report('Send a JSON object.', true);
    if (!name) return report('Enter a function name.', true);
    el('state').textContent = 'Request failed';
    const response = await sdk.call({ name, region, data });
    el('result').textContent = JSON.stringify(response, null, 2);
    el('state').textContent = 'Response received';
    report('Function completed');
}, 'Call failed. Check the name, region and access requirements.');

action('clearResult', () => {
    el('result').textContent = 'No response yet';
    el('state').textContent = 'Ready to compose';
    report('Response cleared');
});
connect(sdk);
