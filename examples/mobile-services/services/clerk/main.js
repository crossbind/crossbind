import '/crossbind.js';
import * as sdk from '@crossbind/extension-clerk/page';
import { action, el, report, start, value } from '../../ui/demo.js';

let client;
let unsubscribe;

function showSession({ user, session }) {
    const signedIn = Boolean(user && session);
    el('guest').hidden = signedIn;
    el('member').hidden = !signedIn;
    el('state').textContent = signedIn ? 'Signed in' : 'Signed out';
}

action('connect', async () => {
    const publishableKey = value('key');
    if (!publishableKey.startsWith('pk_test_')) return report('Enter a test publishable key.', true);
    client = await sdk.initialize({ publishableKey });
    unsubscribe = client.addListener(showSession);
    showSession(client);
    el('key').value = '';
    el('setup').hidden = true;
    el('account').hidden = false;
    report('Clerk connected');
}, 'Connection failed. Check the test key and allowed origins.');

action('signIn', () => {
    client.openSignIn();
    report('Sign-in requested');
}, 'Could not open sign-in.');
action('signUp', () => {
    client.openSignUp();
    report('Sign-up requested');
}, 'Could not open sign-up.');
action('profile', () => {
    client.openUserProfile();
    report('Profile requested');
}, 'Could not open the profile.');
action('token', async () => {
    const token = await client.session?.getToken();
    report(token ? 'Token received. Value hidden.' : 'No active token.', !token);
}, 'Token request failed.');
action('signOut', async () => {
    await client.signOut();
    showSession(client);
    report('Sign-out completed');
}, 'Could not sign out.');

window.addEventListener('pagehide', () => unsubscribe?.());
start({ key: import.meta.env.VITE_CLERK_PUBLISHABLE_KEY });
