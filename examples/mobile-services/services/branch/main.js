import '/crossbind.js';
import * as sdk from '@crossbind/extension-branch/page';
import { action, el, report, start, value } from '../../ui/demo.js';

function showReferral(params) {
    el('state').textContent = params?.['+clicked_branch_link'] ? 'Referral detected' : 'Session started';
    el('params').textContent = JSON.stringify(params ?? {}, null, 2);
}

action('initialize', async () => {
    const key = value('key');
    if (!/^key_(test|live)_.+/.test(key)) return report('Enter a Branch key.', true);
    showReferral(await sdk.initialize({ key }));
    el('setup').hidden = true;
    el('workspace').hidden = false;
    report('Session ready');
}, 'Session failed. Check the key and connection.');

action('handle', async () => {
    const url = value('url');
    if (!url.startsWith('https://') || !URL.canParse(url)) return report('Enter an HTTPS link.', true);
    showReferral(await sdk.handleUrl({ url }));
    report('Referral parameters updated');
}, 'Could not open this Branch link.');

action('identify', async () => {
    const userId = value('userId');
    if (!userId) return report('Enter a test user ID.', true);
    await sdk.setIdentity({ userId });
    report('Identity set');
});

action('logout', async () => {
    await sdk.logout();
    el('params').textContent = '';
    el('url').value = '';
    el('userId').value = '';
    el('state').textContent = 'Logged out';
    report('Identity cleared');
});

start({ key: import.meta.env.VITE_BRANCH_KEY });
