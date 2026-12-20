import '/crossbind.js';
import * as sdk from '@crossbind/extension-in-app-review/page';
import { action, el, report, start } from '../../ui/demo.js';

const items = ['water', 'keys', 'map'].map(el);
let requested = false;

for (const item of items) {
    action(item, async () => {
        const checked = item.getAttribute('aria-pressed') !== 'true';
        item.setAttribute('aria-pressed', String(checked));
        const count = items.filter((button) => button.getAttribute('aria-pressed') === 'true').length;
        el('state').textContent = count + ' of 3 done';
        if (count < items.length) return report('Checklist updated');
        if (requested) return report('Checklist complete. Review already requested.');

        requested = true;
        el('result').hidden = false;
        el('outcome').textContent = 'Requesting review…';
        try {
            await sdk.requestReview();
            el('outcome').textContent = 'Request completed';
            el('detail').textContent = 'The app cannot tell whether the prompt appeared or a rating was submitted.';
            report('Review request completed');
        } catch {
            el('outcome').textContent = 'Review unavailable';
            el('detail').textContent = 'Check store access and build eligibility. Reopen the app to retry.';
            report('Review request failed.', true);
        }
    });
}

action('reset', () => {
    for (const item of items) item.setAttribute('aria-pressed', 'false');
    el('state').textContent = '0 of 3 done';
    report('Checklist reset');
});
start();
