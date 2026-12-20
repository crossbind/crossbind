import '/crossbind.js';
import * as sdk from '@crossbind/extension-firebase-auth/page';
import { action, el, report, start, value } from '../../ui/demo.js';

function showUser(user) {
    el('profile').textContent = user ? (user.anonymous ? 'Guest' : user.email ?? 'Signed in') : 'Signed out';
    el('uid').textContent = user?.uid ?? '';
    el('credentials').hidden = Boolean(user);
    el('session').hidden = !user;
}

async function refresh() {
    showUser(await sdk.getCurrentUser());
    report('Current user refreshed');
}

async function connected() {
    el('setup').hidden = true;
    el('account').hidden = false;
    el('profile').textContent = 'Connected';
    await refresh();
}

action('initialize', async () => {
    const settings = { appId: value('appId'), projectId: value('projectId'), senderId: value('senderId'), apiKey: value('apiKey') };
    if (!Object.values(settings).every(Boolean)) return report('Fill in all four project settings.', true);
    await sdk.initialize(settings);
    await connected();
}, 'Connection failed. Check the settings for this platform.');

action('refresh', refresh, 'Could not refresh the current user.');
action('guest', async () => {
    showUser(await sdk.signInAnonymously());
    el('password').value = '';
    report('Guest signed in');
}, 'Guest sign-in failed. Check the anonymous provider.');

for (const [id, request] of [['createUser', sdk.createUser], ['signIn', sdk.signIn]]) {
    action(id, async () => {
        const email = value('email');
        const password = el('password').value;
        if (!email || !password) return report('Enter your test email and password.', true);
        el('password').value = '';
        showUser(await request({ email, password }));
        report(id === 'createUser' ? 'Account created' : 'Signed in');
    }, 'Authentication failed. Check the credentials and email provider.');
}

action('token', async () => {
    const token = await sdk.getIdToken();
    report(token ? 'ID token received. Value hidden.' : 'No token received.', !token);
}, 'Token request failed. Refresh the user or sign in again.');

action('signOut', async () => {
    await sdk.signOut();
    showUser(null);
    report('Signed out');
}, 'Could not sign out. Refresh the user and retry.');

async function boot() {
    if (!await start({
        appId: import.meta.env.VITE_FIREBASE_APP_ID,
        projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
        senderId: import.meta.env.VITE_FIREBASE_SENDER_ID,
        apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    })) return;
    try {
        if (await sdk.isInitialized()) await connected();
    } catch {
        report('Could not load the current Firebase session.', true);
    }
}
boot();
