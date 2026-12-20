// An app's Android app ID, which its owner chooses on the Publish page: the rules, which the panel shares. Google Play takes
// another ID for another app, so it is fixed once a bundle of the app is approved for signing (worker/delivery.js).

// Android's rules (developer.android.com/build/configure-app-module); the length is crossbind's own.
const APP_ID = /^[a-zA-Z]\w*(?:\.[a-zA-Z]\w*)+$/;
export const MAX_APP_ID = 100;
const MAX_SEGMENT = 30;

export const isAppId = (value) => typeof value === 'string' && value.length <= MAX_APP_ID && APP_ID.test(value);

// A name as one segment: its letters without their marks, in lower case, and a letter before a first digit.
function segmentOf(name) {
    const plain = name.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, MAX_SEGMENT);
    return /^\d/.test(plain) ? `a${plain}` : plain;
}

export const suggestAppId = (owner, app) => ['com', segmentOf(owner), segmentOf(app) || 'app'].filter(Boolean).join('.');
