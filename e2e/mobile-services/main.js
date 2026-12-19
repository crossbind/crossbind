import '/crossbind.js';
import { getProfile } from '@crossbind/extension-adapty/page';
import { showInterstitial } from '@crossbind/extension-applovin-max/page';
import { handleUrl } from '@crossbind/extension-branch/page';
import { initialize as clerk } from '@crossbind/extension-clerk/page';
import { present } from '@crossbind/extension-intercom/page';
import { connect } from '@crossbind/extension-livekit/page';
import { createMap } from '@crossbind/extension-mapbox/page';
import { logEvent } from '@crossbind/extension-meta/page';
import { presentCustomerCenter, presentPaywall } from '@crossbind/extension-revenuecat-ui/page';
import { createClient } from '@crossbind/extension-supabase/page';
import { isInitialized } from '@crossbind/extension-firebase/page';
import { getCustomerInfo, onCustomerInfoChanged } from '@crossbind/extension-revenuecat/page';
import { getDocument, onDocument } from '@crossbind/extension-firebase-firestore/page';
import { getDownloadURL } from '@crossbind/extension-firebase-storage/page';
import { call } from '@crossbind/extension-firebase-functions/page';
import { startTrace } from '@crossbind/extension-firebase-performance/page';
import { trackEvent } from '@crossbind/extension-adjust/page';
import { track as amplitude } from '@crossbind/extension-amplitude/page';
import { track as mixpanel } from '@crossbind/extension-mixpanel/page';
import { capture } from '@crossbind/extension-posthog/page';
import { onNotificationOpened } from '@crossbind/extension-firebase-messaging/page';
import { getItem, setItem, removeItem } from '@crossbind/extension-secure-storage/page';
import { getStatus } from '@crossbind/extension-google-ump/page';
import { isAvailable } from '@crossbind/extension-biometrics/page';
import { getToken } from '@crossbind/extension-firebase-app-check/page';
import { cancel } from '@crossbind/extension-local-notifications/page';

async function expectWatchError(subscribe, pattern) {
    await new Promise((resolve, reject) => {
        const timer = setTimeout(() => reject(new Error('Listener timeout')), 5000);
        const stop = subscribe(() => reject(new Error('Unexpected event')), (error) => {
            clearTimeout(timer);
            stop();
            if (pattern.test(error.message)) resolve();
            else reject(error);
        });
    });
}

const output = document.querySelector('output');
try {
    await globalThis.Crossbind.initNative();
    if (await isInitialized()) throw new Error('Unexpected Firebase app');
    await getCustomerInfo().then(() => { throw new Error('Unexpected customer'); }, (error) => {
        if (!/configure/i.test(error.message)) throw error;
    });
    for (const probe of [getProfile, presentCustomerCenter, presentPaywall]) {
        await probe().then(() => { throw new Error('Unexpected subscription SDK'); }, (error) => {
            if (!/configure/i.test(error.message)) throw error;
        });
    }
    for (const probe of [clerk, connect, createMap, createClient]) {
        await probe().then(() => { throw new Error('Missing SDK credentials accepted'); }, (error) => {
            if (!(error instanceof TypeError)) throw error;
        });
    }
    const client = await createClient({ url: 'https://example.invalid', publishableKey: 'sb_publishable_example' });
    const session = await client.auth.getSession();
    await client.auth.stopAutoRefresh();
    if (session.error || session.data.session) throw new Error('Unexpected Supabase session');
    for (const probe of [
        () => showInterstitial({ adUnitId: 'test' }),
        () => handleUrl({ url: 'https://example.invalid' }),
        () => logEvent({ name: 'test' }),
        present,
        () => getDocument({ path: 'notes/test' }),
        () => getDownloadURL({ bucket: 'example.invalid', path: 'test' }),
        () => call({ name: 'test' }),
        () => startTrace({ name: 'test' }),
        () => trackEvent({ eventToken: 'abcdef' }),
        () => amplitude({ name: 'test' }),
        () => mixpanel({ name: 'test' }),
        () => capture({ name: 'test' }),
    ]) {
        await probe().then(() => { throw new Error('Unexpected initialized service'); }, (error) => {
            if (!/initializ/i.test(error.message)) throw error;
        });
    }
    output.textContent = 'Checking subscription and document listeners…';
    await expectWatchError(onCustomerInfoChanged, /configure/i);
    await expectWatchError((next, fail) => onDocument({ path: 'notes/test' }, next, fail), /initializ/i);
    await getToken().then(() => { throw new Error('Unexpected App Check token'); }, (error) => {
        if (!/initializ/i.test(error.message)) throw error;
    });
    if (typeof await isAvailable() !== 'boolean') throw new Error('Biometrics unavailable');
    if (typeof (await getStatus()).canRequestAds !== 'boolean') throw new Error('Missing UMP status');
    output.textContent = 'Checking local notifications…';
    await cancel({ id: 'test' });
    output.textContent = 'Checking secure storage…';
    const key = 'bridge-test';
    const previous = await getItem({ key });
    if (previous !== null && previous !== 'persist') throw new Error('Unexpected stored value');
    output.textContent = 'Writing to secure storage…';
    await setItem({ key, value: 'first' });
    await setItem({ key, value: 'Günlük ✓' });
    if (await getItem({ key }) !== 'Günlük ✓') throw new Error('Storage round trip failed');
    output.textContent = 'Deleting stored value…';
    await removeItem({ key });
    if (await getItem({ key }) !== null) throw new Error('Storage deletion failed');
    await setItem({ key, value: 'persist' });
    output.textContent = 'Mobile bridge passed' + (previous ? ' · restored' : '');
    onNotificationOpened(({ data }) => {
        if (data.probe === 'opened') output.textContent += ' · opened';
    }, (error) => { output.textContent = error.message; });
    const stop = onNotificationOpened(() => { output.textContent = 'Canceled listener fired'; });
    stop();
    stop();
} catch (error) {
    output.textContent = error.message;
}
