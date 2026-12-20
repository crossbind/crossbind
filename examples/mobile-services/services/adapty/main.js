import '/crossbind.js';
import * as sdk from '@crossbind/extension-adapty/page';
import { action, el, report, start, value } from '../../ui/demo.js';

let selected;

function showAccess(profile) {
    el('state').textContent = profile.activeAccessLevels.join(', ') || 'No active access';
}

function clearSelection() {
    selected = undefined;
    el('review').hidden = true;
    el('selection').textContent = '';
}

function clearProducts() {
    clearSelection();
    el('products').replaceChildren();
    el('summary').textContent = '';
}

action('connect', async () => {
    const apiKey = value('key');
    const appUserId = value('user') || undefined;
    await sdk.configure({ apiKey, appUserId });
    el('key').value = '';
    el('user').value = '';
    el('setup').hidden = true;
    el('workspace').hidden = false;
    report('Adapty configured');
}, 'Check the public Adapty SDK key and test project.');

action('profile', async () => {
    showAccess(await sdk.getProfile());
    report('Profile refreshed');
}, 'Could not load the profile.');
action('restore', async () => {
    showAccess(await sdk.restorePurchases());
    report('Restore completed');
}, 'Could not restore purchases. Check the store account.');

el('placement').addEventListener('input', clearProducts);
action('load', async () => {
    clearProducts();
    const placementId = value('placement');
    if (!placementId) return report('Enter a placement ID.', true);
    const products = await sdk.getProducts({ placementId });
    for (const { id, price } of products) {
        const button = document.createElement('button');
        button.textContent = id + ' · ' + price;
        el('products').append(button);
        action(button, () => {
            selected = { placementId, productId: id };
            el('selection').textContent = id + ' · ' + price;
            el('review').hidden = false;
            report('Review this product before continuing');
        });
    }
    el('summary').textContent = products.length ? 'Choose a product to review.' : 'No products for this placement.';
    report('Products loaded · ' + products.length);
}, 'Could not load products. Check the placement and store setup.');

action('cancel', () => {
    clearSelection();
    report('Selection cleared');
});
action('buy', async () => {
    const order = selected;
    clearSelection();
    if (!order || order.placementId !== value('placement')) return report('Select a product again.', true);
    showAccess(await sdk.purchase(order));
    report('Purchase completed');
}, 'Purchase pending, canceled or unsuccessful. Refresh access before retrying.');

start({ key: import.meta.env.VITE_ADAPTY_PUBLIC_KEY, placement: import.meta.env.VITE_ADAPTY_PLACEMENT });
