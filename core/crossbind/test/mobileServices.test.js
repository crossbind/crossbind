import fs from 'node:fs';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import upath from 'upath';
import { afterEach, expect, test, vi } from 'vitest';
import { registeredFunctions } from '../../../e2e/app-projects/e2e/function-names.mjs';
import config from '../../../e2e/mobile-services/crossbind.config.js';
import { extensionPart, withPart } from '../../../extensions/app/src/utils/appExtensions.js';
import { partsFor, partsOf } from '../../../extensions/app/src/product/parts.js';
import { listedExtension } from '../src/utils/extensions.js';
import projectGraph from '../src/utils/projectGraph.js';
import { mergedVerification } from '../../../extensions/app/src/actions/mavenVerification.js';
import { purchase, configure, restorePurchases } from '../../../extensions/revenuecat/page.js';
import { initialize } from '../../../extensions/stripe/page.js';
import { initialize as initializeFirebase } from '../../../extensions/firebase-auth/page.js';
import { logEvent } from '../../../extensions/firebase-analytics/page.js';
import admob from '../../../extensions/admob/index.js';
import auth from '../../../extensions/firebase-auth/index.js';
import { setDocument, getDocument } from '../../../extensions/firebase-firestore/page.js';
import { call } from '../../../extensions/firebase-functions/page.js';
import { upload } from '../../../extensions/firebase-storage/page.js';
import { incrementMetric } from '../../../extensions/firebase-performance/page.js';
import { initialize as posthog, capture } from '../../../extensions/posthog/page.js';
import { initialize as adjust } from '../../../extensions/adjust/page.js';
import { track as mixpanel } from '../../../extensions/mixpanel/page.js';
import { track as amplitude } from '../../../extensions/amplitude/page.js';
import { onMessage, onNotificationOpened, onTokenRefresh } from '../../../extensions/firebase-messaging/page.js';
import { onCustomerInfoChanged } from '../../../extensions/revenuecat/page.js';
import { onDocument } from '../../../extensions/firebase-firestore/page.js';
import { setItem } from '../../../extensions/secure-storage/page.js';
import { impact } from '../../../extensions/haptics/page.js';
import { schedule } from '../../../extensions/local-notifications/page.js';
import { requestConsent } from '../../../extensions/google-ump/page.js';
import appCheck from '../../../extensions/firebase-app-check/index.js';
import ump from '../../../extensions/google-ump/index.js';
import { configure as configurePaywall } from '../../../extensions/revenuecat-ui/page.js';
import { login } from '../../../extensions/intercom/page.js';
import { configure as configureAdapty, purchase as buy } from '../../../extensions/adapty/page.js';
import { logEvent as metaEvent } from '../../../extensions/meta/page.js';
import { initialize as clerk } from '../../../extensions/clerk/page.js';
import { createClient } from '../../../extensions/supabase/page.js';
import { createMap } from '../../../extensions/mapbox/page.js';
import { connect } from '../../../extensions/livekit/page.js';
import revenuecatUi from '../../../extensions/revenuecat-ui/index.js';
import supabase from '../../../extensions/supabase/index.js';
import shareExtension from '../../../extensions/share/index.js';
import { share } from '../../../extensions/share/page.js';

const base = upath.resolve(import.meta.dirname, '../../..');
const fixture = upath.join(base, 'e2e/mobile-services');
const graph = async (extensions) => (await projectGraph({ extensions }, fixture)).extensions
    .map((extension) => listedExtension(extension, extension.name, base));
const part = (extensions, platform) => extensionPart(partsFor(partsOf(extensions), { platform, options: {}, app: {}, project: {} }), platform);

afterEach(() => vi.unstubAllGlobals());

function checkedVerification(android) {
    const verification = mergedVerification(fs.readFileSync(upath.join(base, 'extensions/app/android-verification-metadata.xml'), 'utf8'),
        android.maven.map(({ name, verification: file }) => ({ name, xml: fs.readFileSync(file, 'utf8') })));
    for (const coordinate of android.maven.flatMap(({ coordinates }) => coordinates)) {
        const [group, name, version] = coordinate.split(':');
        expect(verification).toContain(`<component group="${group}" name="${name}" version="${version}">`);
    }
    return verification;
}

// Exercise each package through its public exports in the fixture, without relying on another
// service to supply its native part or initialize a vendor SDK.
const resolve = createRequire(upath.join(fixture, 'package.json')).resolve;
const clients = new Set(['clerk', 'livekit', 'mapbox', 'supabase']);
const probes = {
    adapty: ['getProfile'],
    adjust: ['initialize', { appToken: 'demo', sandbox: true }],
    admob: ['initialize'],
    amplitude: ['track', { name: 'demo' }],
    'apple-sign-in': ['signIn', { nonce: 'test', state: 'state' }],
    'applovin-max': ['initialize', { sdkKey: 'demo' }],
    appsflyer: ['start', { devKey: 'demo' }],
    biometrics: ['isAvailable'],
    branch: ['initialize', { key: 'demo' }],
    clerk: ['initialize'],
    firebase: ['isInitialized'],
    'firebase-analytics': ['logEvent', { name: 'demo' }],
    'firebase-app-check': ['getToken'],
    'firebase-auth': ['signInAnonymously'],
    'firebase-crashlytics': ['log', { message: 'demo' }],
    'firebase-firestore': ['getDocument', { path: 'users/a' }],
    'firebase-functions': ['call', { name: 'hello' }],
    'firebase-messaging': ['requestPermission'],
    'firebase-performance': ['startTrace', { name: 'load' }],
    'firebase-remote-config': ['fetchAndActivate'],
    'firebase-storage': ['getDownloadURL', { bucket: 'example.com', path: 'a.txt' }],
    'google-sign-in': ['signIn', { clientId: 'demo' }],
    'google-ump': ['getStatus'],
    haptics: ['impact', { style: 'light' }],
    'in-app-review': ['requestReview'],
    intercom: ['present'],
    livekit: ['connect'],
    'local-notifications': ['requestPermission'],
    mapbox: ['createMap'],
    meta: ['logEvent', { name: 'demo' }],
    mixpanel: ['track', { name: 'demo' }],
    onesignal: ['initialize', { appId: 'demo' }],
    posthog: ['capture', { name: 'demo' }],
    revenuecat: ['getCustomerInfo'],
    'revenuecat-ui': ['presentCustomerCenter'],
    'secure-storage': ['getItem', { key: 'session' }],
    sentry: ['captureMessage', { message: 'demo' }],
    share: ['share', { text: 'demo' }],
    stripe: ['initialize', { publishableKey: 'pk_test_demo' }],
    supabase: ['createClient'],
    superwall: ['register', { placement: 'demo' }],
};

// Gradle reads these for a service alone, but only where its home has not read them before.
const parentsAndBoms = {
    'firebase-firestore': ['guava-parent-33.6.0-android.pom', 'junit-bom-5.14.1.module'],
    intercom: ['kotlinx-serialization-bom-1.5.0.pom'],
    posthog: ['okhttp-bom-4.12.1.pom'],
    stripe: ['kotlinx-coroutines-bom-1.10.1.pom'],
};

test('the services app covers the same extensions as the combined fixture', async () => {
    const { default: demo } = await import('../../../examples/mobile-services/crossbind.config.js');
    const names = project => project.extensions.map(item => item.name).sort();
    expect(names(demo)).toEqual(names(config));
});

test.each(config.extensions.slice(1).map(item => [item.name, item]))('%s loads alone and exposes its page API', async (name, item) => {
    const pkg = '@crossbind/extension-' + name;
    const descriptor = await import(pathToFileURL(resolve(pkg)).href);
    expect(descriptor.default().name).toBe(name);
    const page = await import(pathToFileURL(resolve(pkg + '/page')).href);
    const [method, args = {}] = probes[name];
    const services = await graph([item]);
    const native = !clients.has(name);
    const ios = part(services, 'ios');
    const android = part(services, 'android');
    const verification = checkedVerification(android);
    // AdMob resolves UMP even if the application never lists the consent extension.
    if (name === 'admob') expect(verification).toContain('name="user-messaging-platform"');
    // Superwall likewise resolves Play Review without the in-app-review extension.
    if (name === 'superwall') expect(verification).toContain('group="com.google.android.play" name="review"');
    // Standalone apps resolve versions that the combined fixture can upgrade away.
    if (name === 'intercom') expect(verification).toContain('name="guava-parent-33.3.1-android.pom"');
    if (name === 'revenuecat-ui') expect(verification).toContain('name="savedstate-android" version="1.3.1"');
    if (name === 'stripe') expect(verification).toContain('name="runtime-annotation-android" version="1.9.0"');
    for (const file of parentsAndBoms[name] ?? []) expect(verification).toContain(`<artifact name="${file}">`);
    expect(ios.native.some(entry => entry.name === name)).toBe(native);
    expect(android.native.some(entry => entry.name === name)).toBe(native && name !== 'apple-sign-in');
    const app = vi.fn().mockResolvedValue('reply');
    vi.stubGlobal('Crossbind', { app });
    if (native) {
        expect(await page[method](args)).toBe('reply');
        expect(app).toHaveBeenCalledWith(name + '.' + method, args, expect.any(Object));
    } else {
        await expect(page[method]({})).rejects.toThrow(TypeError);
        expect(app).not.toHaveBeenCalled();
    }
});

test('the preview sweep sees every mobile method and listener exposed to a page', () => {
    const extensions = config.extensions.slice(1);
    const names = registeredFunctions(fixture, { extensions });
    for (const { name, root } of extensions) {
        const page = fs.readFileSync(upath.join(root, 'page.js'), 'utf8');
        const methods = [...page.matchAll(/(?:method|listener)\('([^']+)'/g)].map(match => match[1]);
        expect(names.filter(key => key.startsWith(name + '.'))).toEqual(methods.sort());
    }
});

test('the SDK graph shares one adapter and one Firebase app, and Apple sign-in only joins iOS', async () => {
    const services = await graph(config.extensions.slice(1));
    expect(config.extensions.slice(1).map(item => item.name).sort()).toEqual(Object.keys(probes).sort());
    expect(services).toHaveLength(42);
    const ios = part(services, 'ios');
    expect(ios.native).toHaveLength(37);
    expect(ios.xcodeSources).toHaveLength(38);
    expect(new Set(ios.swiftPackages.map(({ url }) => url))).toHaveLength(19);
    expect(ios.swiftPackages.filter(({ product }) => product === 'FirebaseCore')).toHaveLength(1);
    const android = part(services, 'android');
    expect(android.java).toHaveLength(36);
    expect(android.native.map(({ name }) => name)).not.toContain('apple-sign-in');
    expect(android.strings.crossbind_admob_id).toMatch(/^ca-app-pub-/);
    expect(android.permissions.toSorted()).toEqual(['android.permission.POST_NOTIFICATIONS', 'android.permission.USE_BIOMETRIC']);
    expect(android.manifests.filter(({ name }) => ['admob', 'google-ump'].includes(name))).toHaveLength(1);
    expect(android.manifests.map(({ name }) => name)).toEqual(expect.arrayContaining(['local-notifications', 'firebase-messaging']));
    checkedVerification(android);
    expect((await graph([auth()])).map(({ name }) => name).sort()).toEqual(['firebase', 'firebase-auth', 'mobile-support']);
});

test('Android waits for the Sentry DSN and Google sign-in brings its coroutine runtime', async () => {
    const android = part(await graph(config.extensions.slice(1)), 'android');
    const manifest = android.manifests.find(({ name }) => name === 'sentry');
    expect(fs.readFileSync(manifest.file, 'utf8')).toContain('android:name="io.sentry.auto-init" android:value="false"');
    const google = android.maven.find(({ name }) => name === 'google-sign-in');
    expect(google.coordinates).toContainEqual(expect.stringMatching(/^org\.jetbrains\.kotlinx:kotlinx-coroutines-android:/));
});

test('a single Firebase feature exposes the shared app initializer', async () => {
    const app = vi.fn().mockResolvedValue(null);
    vi.stubGlobal('Crossbind', { app });
    const options = { appId: 'app', apiKey: 'test', projectId: 'example', senderId: '123' };
    await initializeFirebase(options);
    expect(app).toHaveBeenCalledWith('firebase.initialize', options, expect.any(Object));
});

test('only the selected platform needs an AdMob application ID', async () => {
    const services = await graph([admob({ iosAppId: 'ca-app-pub-3940256099942544~1458002511' })]);
    expect(part(services, 'ios').plist[0][1].GADApplicationIdentifier).toContain('~1458002511');
    expect(() => part(services, 'android')).toThrow('androidAppId');
});

test('the mobile contract rejects unpinned SDKs, unexpected paths and XML injection', () => {
    const extension = (app, contract = 13) => withPart(listedExtension({ name: 'test', root: fixture, contract, gives: { 'app:part': app } }, 'test', base));
    const product = { url: 'https://github.com/example/sdk.git', version: '1.0.0', product: 'Example' };
    expect(() => extension({ ios: { swiftPackages: [product] } }, 12)).toThrow('older than');
    for (const invalid of [{ url: 'file:///tmp/sdk' }, { version: 'latest' }, { product: '$(SHELL)' }]) {
        expect(() => extension({ ios: { swiftPackages: [{ ...product, ...invalid }] } })).toThrow('exact version');
    }
    expect(() => extension({ ios: { xcodeSources: ['../Other.swift'] } })).toThrow('inside');
    expect(() => extension({ android: { strings: { bad: '</string>' } } })).toThrow('Android string');
});

test('the page forwards only named fields, returns native results and propagates cancellation', async () => {
    const result = { activeEntitlements: ['premium'] };
    const app = vi.fn().mockResolvedValue(result);
    vi.stubGlobal('Crossbind', { app });
    await expect(purchase({ packageId: 'monthly', ignored: true })).rejects.toThrow('unknown option');
    expect(await purchase({ packageId: 'monthly' })).toEqual(result);
    expect(app).toHaveBeenCalledWith('revenuecat.purchase', { packageId: 'monthly' }, expect.any(Object));
    expect(await restorePurchases()).toEqual(result);
    app.mockRejectedValueOnce(new Error('Purchase canceled'));
    await expect(purchase({ packageId: 'annual' })).rejects.toThrow('Purchase canceled');
});

test('invalid input and secret keys are rejected before invoking the host', async () => {
    const app = vi.fn();
    vi.stubGlobal('Crossbind', { app });
    await expect(purchase({})).rejects.toThrow('packageId');
    await expect(configure({ apiKey: 'sk_private' })).rejects.toThrow('public SDK key');
    await expect(initialize({ publishableKey: 'sk_test_secret' })).rejects.toThrow('publishable');
    await expect(logEvent({ name: 'test', params: { n: Infinity } })).rejects.toThrow('parameters');
    expect(app).not.toHaveBeenCalled();
});

test('Firestore and callable Functions accept nested JSON and keep null fields', async () => {
    const data = { profile: { name: 'Ada', verified: false }, tags: ['first', null], count: 0 };
    const app = vi.fn().mockResolvedValue(data);
    vi.stubGlobal('Crossbind', { app });
    await setDocument({ path: 'users/1', data, merge: false });
    expect(app).toHaveBeenCalledWith('firebase-firestore.setDocument', { path: 'users/1', data, merge: false }, expect.any(Object));
    expect(await getDocument({ path: 'users/1/notes/2' })).toEqual(data);
    expect(await call({ name: 'getProfile', region: 'europe-west1', data })).toEqual(data);
    expect(app).toHaveBeenLastCalledWith('firebase-functions.call', { name: 'getProfile', region: 'europe-west1', data }, expect.any(Object));
});

test('invalid Firebase options fail before calling a native SDK', async () => {
    const app = vi.fn();
    vi.stubGlobal('Crossbind', { app });
    for (const path of ['notes', 'notes//one', '/notes/1', 'users/../notes/2']) {
        await expect(getDocument({ path })).rejects.toThrow('path');
    }
    const cyclic = {};
    cyclic.self = cyclic;
    for (const data of [cyclic, { values: [[1]] }, { values: [NaN] }, { date: new Date() }, { a: undefined }, null, []]) {
        await expect(setDocument({ path: 'notes/1', data })).rejects.toThrow('data');
    }
    await expect(call({ name: 'https://invalid' })).rejects.toThrow('name');
    const file = { bucket: 'example.firebasestorage.app', path: 'hello.txt' };
    for (const base64 of ['???=', 'YQ', 'A'.repeat(5592408)]) {
        await expect(upload({ ...file, base64 })).rejects.toThrow('base64');
    }
    await expect(incrementMetric({ name: '_reserved', metric: 'hits', value: 1 })).rejects.toThrow('name');
    await expect(incrementMetric({ name: 'screen', metric: 'hits', value: 0.5 })).rejects.toThrow('value');
    expect(app).not.toHaveBeenCalled();
    await upload({ ...file, base64: 'YQ==' });
    await incrementMetric({ name: 'screen', metric: 'hits', value: 0 });
    expect(app).toHaveBeenCalledTimes(2);
});

test('analytics providers are independent and Adjust requires an explicit environment', async () => {
    const app = vi.fn();
    vi.stubGlobal('Crossbind', { app });
    await expect(posthog({ token: 'project', host: 'http://example.org' })).rejects.toThrow('host');
    await expect(adjust({ appToken: 'test' })).rejects.toThrow('sandbox');
    expect(app).not.toHaveBeenCalled();
    await adjust({ appToken: 'test', sandbox: true });
    await posthog({ token: 'project', host: 'https://eu.i.posthog.com' });
    const event = { name: 'tutorial', params: { steps: 4 } };
    await capture(event);
    await mixpanel(event);
    await amplitude(event);
    expect(app.mock.calls.map(([name]) => name)).toEqual([
        'adjust.initialize', 'posthog.initialize', 'posthog.capture', 'mixpanel.track', 'amplitude.track',
    ]);
});

test('share takes text, files or both, and hands the paths over', async () => {
    const app = vi.fn().mockResolvedValue(null);
    vi.stubGlobal('Crossbind', { app });
    for (const options of [undefined, null, {}, { title: 'Map' }]) await expect(share(options)).rejects.toThrow('text or files');
    for (const files of ['/data/map.kml', [], [''], [1], Array(1), ['/data/map.kml', null]]) {
        await expect(share({ text: 'The map', files })).rejects.toThrow('files');
    }
    expect(app).not.toHaveBeenCalled();
    const shared = [{ text: 'The map' }, { files: ['/data/map.kml', '/cache/map.csv'] }, { text: 'The map', files: ['/data/map.kml'], title: 'Map' }];
    for (const options of shared) await share(options);
    expect(app.mock.calls.map(([name, options]) => [name, options])).toEqual(shared.map((options) => ['share.share', options]));
});

test('an Android app shares its files through a provider of the extension, closed to others', async () => {
    const android = part(await graph([shareExtension()]), 'android');
    const manifest = fs.readFileSync(android.manifests.find(({ name }) => name === 'share').file, 'utf8');
    // Android merges the providers of one class into one, so the class is not AndroidX's, which an SDK may bring too.
    expect(manifest).toContain('android:name="dev.crossbind.mobile.SharedFiles"');
    expect(manifest).toContain('android:exported="false"');
    const [, resource] = manifest.match(/android:resource="@xml\/(\w+)"/);
    const paths = fs.readFileSync(upath.join(android.resources.find(({ name }) => name === 'share').dir, 'xml', `${resource}.xml`), 'utf8');
    expect(paths.match(/<[\w-]+-path/g)).toEqual(['<files-path', '<cache-path']);
});

test('App Check requires a valid App Attest environment and UMP can supply its own app IDs', async () => {
    const invalid = await graph([appCheck({ environment: 'invalid' })]);
    expect(() => part(invalid, 'ios')).toThrow('App Attest');
    const ads = await graph([ump({ androidAppId: 'ca-app-pub-3940256099942544~3347511713' })]);
    expect(part(ads, 'android').strings.crossbind_admob_id).toBe('ca-app-pub-3940256099942544~3347511713');
    expect(() => part(ads, 'ios')).toThrow('app ID');
});

test('two listeners can cancel independently without delivering late messages or abort errors', async () => {
    const connections = [];
    const app = vi.fn((name, args, { signal, onMessage }) => new Promise((resolve, reject) => {
        connections.push({ name, args, onMessage, signal, reject });
        signal.addEventListener('abort', () => reject(signal.reason), { once: true });
    }));
    vi.stubGlobal('Crossbind', { app, takesMessages: true });
    const receive = vi.fn();
    const errors = vi.fn();
    const first = onDocument({ path: 'users/a' }, receive, errors);
    const second = onDocument({ path: 'users/b' }, receive, errors);
    expect(connections[0]).toMatchObject({ name: 'firebase-firestore.onDocument', args: { path: 'users/a' } });
    connections[0].onMessage(null);
    first();
    first();
    connections[0].onMessage('late');
    expect(connections[0].signal.aborted).toBe(true);
    expect(connections[1].signal.aborted).toBe(false);
    connections[1].onMessage({ visible: true });
    expect(receive.mock.calls).toEqual([[null], [{ visible: true }]]);
    connections[1].reject(new Error('permission denied'));
    await vi.waitFor(() => expect(errors).toHaveBeenCalledOnce());
    expect(errors.mock.calls[0][0].message).toBe('permission denied');
    second();
    expect(() => onDocument({ path: 'users' }, receive)).toThrow('path');
    expect(() => onMessage(null)).toThrow('listener');
});

test('purchase and notification subscriptions use separate channels', () => {
    const app = vi.fn();
    vi.stubGlobal('Crossbind', { app, takesMessages: true });
    const stop = [onMessage, onTokenRefresh, onNotificationOpened, onCustomerInfoChanged].map((listen) => listen(vi.fn()));
    expect(app.mock.calls.map(([name]) => name)).toEqual([
        'firebase-messaging.onMessage', 'firebase-messaging.onTokenRefresh', 'firebase-messaging.onNotificationOpened',
        'revenuecat.onCustomerInfoChanged',
    ]);
    stop.forEach((cancel) => cancel());
    expect(app.mock.calls.every(([, , { signal }]) => signal.aborted)).toBe(true);
});

test('mobile input validation preserves empty secrets and requires an explicit consent flag', async () => {
    const app = vi.fn();
    vi.stubGlobal('Crossbind', { app });
    await expect(setItem({ key: '', value: 'sensitive' })).rejects.toThrow('key');
    await expect(schedule({ id: 'a', title: 't', body: 'b', at: Date.now() - 1 })).rejects.toThrow('at');
    await expect(impact({ style: 'extreme' })).rejects.toThrow('style');
    await expect(requestConsent()).rejects.toThrow('underAgeOfConsent');
    expect(app).not.toHaveBeenCalled();
    await requestConsent({ underAgeOfConsent: false });
    await setItem({ key: 'session', value: '' });
    expect(app).toHaveBeenLastCalledWith('secure-storage.setItem', { key: 'session', value: '' }, expect.any(Object));
});

test('commercial services include their dependencies once and keep Meta collection opt-in', async () => {
    const services = await graph([revenuecatUi(), supabase()]);
    expect(services.map(({ name }) => name).sort()).toEqual([
        'mobile-support', 'revenuecat', 'revenuecat-ui', 'secure-storage', 'supabase',
    ]);
    expect(configurePaywall).toBe(configure);
    const purchases = part(services, 'ios').swiftPackages;
    expect(purchases.map(({ product }) => product).sort()).toEqual(['RevenueCat', 'RevenueCatUI']);
    expect(new Set(purchases.map(({ version }) => version)).size).toBe(1);
    const all = await graph(config.extensions.slice(1));
    expect(Object.fromEntries(part(all, 'ios').plist)['the extension meta']).toMatchObject({
        FacebookAutoLogAppEventsEnabled: false, FacebookAdvertiserIDCollectionEnabled: false,
    });
    const manifest = part(all, 'android').manifests.find(({ name }) => name === 'meta');
    expect(fs.readFileSync(manifest.file, 'utf8')).toContain('AutoLogAppEventsEnabled" android:value="false"');
});

test('commercial SDK methods require the intended credentials and explicit purchase identifiers', async () => {
    const app = vi.fn().mockResolvedValue(null);
    vi.stubGlobal('Crossbind', { app });
    await expect(login({ userId: 'test' })).rejects.toThrow('jwt');
    await expect(configureAdapty({ apiKey: 'secret' })).rejects.toThrow('public SDK key');
    await expect(buy({ productId: 'monthly' })).rejects.toThrow('placementId');
    await expect(metaEvent({ name: 'open', params: { nested: {} } })).rejects.toThrow('parameters');
    await expect(clerk({ publishableKey: 'sk_test_demo' })).rejects.toThrow('publishable');
    await expect(createMap({ accessToken: 'sk.demo' })).rejects.toThrow('public');
    await expect(connect({ url: 'ws://example.invalid', token: 'demo' })).rejects.toThrow('WSS');
    await expect(createClient({ url: 'https://example.invalid', publishableKey: 'sb_secret_demo' })).rejects.toThrow('publishable');
    expect(app).not.toHaveBeenCalled();
    const product = { productId: 'monthly', placementId: 'welcome' };
    await buy(product);
    expect(app).toHaveBeenCalledWith('adapty.purchase', product, expect.any(Object));
});

test('Supabase reads its session from the native secure storage adapter', async () => {
    const app = vi.fn().mockResolvedValue(null);
    vi.stubGlobal('Crossbind', { app });
    const client = await createClient({ url: 'https://demo.supabase.co', publishableKey: 'sb_publishable_example' });
    try {
        expect((await client.auth.getSession()).data.session).toBeNull();
        expect(app).toHaveBeenCalledWith('secure-storage.getItem', { key: 'sb-demo-auth-token' }, expect.any(Object));
    } finally {
        await client.auth.stopAutoRefresh();
    }
});
