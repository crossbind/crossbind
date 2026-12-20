import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { PACKAGES } from '../compiler/packages.js';

const WARM = fileURLToPath(new URL('../compiler/warm.js', import.meta.url));

test('warms the offline stores and declares imported ports without mixing two sources of zlib', () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'playground-warm-'));
    try {
        fs.mkdirSync(path.join(dir, 'src'));
        execFileSync(process.execPath, [WARM, dir]);
        const read = (file) => fs.readFileSync(path.join(dir, file), 'utf8');

        const declared = read('crossbind.config.js').split('\n').map((line) => line.trim());
        assert.doesNotMatch(read('crossbind.config.js'), /@crossbind\/extension-(?:zlib|tiff)'/);
        const { devDependencies } = JSON.parse(read('package.json'));
        for (const pkg of PACKAGES) {
            if (pkg.source !== 'port') {
                assert.ok(declared.some((line) => line.startsWith(`${pkg.name}: `)), pkg.id);
            } else if (pkg.use.import) {
                assert.ok(declared.some((line) => line.includes(pkg.extension)), pkg.id);
                assert.equal(devDependencies[pkg.package], pkg.version);
                assert.equal(devDependencies[pkg.extension], pkg.version);
            }
        }
        PACKAGES.filter(({ use }) => use.import)
            .forEach(({ use }) => assert.ok(read('src/main.js').includes(`import { ${use.names.join(', ')} } from '${use.import}';`), use.import));
    } finally {
        fs.rmSync(dir, { recursive: true, force: true });
    }
});
