import '/crossbind.js';
import * as sdk from '@crossbind/extension-firebase/page';
import { action, connect, el, report, value } from '../../ui/firebase.js';

action('check', async () => {
    const initialized = await sdk.isInitialized();
    el('state').textContent = initialized ? 'Initialized' : 'Not initialized';
    report(initialized ? 'Default app is ready' : 'No default app found', !initialized);
}, 'Could not check the default app.');

connect(sdk, () => {
    el('state').textContent = 'Initialized';
    el('project').textContent = value('projectId') ? 'Configured for ' + value('projectId') : 'Existing default app';
});
