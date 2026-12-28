// node e2e/platform-fastly/reproduce.mjs [arm64|x64|--matrix]
// No argument repeats on the host. --matrix compares the host and both prepared Linux images.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import { join } from 'node:path';
import { run } from './linux/run.mjs';
import { cache } from './provider/compile.mjs';

const files = ['cpp.wasm', 'rust.wasm', 'cpp.tar.gz', 'rust.tar.gz'];
function sums(dir) {
    return files.map(file => createHash('sha256').update(fs.readFileSync(join(dir, file))).digest('hex') + '  ' + file + '\n').join('');
}

function host() {
    const work = fs.mkdtempSync(join(import.meta.dirname, '.test-clean-'));
    try {
        for (const name of ['build.mjs', 'verify.mjs', 'crossbind.config.mjs', 'fastly.toml', 'Cargo.toml', 'Cargo.lock', 'main.cpp', 'main.rs']) {
            fs.copyFileSync(join(import.meta.dirname, name), join(work, name));
        }
        fs.symlinkSync(join(import.meta.dirname, 'provider'), join(work, 'provider'), 'dir');
        execFileSync(process.execPath, ['verify.mjs'], {
            cwd: work, stdio: 'inherit', env: { ...process.env, CARGO_NET_OFFLINE: 'true' },
        });
        const proof = fs.mkdtempSync(join(cache, process.platform + '-' + process.arch + '-'));
        for (const file of files) fs.copyFileSync(join(work, 'dist', file), join(proof, file));
        fs.writeFileSync(join(proof, 'SHA256SUMS'), sums(proof));
        return proof;
    } finally {
        fs.rmSync(work, { recursive: true, force: true });
    }
}

export function compare([first, ...others]) {
    const hashes = sums(first);
    for (const dir of [first, ...others]) assert.equal(sums(dir), fs.readFileSync(join(dir, 'SHA256SUMS'), 'utf8'));
    // Compare the complete Wasm modules, including producer and target metadata,
    // and the actual gzip archives. Neither is rewritten for comparison.
    for (const dir of others) {
        for (const file of files) {
            if (!fs.readFileSync(join(first, file)).equals(fs.readFileSync(join(dir, file)))) {
                throw new Error(file + ' differs between ' + first + ' and ' + dir + '\n' + hashes + sums(dir));
            }
        }
    }
    return hashes;
}

if (import.meta.main) {
    const selected = process.argv[2];
    const targets = selected === '--matrix' ? [null, 'arm64', 'x64'] : [selected, selected];
    const dirs = targets.map(arch => arch ? run(arch, false) : host());
    console.log('Comparing', ...dirs);
    console.log('PASS ' + dirs.length + ' clean builds match\n' + compare(dirs));
}
