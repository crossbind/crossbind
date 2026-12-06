import fs from 'node:fs';
import os from 'node:os';
import { pathToFileURL } from 'node:url';
import upath from 'upath';

// A scratch folder holding packages as a package manager installs them, for the extension graph's tests.
export const makeRoot = () => upath.normalize(fs.realpathSync(fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-graph-'))));

export function writeFiles(dir, files) {
    Object.entries(files).forEach(([file, content]) => {
        const at = upath.join(dir, file);
        fs.mkdirSync(upath.dirname(at), { recursive: true });
        fs.writeFileSync(at, typeof content === 'string' ? content : `${JSON.stringify(content, null, 4)}\n`);
    });
}

const descriptorSource = (fields) => `export default function descriptor() {\n    return { root: import.meta.dirname, ${fields} };\n}\n`;

// A port: its family package, whose descriptor names a platform package per platform, and those platform packages,
// each linking the families' platform packages `links` names, in that order. Installed flat into `into`/node_modules.
export function writePort(into, name, {
    version = '1.0.0', links = {}, platforms = ['wasm'], scope = '@t', libraryName = name,
} = {}) {
    const family = `${scope}/port-${name}`;
    const named = Object.fromEntries(platforms.map((platform) => [platform, `${family}-${platform}`]));
    writeFiles(upath.join(into, 'node_modules', family), {
        'package.json': { name: family, version, crossbind: { extension: './crossbind.extension.js' } },
        'crossbind.extension.js': descriptorSource(`name: '${name}', contract: 11, library: { platforms: ${JSON.stringify(named)} }`),
    });
    platforms.forEach((platform) => {
        const dependencies = {
            [family]: version,
            ...Object.fromEntries((links[platform] ?? []).map((link) => [`${scope}/port-${link}-${platform}`, '^1.0.0'])),
        };
        writeFiles(upath.join(into, 'node_modules', named[platform]), {
            'package.json': { name: named[platform], version, dependencies },
            'crossbind.config.js': `export default { general: { name: '${libraryName}' }, paths: { config: import.meta.url } };\n`,
        });
    });
    return upath.join(into, 'node_modules', family, 'crossbind.extension.js');
}

// A plain extension's package with the descriptor fields given as source.
export function writeExtension(into, packageName, fields, version = '1.0.0') {
    writeFiles(upath.join(into, 'node_modules', packageName), {
        'package.json': { name: packageName, version, crossbind: { extension: './crossbind.extension.js' } },
        'crossbind.extension.js': descriptorSource(fields),
    });
    return upath.join(into, 'node_modules', packageName, 'crossbind.extension.js');
}

export const descriptorOf = async (file) => (await import(pathToFileURL(file).href)).default();
