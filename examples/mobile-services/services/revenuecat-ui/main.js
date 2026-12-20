import '/crossbind.js';
import * as sdk from '@crossbind/extension-revenuecat-ui/page';
import { action, el, report, start, value } from '../../ui/demo.js';

let unsubscribe;
let updates = 0;

function stop() {
    unsubscribe?.();
    unsubscribe = undefined;
    el('listener').textContent = 'Listener off';
    el('watch').textContent = 'Start listening';
}

action('connect', async () => {
    const apiKey = value('key');
    if (!apiKey.startsWith('test_')) return report('Use a public Test Store key.', true);
    await sdk.configure({ apiKey, appUserId: value('user') || undefined });
    el('key').value = '';
    el('user').value = '';
    el('setup').hidden = true;
    el('workspace').hidden = false;
    report('Test Store configured');
}, 'Could not configure RevenueCat. Check the Test Store key.');

action('watch', () => {
    if (unsubscribe) {
        stop();
        return report('Listener stopped');
    }
    unsubscribe = sdk.onCustomerInfoChanged(({ activeEntitlements }) => {
        el('state').textContent = activeEntitlements.join(', ') || 'No active access';
        updates += 1;
        el('listener').textContent = 'Listening · updates received ' + updates;
        report('Customer update received');
    }, () => {
        stop();
        report('Listener disconnected. Start it again to retry.', true);
    });
    el('watch').textContent = 'Stop listening';
    el('listener').textContent = 'Listening';
    report('Listening for customer changes');
});
window.addEventListener('pagehide', stop);

action('paywall', async () => {
    await sdk.presentPaywall();
    report('Paywall requested');
}, 'Could not open the paywall. Check the current offering.');

action('center', async () => {
    await sdk.presentCustomerCenter();
    report('Customer Center requested');
}, 'Could not open Customer Center. Check the project settings.');

start({ key: import.meta.env.VITE_REVENUECAT_TEST_KEY });
