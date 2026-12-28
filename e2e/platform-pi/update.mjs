// node e2e/platform-pi/update.mjs [--labwc] [--keep]. Build a disposable project.
// Run labwc-runtime.mjs once before --labwc. The default checks the Weston session.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { join } from 'node:path';
import { autostart } from '@crossbind/extension-raspberry-pi';
import { build, inspect } from './run.mjs';
import { wayland } from './wayland.mjs';
import { labwcArchive } from './labwc-runtime.mjs';

const runtime = process.argv.includes('--labwc') ? labwcArchive() : undefined;
const root = fs.mkdtempSync(join(import.meta.dirname, 'upgrade-'));
const app = 'museum-screen';
const asset = file => join(root, 'public', file);
const output = join(root, 'release', app + '-linux-arm64');
const snippet = output + '.labwc';

function release(version, title, labwc) {
    const script = 'program/' + version + '.js';
    const files = ['index.html', 'tv.js', script, 'startup.js'];
    fs.writeFileSync(join(root, 'package.json'), JSON.stringify({ name: app, version, private: true }));
    fs.writeFileSync(join(root, 'crossbind.config.mjs'), `
import { piKiosk } from '@crossbind/extension-raspberry-pi';
export default {
    ...piKiosk({
        root: import.meta.dirname, id: 'dev.crossbind.museum', name: 'Museum',
        source: 'public', files: ${JSON.stringify(files)}, labwc: ${labwc},
    }),
    outDir: 'release',
};
`);
    const html = fs.readFileSync(join(import.meta.dirname, '../platform-web/tv/index.html'), 'utf8');
    fs.writeFileSync(asset('index.html'), html.replace('</body>', '<script src="./' + script + '"></script><script src="./startup.js"></script></body>'));
    fs.writeFileSync(asset(script), 'document.title = ' + JSON.stringify(title) + ';');
    build(root);
    const assets = Object.fromEntries(files.map(file => [file, fs.readFileSync(asset(file))]));
    inspect(output + '.deb', { name: app, version, assets });
    assert.equal(fs.existsSync(snippet), labwc);
    const archive = join(root, version + '.deb');
    fs.copyFileSync(output + '.deb', archive);
    return archive;
}

try {
    fs.mkdirSync(asset('program'), { recursive: true });
    fs.copyFileSync(join(import.meta.dirname, '../platform-web/tv/tv.js'), asset('tv.js'));
    fs.copyFileSync(join(import.meta.dirname, 'kiosk/startup.js'), asset('startup.js'));
    fs.writeFileSync(asset('not-requested.txt'), 'Never ship this file.');
    const titles = ['Morning program', 'Evening program'];
    const first = release('1.0.0', titles[0], true);
    const launcher = fs.readFileSync(snippet, 'utf8');
    assert.equal(launcher, autostart('', '--enable', app));
    // Keep the user's existing launcher, even though the update no longer emits a new one.
    const second = release('1.1.0', titles[1], false);
    if (process.argv.includes('--keep')) {
        const cache = join(import.meta.dirname, '../../.chatgpt/validation/pi');
        fs.mkdirSync(cache, { recursive: true });
        const artifacts = fs.mkdtempSync(join(cache, 'museum-'));
        fs.copyFileSync(first, join(artifacts, '1.0.0.deb'));
        fs.copyFileSync(second, join(artifacts, '1.1.0.deb'));
        fs.writeFileSync(join(artifacts, 'museum-screen.labwc'), launcher);
        console.log('Saved kiosk packages and launcher', artifacts);
    }
    wayland({ first, second, launcher, titles, runtime });
} finally {
    fs.rmSync(root, { recursive: true, force: true });
}
