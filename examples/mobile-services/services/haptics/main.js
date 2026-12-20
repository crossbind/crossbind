import '/crossbind.js';
import * as sdk from '@crossbind/extension-haptics/page';
import { action, el, report, start } from '../../ui/demo.js';

let count = 0;
for (const style of ['light', 'medium', 'heavy']) {
    action(style, async () => {
        await sdk.impact({ style });
        el('count').textContent = String(++count);
        for (const pad of document.querySelectorAll('.pads button')) {
            pad.classList.toggle('last', pad.id === style);
        }
        report('Sent ' + style + ' impact');
    }, 'Impact failed. Check your device settings.');
}
start();
