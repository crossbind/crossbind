import { action, el, report, start, value } from './demo.js';
import './firebase.css';

export { action, el, report, value };

// App Check owns initialization and must install its provider before the default app exists.
export async function connect(sdk, ready = () => {}) {
    el('setup').innerHTML = `
        <h2>Connect a Firebase test project</h2>
        <label>Platform app ID<input id="appId" placeholder="Use the ID for this device" autocapitalize="none" spellcheck="false"></label>
        <label>Project ID<input id="projectId" autocapitalize="none" spellcheck="false"></label>
        <label>Sender ID<input id="senderId" inputmode="numeric"></label>
        <label>API key<input id="apiKey" autocapitalize="none" spellcheck="false"></label>
        <button class="primary" id="initialize">Connect project</button>`;

    function connected() {
        el('setup').hidden = true;
        el('workspace').hidden = false;
        report('Firebase initialized');
        return ready();
    }

    action('initialize', async () => {
        const options = { appId: value('appId'), projectId: value('projectId'), senderId: value('senderId'), apiKey: value('apiKey') };
        if (!Object.values(options).every(Boolean)) return report('Fill in all four project settings.', true);
        await sdk.initialize(options);
        await connected();
    }, 'Connection failed. Check the settings for this platform.');

    if (!await start({
        appId: import.meta.env.VITE_FIREBASE_APP_ID,
        projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
        senderId: import.meta.env.VITE_FIREBASE_SENDER_ID,
        apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    })) return;

    if (!sdk.isInitialized) return;
    el('panel').setAttribute('disabled', '');
    try {
        if (await sdk.isInitialized()) await connected();
    } catch {
        report('Could not check the current Firebase session.', true);
    } finally {
        el('panel').removeAttribute('disabled');
    }
}

export function collectionControls(sdk) {
    for (const enabled of [true, false]) {
        action(enabled ? 'enable' : 'disable', async () => {
            await sdk.setEnabled({ enabled });
            el('collection').textContent = enabled ? 'Collection on' : 'Collection off';
            report(enabled ? 'Collection enabled' : 'Collection disabled');
        }, 'Could not change collection settings.');
    }
}
