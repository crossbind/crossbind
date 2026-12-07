import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import upath from 'upath';

// The app host, installed in a project: the host's own folders and files, under a package.json of the release crossbind
// names as the oldest it goes with, which a test may change, and the line of crossbind.config.js that imports it.
const HOST = fileURLToPath(new URL('../../../extensions/app', import.meta.url));
const { version, crossbind: { companions } } = JSON.parse(fs.readFileSync(new URL('../package.json', import.meta.url), 'utf8'));

export const HOST_IMPORT = "import app from '@crossbind/extension-app/crossbind.extension.js';\n";

export function writeAppHost(dir, manifest = {}) {
    const host = upath.join(dir, 'node_modules', '@crossbind', 'extension-app');
    fs.mkdirSync(host, { recursive: true });
    for (const entry of fs.readdirSync(HOST, { withFileTypes: true })) {
        const [from, to] = [upath.join(HOST, entry.name), upath.join(host, entry.name)];
        if (entry.name === 'package.json' || fs.existsSync(to)) continue;
        if (entry.isDirectory()) fs.symlinkSync(from, to, 'junction');
        else fs.copyFileSync(from, to);
    }
    const { dependencies } = JSON.parse(fs.readFileSync(upath.join(HOST, 'package.json'), 'utf8'));
    fs.writeFileSync(upath.join(host, 'package.json'), JSON.stringify({
        name: '@crossbind/extension-app',
        version: companions['@crossbind/extension-app'].slice(1),
        type: 'module',
        dependencies,
        peerDependencies: { crossbind: `^${version}` },
        crossbind: { extension: './crossbind.extension.js' },
        ...manifest,
    }));
}
