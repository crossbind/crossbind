import '/crossbind.js';
import * as sdk from '@crossbind/extension-revenuecat/page';
import { action, el, report, start, value } from '../../ui/demo.js';

function showAccess(info, message) {
    el('access').textContent = info.activeEntitlements.join(', ') || 'No active access';
    report(message);
}

async function plans() {
    const packages = await sdk.getOfferings();
    el('offers').replaceChildren();
    el('empty').textContent = packages.length ? 'Select a test purchase.' : 'No packages in the current offering.';
    for (const item of packages) {
        const buy = document.createElement('button');
        buy.className = 'primary';
        buy.textContent = 'Buy ' + item.productId + ' · ' + item.price;
        el('offers').append(buy);
        action(buy, async () => {
            showAccess(await sdk.purchase({ packageId: item.id }), 'Test purchase completed');
        }, 'Purchase canceled or failed. Refresh access to check.');
    }
    report('Packages loaded · ' + packages.length);
}

let stop;
function stopListening() {
    stop?.();
    stop = undefined;
    el('watch').textContent = 'Listen for changes';
}

action('watch', () => {
    if (stop) {
        stopListening();
        return report('Listener stopped');
    }
    stop = sdk.onCustomerInfoChanged(
        (info) => showAccess(info, 'Customer update received'),
        () => {
            stopListening();
            report('Listener disconnected. Start it again to retry.', true);
        },
    );
    el('watch').textContent = 'Stop listening';
    report('Listening for customer updates');
});
window.addEventListener('pagehide', stopListening);

action('configure', async () => {
    const apiKey = value('key');
    if (!apiKey.startsWith('test_')) return report('Use a public Test Store key (test_…).', true);
    await sdk.configure({ apiKey });
    el('setup').hidden = true;
    el('membership').hidden = false;
    el('access').textContent = 'Checking access…';
    try {
        showAccess(await sdk.getCustomerInfo(), 'Customer loaded');
    } catch {
        el('access').textContent = 'Access unknown';
        report('Could not load customer. Try Refresh access.', true);
    }
    await plans();
}, 'Could not connect or load plans. Check the key and offering.');

action('refresh', plans, 'Could not load packages. Check the current offering.');
action('info', async () => showAccess(await sdk.getCustomerInfo(), 'Access refreshed'), 'Customer lookup failed.');
action('restore', async () => showAccess(await sdk.restorePurchases(), 'Restore finished'), 'Could not restore purchases.');
action('login', async () => {
    const appUserId = value('user');
    if (!appUserId) return report('Enter a test user ID.', true);
    showAccess(await sdk.logIn({ appUserId }), 'Logged in');
}, 'Could not log in. Check the test user ID.');
action('logout', async () => {
    showAccess(await sdk.logOut(), 'Logged out');
    el('user').value = '';
}, 'Could not log out. Check whether you are already anonymous.');
start({ key: import.meta.env.VITE_REVENUECAT_TEST_KEY });
