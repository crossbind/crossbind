import childProcess from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import { dirname, isAbsolute, join, resolve, sep } from 'node:path';

// https://lists.buildroot.org/pipermail/buildroot/2026-August/807876.html
export const version = '2026-06-04';
export const sources = ['quickjs.c', 'libunicode.c', 'libregexp.c', 'cutils.c', 'dtoa.c'];
export const sha256 = 'b376e839b322978313d929fd20663b11ba58b75df5a46c126dd19ea2fa70ad2a';
const release = 'quickjs-' + version;
const archive = release + '.tar.xz';
export const sourceUrl = 'https://bellard.org/quickjs/' + archive;
export const license = 'MIT';
// LICENSE from this release, available for notices before the first download.
export const licenseText = `QuickJS Javascript Engine

Copyright (c) 2017-2021 Fabrice Bellard
Copyright (c) 2017-2021 Charlie Gordon

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL
THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
`;

function readArchive(cache) {
    const file = join(cache, archive);
    const cached = fs.lstatSync(file, { throwIfNoEntry: false });
    if (cached && !cached.isFile()) throw new Error('Expected a regular QuickJS archive at ' + file);
    const bytes = cached ? fs.readFileSync(file) : childProcess.execFileSync('curl', [
        '--disable', '--fail', '--silent', '--show-error', '--retry', '2', '--max-time', '60', sourceUrl,
    ]);
    if (createHash('sha256').update(bytes).digest('hex') !== sha256) {
        throw new Error('Unexpected SHA-256 for ' + (cached ? file : sourceUrl));
    }
    if (!cached) {
        // Publish on the cache filesystem, even when the build runs on a different volume.
        using download = fs.mkdtempDisposableSync(join(cache, '.download-'));
        const staged = join(download.path, archive);
        fs.writeFileSync(staged, bytes, { flag: 'wx' });
        fs.renameSync(staged, file);
    }
    return bytes;
}

// Check the nearest existing ancestor before creating a cache through a directory link.
function checkDirectory(dir) {
    const path = resolve(dir);
    let parent = path;
    while (!fs.existsSync(parent) && dirname(parent) !== parent) parent = dirname(parent);
    if ([path, fs.realpathSync(parent)].some(file => file.toLowerCase().split(sep).includes('node_modules'))) {
        throw new Error('Keep QuickJS build files outside node_modules.');
    }
}

// Share only the checked archive. A build always gets a fresh tree of its own.
export function quickjsSource(extractTo, defaultCache = join(os.homedir(), '.crossbind/cache/quickjs')) {
    const cache = process.env.CROSSBIND_QUICKJS_CACHE || defaultCache;
    if (!isAbsolute(cache)) throw new Error('CROSSBIND_QUICKJS_CACHE must be an absolute directory.');
    checkDirectory(cache);
    if (extractTo != null) checkDirectory(extractTo);
    fs.mkdirSync(cache, { recursive: true, mode: 0o700 });
    const bytes = readArchive(cache);
    const work = extractTo ?? fs.mkdtempSync(join(cache, 'source-'));
    const directory = join(work, release);
    fs.mkdirSync(directory);
    try {
        childProcess.execFileSync('tar', ['-xJf', '-', '--strip-components=1'], {
            cwd: directory, input: bytes, env: { ...process.env, TAR_OPTIONS: '' },
        });
        return directory;
    } catch (error) {
        fs.rmSync(extractTo == null ? work : directory, { recursive: true, force: true });
        throw error;
    }
}
