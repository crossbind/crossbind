import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import upath from 'upath';

// Use the package's public entry, exports and workspace dependencies together.
export function linkApp(dir) {
    const modules = upath.join(dir, 'node_modules', '@crossbind');
    fs.mkdirSync(modules, { recursive: true });
    const app = upath.join(modules, 'extension-app');
    if (!fs.existsSync(app)) fs.symlinkSync(HOST, app, 'junction');
}

// Install the app host in a test project with optional manifest changes.
const HOST = fileURLToPath(new URL('../../../extensions/app', import.meta.url));
const { version } = JSON.parse(fs.readFileSync(new URL('../package.json', import.meta.url), 'utf8'));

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
        version,
        type: 'module',
        dependencies,
        peerDependencies: { crossbind: `^${version}` },
        crossbind: { extension: './crossbind.extension.js' },
        ...manifest,
    }));
}
