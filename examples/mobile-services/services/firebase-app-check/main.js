import '/crossbind.js';
import * as sdk from '@crossbind/extension-firebase-app-check/page';
import { action, connect, el, report } from '../../ui/firebase.js';

for (const forceRefresh of [false, true]) {
    action(forceRefresh ? 'refresh' : 'get', async () => {
        el('state').textContent = 'Unverified';
        const token = await sdk.getToken({ forceRefresh });
        if (!token) return report('No token returned.', true);
        el('state').textContent = forceRefresh ? 'Token refreshed' : 'Token received';
        report('App Check returned a token. Value hidden.');
    }, 'Attestation failed. Check signing, the provider and device eligibility.');
}
connect(sdk);
