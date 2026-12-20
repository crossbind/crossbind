import { action, el, report, start, value } from './demo.js';
import './events.css';

export { value };

export function eventDemo({ defaults, initialize, send, identify, reset, flush }) {
    let count = 0;
    action('connect', async () => {
        const key = value('key');
        if (!key) return report('Enter a test project credential.', true);
        await initialize(key);
        el('key').value = '';
        el('setup').hidden = true;
        el('workspace').hidden = false;
        report('SDK started');
    }, 'Could not start the SDK. Check the project settings.');

    action('send', async () => {
        const name = value('event');
        if (!name) return report('Enter an event name.', true);
        let params;
        if (value('properties')) {
            try {
                params = JSON.parse(value('properties'));
            } catch {
                return report('Enter valid JSON.', true);
            }
            if (!params || typeof params !== 'object' || Array.isArray(params)
                || !Object.values(params).every((item) => typeof item === 'string' || Number.isFinite(item))) {
                return report('Use a JSON object with string or number values.', true);
            }
        }
        await send({ name, params });
        count += 1;
        el('state').textContent = String(count);
        report('Event submitted to the SDK');
    }, 'Could not submit the event.');

    action('identify', async () => {
        const userId = value('user');
        if (!userId) return report('Enter a fictional user ID.', true);
        await identify({ userId });
        el('user').value = '';
        el('identity').textContent = 'Test ID set';
        report('Identity updated');
    }, 'Could not set the test identity.');

    if (reset) action('reset', async () => {
        await reset();
        el('user').value = '';
        el('identity').textContent = 'Identity reset';
        report('Identity reset');
    }, 'Could not reset the identity.');

    if (flush) action('flush', async () => {
        await flush();
        report('Flush requested. Check the project dashboard for delivery.');
    }, 'Could not request a flush.');

    start(defaults);
}
