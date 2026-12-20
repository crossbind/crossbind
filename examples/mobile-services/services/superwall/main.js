import '/crossbind.js';
import * as sdk from '@crossbind/extension-superwall/page';
import { action, el, report, start, value } from '../../ui/demo.js';

let count = 0;
action('connect', async () => {
    const apiKey = value('key');
    if (!apiKey) return report('Enter a public SDK key.', true);
    await sdk.configure({ apiKey });
    el('key').value = '';
    el('setup').hidden = true;
    el('workspace').hidden = false;
    report('Superwall configured');
}, 'Could not configure Superwall. Check your public SDK key.');

action('identify', async () => {
    const userId = value('user');
    if (!userId) return report('Enter a fictional user ID.', true);
    await sdk.identify({ userId });
    el('user').value = '';
    el('identity').textContent = 'Test ID set';
    report('Identity updated');
}, 'Could not identify this user.');

action('reset', async () => {
    await sdk.reset();
    el('user').value = '';
    el('identity').textContent = 'Identity reset';
    report('Identity reset');
}, 'Could not reset the identity.');

action('register', async () => {
    const placement = value('placement');
    if (!placement) return report('Enter a placement name.', true);
    await sdk.register({ placement });
    count += 1;
    el('state').textContent = String(count);
    report('Placement registered');
}, 'Registration failed. Check the placement and project.');

start({ key: import.meta.env.VITE_SUPERWALL_API_KEY, placement: import.meta.env.VITE_SUPERWALL_PLACEMENT });
