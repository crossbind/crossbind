import '/crossbind.js';
import * as sdk from '@crossbind/extension-firebase-crashlytics/page';
import { action, connect, el, report, value, collectionControls } from '../../ui/firebase.js';

action('log', async () => {
    await sdk.log({ message: value('note') });
    el('state').textContent = 'Log entry added';
    report('Breadcrumb recorded');
}, 'Enter a message and try again.');

action('record', async () => {
    await sdk.recordError({ message: value('message') });
    el('state').textContent = 'Nonfatal recorded';
    report('Error submitted to Crashlytics');
}, 'Could not record this error.');

action('identify', async () => {
    const userId = value('user');
    if (!userId) return report('Enter a test user ID.', true);
    await sdk.setUserId({ userId });
    report('Test user ID set');
}, 'Could not set the user ID.');
collectionControls(sdk);
connect(sdk);
