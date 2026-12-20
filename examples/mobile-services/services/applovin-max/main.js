import '/crossbind.js';
import * as sdk from '@crossbind/extension-applovin-max/page';
import { action, el, report, start, value } from '../../ui/demo.js';

let count = 0;

action('connect', async () => {
    const sdkKey = value('key');
    if (!sdkKey) return report('Enter the SDK key for your test app.', true);
    if (!el('ready').checked) return report('Confirm test mode on this device first.', true);
    await sdk.initialize({ sdkKey });
    el('key').value = '';
    el('setup').hidden = true;
    el('workspace').hidden = false;
    report('MAX initialized');
}, 'Could not initialize MAX. Check your SDK key.');

action('show', async () => {
    const adUnitId = value('unit');
    if (!adUnitId) return report('Enter an interstitial ad unit ID.', true);
    await sdk.showInterstitial({ adUnitId });
    count += 1;
    el('state').textContent = String(count);
    report('Interstitial dismissed');
}, 'Could not load or display the ad. Check the unit and test device settings.');

start({ key: import.meta.env.VITE_MAX_SDK_KEY, unit: import.meta.env.VITE_MAX_AD_UNIT_ID });
