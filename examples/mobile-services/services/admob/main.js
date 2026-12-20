import '/crossbind.js';
import { device } from '@crossbind/extension-app/page';
import * as sdk from '@crossbind/extension-admob/page';
import { action, el, report, start } from '../../ui/demo.js';

const units = {
    ios: 'ca-app-pub-3940256099942544/4411468910',
    android: 'ca-app-pub-3940256099942544/1033173712',
};
let dismissed = 0;

async function boot() {
    if (!await start()) return;
    const adUnitId = units[device.platform];
    if (!adUnitId) {
        el('initialize').disabled = true;
        return report('Open this demo on iOS or Android.', true);
    }
    el('platform').textContent = device.platform === 'ios' ? 'iOS demo interstitial' : 'Android demo interstitial';
    el('unit').textContent = adUnitId;
    action('initialize', async () => {
        await sdk.initialize();
        el('initialize').hidden = true;
        el('show').hidden = false;
        report('Google Mobile Ads initialized');
    }, 'Could not start Google Mobile Ads.');
    action('show', async () => {
        await sdk.showInterstitial({ adUnitId });
        dismissed += 1;
        el('state').textContent = String(dismissed);
        report('Test ad dismissed');
    }, 'Could not load or present the test ad. Check your connection and retry.');
}
boot();
