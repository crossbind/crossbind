import '/crossbind.js';
import * as sdk from '@crossbind/extension-firebase-analytics/page';
import { action, connect, el, report, value, collectionControls } from '../../ui/firebase.js';

let count = 0;
action('send', async () => {
    const name = value('event');
    const level = value('level');
    const score = Number(value('score'));
    if (!/^[A-Za-z][A-Za-z0-9_]{0,39}$/.test(name) || !level || !value('score') || !Number.isFinite(score)) {
        return report('Check the event name, level and score.', true);
    }
    await sdk.logEvent({ name, params: { level, score } });
    el('state').textContent = String(++count);
    report('Event submitted to the SDK');
}, 'Could not log this event.');

action('identify', async () => {
    const userId = value('user');
    if (!userId) return report('Enter a test user ID.', true);
    await sdk.setUserId({ userId });
    report('Test user ID set');
}, 'Could not set the user ID.');
collectionControls(sdk);
connect(sdk);
