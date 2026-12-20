import '/crossbind.js';
import * as sdk from '@crossbind/extension-apple-sign-in/page';
import { action, el, report, start } from '../../ui/demo.js';

function randomValue() {
    const bytes = crypto.getRandomValues(new Uint8Array(32));
    return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
}

function reset() {
    el('result').hidden = true;
    el('state').textContent = 'Ready to start';
}

action('signIn', async () => {
    reset();
    const state = randomValue();
    const credential = await sdk.signIn({ state, nonce: randomValue() });
    if (credential?.state !== state || !credential.user || !credential.idToken || !credential.authorizationCode) {
        return report('Incomplete credential or mismatched state.', true);
    }
    el('state').textContent = 'Credential received';
    el('result').hidden = false;
    report('Response matched this request');
}, 'Sign-in canceled or unavailable. Check the app capability and device.');

action('clearResult', () => {
    reset();
    report('Result cleared');
});
start();
