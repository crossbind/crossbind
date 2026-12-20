import '/crossbind.js';
import * as sdk from '@crossbind/extension-stripe/page';
import { action, el, report, start, value } from '../../ui/demo.js';

action('initialize', async () => {
    const publishableKey = value('key');
    if (!/^pk_test_\w+$/.test(publishableKey)) return report('Enter a publishable test key (pk_test_…).', true);
    await sdk.initialize({ publishableKey });
    el('setup').hidden = true;
    el('cart').hidden = false;
    el('state').textContent = 'Ready for checkout';
    report('Stripe initialized in test mode');
}, 'Could not initialize Stripe. Check the test key.');

action('pay', async () => {
    const merchantName = value('merchant');
    const clientSecret = value('secret');
    if (!merchantName || !/^pi_\w+_secret_\w+$/.test(clientSecret)) {
        return report('Enter the merchant name and a PaymentIntent client secret.', true);
    }
    el('secret').value = '';
    el('state').textContent = 'Checkout open';
    try {
        const result = await sdk.presentPaymentSheet({ clientSecret, merchantName });
        const completed = result === 'completed';
        el('state').textContent = completed ? 'Sheet completed' : 'Checkout canceled';
        el('pay').hidden = completed;
        el('reset').hidden = !completed;
        report(completed ? 'Check payment status on your server.' : 'Canceled. Re-enter the client secret to retry.');
    } catch (error) {
        el('state').textContent = 'Checkout failed';
        throw error;
    }
}, 'PaymentSheet failed. Check the test account and PaymentIntent.');

action('reset', () => {
    el('state').textContent = 'Ready for checkout';
    el('secret').value = '';
    el('pay').hidden = false;
    el('reset').hidden = true;
    report('Use a new test PaymentIntent.');
});
start({ key: import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY });
