import '/crossbind.js';
import * as sdk from '@crossbind/extension-share/page';
import { action, el, report, start, value } from '../../ui/demo.js';

function preview() {
    el('state').textContent = value('message') || 'Write a message';
}

el('message').addEventListener('input', preview);
action('share', async () => {
    const text = value('message');
    if (!text) return report('Enter a message before sharing.', true);
    await sdk.share({ text, title: value('title') || undefined });
    report('Share sheet requested');
}, 'Could not open the share sheet.');
action('clearDraft', () => {
    el('title').value = '';
    el('message').value = '';
    preview();
    report('Draft cleared');
});
preview();
start();
