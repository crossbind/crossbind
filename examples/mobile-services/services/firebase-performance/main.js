import '/crossbind.js';
import * as sdk from '@crossbind/extension-firebase-performance/page';
import { action, connect, el, report, value, collectionControls } from '../../ui/firebase.js';

let running;

action('start', async () => {
    const name = value('name');
    await sdk.startTrace({ name });
    running = { name, start: performance.now(), totals: new Map() };
    el('name').readOnly = true;
    el('running').hidden = false;
    el('start').hidden = true;
    el('total').textContent = '';
    el('state').textContent = 'Recording';
    report('Trace started');
}, 'Check the trace name and make sure it is not already running.');

action('add', async () => {
    const metric = value('metric');
    const amount = Number(value('amount'));
    if (!value('amount') || !Number.isSafeInteger(amount)) return report('Enter a whole number.', true);
    await sdk.incrementMetric({ name: running.name, metric, value: amount });
    const total = (running.totals.get(metric) ?? 0) + amount;
    running.totals.set(metric, total);
    el('total').textContent = metric + ' · ' + total;
    report('Metric incremented');
}, 'Could not increment the metric. Check its name.');

action('stop', async () => {
    const elapsed = performance.now() - running.start;
    await sdk.stopTrace({ name: running.name });
    running = undefined;
    el('running').hidden = true;
    el('start').hidden = false;
    el('name').readOnly = false;
    el('state').textContent = (elapsed / 1000).toFixed(2) + ' s';
    report('Trace stopped. Duration measured locally.');
}, 'Could not stop the trace. Retry before starting another.');
collectionControls(sdk);
connect(sdk);
