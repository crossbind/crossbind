import '/crossbind.js';
import { device } from '@crossbind/extension-app/page';
import * as sdk from '@crossbind/extension-google-sign-in/page';
import { action, el, report, start, value } from '../../ui/demo.js';

async function boot() {
    if (!await start({
        client: import.meta.env.VITE_GOOGLE_IOS_CLIENT_ID,
        server: import.meta.env.VITE_GOOGLE_WEB_CLIENT_ID,
    })) return;

    const ios = device.platform === 'ios';
    el('ios').hidden = !ios;
    if (ios) el('serverLabel').textContent = 'Web client ID (optional)';

    action('signIn', async () => {
        el('state').textContent = 'Ready to start';
        const serverClientId = value('server');
        const clientId = ios ? value('client') : serverClientId;
        if (!clientId) return report(ios ? 'Set the iOS client ID and rebuild.' : 'Enter a web client ID.', true);
        const credential = await sdk.signIn({ clientId, serverClientId: serverClientId || undefined });
        if (!credential?.idToken) return report('Missing ID token.', true);
        el('state').textContent = 'ID token received';
        report('Credential received. Token discarded.');
    }, 'Sign-in canceled or unavailable. Check OAuth registration.');
    action('signOut', async () => {
        await sdk.signOut();
        el('state').textContent = 'Signed out';
        report('Credential state cleared');
    }, 'Could not sign out. Try again.');
}
boot();
