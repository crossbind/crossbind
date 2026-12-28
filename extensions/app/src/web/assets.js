import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { rollup } from 'rollup';
import { PREVIEW_SCRIPT_PATH } from '../utils/previewSession.js';
import { under, over } from './mark.js';

export const BASE = '/__crossbind/web/';
const read = file => fs.readFileSync(new URL(file, import.meta.url), 'utf8');

// The same parser-blocking script as in a device preview, before the page reads its platform.
export async function hostScript() {
    const bundle = await rollup({ input: fileURLToPath(new URL('host.js', import.meta.url)) });
    try {
        // The project's own frames, such as Lab's sandbox, have no device.
        const { output: [script] } = await bundle.generate({
            format: 'iife', intro: 'if (!window.frameElement?.dataset.platform) return;',
        });
        return script.code;
    } finally {
        await bundle.close();
    }
}

// Only these files and public display settings go into the browser bundle.
export function studioFiles({ name, languages, icon, playground, shared, id }, entry, base) {
    const config = { name, entry, icon, playground, shared, demo: id, base: base === BASE ? undefined : base };
    const files = new Map([
        [base, ['text/html', read('index.html').replace('{{under}}', under).replace('{{over}}', over)]],
        [base + 'studio.css', ['text/css', read('studio.css')]],
        [base + 'studio.js', ['text/javascript', read('studio.js')]],
        [base + 'config.json', ['application/json', JSON.stringify(config)]],
        [base + 'controls.css', ['text/css', read('controls.css')]],
        [base + 'ios.css', ['text/css', read('ios.css')]],
        [base + 'android.css', ['text/css', read('android.css')]],
        [base + 'desktop.css', ['text/css', read('desktop.css')]],
        [base + 'languages.json', ['application/json', JSON.stringify(languages ?? [])]],
    ]);
    for (const [family, weights] of [['geist', [400, 500, 600]], ['geist-mono', [400]]]) {
        for (const weight of weights) {
            const file = family + '-latin-' + weight + '-normal.woff2';
            const font = import.meta.resolve('@fontsource/' + family + '/files/' + file);
            files.set(base + file, ['font/woff2', fs.readFileSync(fileURLToPath(font))]);
        }
    }
    return files;
}

export async function assets(app, entry) {
    const files = studioFiles(app, entry, BASE);
    files.set(PREVIEW_SCRIPT_PATH, ['text/javascript', await hostScript()]);
    return files;
}
