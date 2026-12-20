import '/crossbind.js';
import * as sdk from '@crossbind/extension-intercom/page';
import { action, el, report, start, value } from '../../ui/demo.js';

function visitor(label) {
    el('state').textContent = label || 'Choose a visitor';
    el('loginPanel').hidden = Boolean(label);
    el('inbox').hidden = !label;
    el('jwt').value = '';
    el('userId').value = '';
}

action('initialize', async () => {
    const appId = value('appId');
    const apiKey = value('apiKey');
    if (!appId || !apiKey) return report('Enter the app ID and mobile SDK key.', true);
    await sdk.initialize({ appId, apiKey });
    el('setup').hidden = true;
    visitor();
    report('Workspace ready');
}, 'Check the workspace and platform key.');

action('guest', async () => {
    await sdk.loginGuest();
    visitor('Guest');
    report('Guest session ready');
}, 'Guest login failed.');

action('login', async () => {
    const userId = value('userId');
    const jwt = value('jwt');
    if (!userId || !jwt) return report('Enter the user ID and matching JWT.', true);
    await sdk.login({ userId, jwt });
    visitor('Signed in');
    report('User session ready');
}, 'Sign-in failed. Check the user and JWT.');

action('present', async () => {
    await sdk.present();
    report('Messenger requested');
});

action('logout', async () => {
    await sdk.logout();
    visitor();
    report('Logged out');
});

start({ appId: import.meta.env.VITE_INTERCOM_APP_ID, apiKey: import.meta.env.VITE_INTERCOM_SDK_KEY });
