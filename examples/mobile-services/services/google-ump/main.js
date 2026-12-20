import '/crossbind.js';
import * as sdk from '@crossbind/extension-google-ump/page';
import { action, el, report, start } from '../../ui/demo.js';

function display({ canRequestAds, privacyOptionsRequired }) {
    el('state').textContent = canRequestAds ? 'Yes' : 'No';
    el('required').textContent = privacyOptionsRequired ? 'Privacy options required.' : 'Privacy options not required.';
    el('options').hidden = !privacyOptionsRequired;
}

action('statusCheck', async () => {
    display(await sdk.getStatus());
    report('Read current status');
}, 'Could not read the consent status.');

action('request', async () => {
    const underAgeOfConsent = Boolean(el('underAge').checked);
    display(await sdk.requestConsent({ underAgeOfConsent }));
    report('Consent update completed');
}, 'Update failed. Check your app ID and message settings, then read the current status.');

action('options', async () => {
    display(await sdk.showPrivacyOptions());
    report('Privacy options closed');
}, 'Could not open privacy options. Refresh the status and retry.');
start();
