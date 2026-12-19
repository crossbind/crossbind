import path from 'node:path';
import fs, { mkdirSync } from 'node:fs';
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import logger from '../utils/logger.js';

// Upstream hosts drop a request now and then (ftp.gnu.org refused eight parallel libiconv fetches at once), so a
// request that failed for a passing reason is tried again after these pauses. Any other 4xx is the server's answer.
const RETRY_DELAYS_MS = [1000, 2000, 4000];
const RETRYABLE_STATUS = new Set([408, 429]);

const sleep = (ms) => new Promise((resolve) => { setTimeout(resolve, ms); });
const retryable = (error) => Object.assign(error, { retryable: true });

// A recipe names its source with getURL and may name mirrors that serve the same archive under the same pin.
export function sourcesOf({ getURL, getMirrors }, version) {
    return [getURL(version), ...(getMirrors?.(version) ?? [])];
}

// `urls` is one URL or a list of them: the first names the archive, the others are mirrors of it.
export default async function download(urls, { to, sha256, unpack = false, retryDelaysMs } = {}) {
    const sources = [urls].flat();
    const first = new URL(sources[0]);
    if (typeof sha256 !== 'string' || !/^[a-f0-9]{64}$/i.test(sha256)) {
        throw new Error(`crossbind: ${first.origin}${first.pathname} needs a sha256 of 64 hexadecimal digits.`);
    }
    if (typeof to !== 'string' || !to) throw new Error('crossbind: a download requires a destination folder (to).');
    sources.forEach((url) => assertHttps(url));
    const name = path.posix.basename(first.pathname);
    if (!name || name === '.' || name === '..') throw new Error('crossbind: the download URL needs a file name.');
    const source = `${to}/source`;
    const stamp = `${name}\n${sha256.toLowerCase()}`;
    if (unpack && fs.existsSync(source) && sourceCameFrom(to, name, stamp)) {
        return { path: source, isNew: false };
    }
    const { filePath, url, isNew } = await downloadFromAny(sources, to, sha256, { name, retryDelaysMs });
    if (!unpack) return { path: filePath, isNew };

    fs.rmSync(source, { recursive: true, force: true });
    extractArchive(filePath, url, to);
    fs.writeFileSync(`${to}/source.archive`, stamp);
    return { path: source, isNew: true };
}

// A source that cannot serve the archive, or serves bytes the pin does not match, hands over to the next one.
async function downloadFromAny(sources, output, sha256, { name, retryDelaysMs }) {
    const filePath = `${output}/${name}`;
    // A previous pin or an interrupted transfer must not cost the first source its turn.
    if (fs.existsSync(filePath)) {
        if (sumOf(filePath) === sha256.toLowerCase()) return { filePath, url: sources[0], isNew: false };
        fs.rmSync(filePath, { force: true });
    }
    mkdirSync(output, { recursive: true });
    const failures = [];
    for (const url of sources) {
        try {
            await downloadFile(url, filePath, retryDelaysMs);
            verifyIntegrity(filePath, url, sha256);
            return { filePath, url, isNew: true };
        } catch (err) {
            failures.push(err);
        }
    }
    if (failures.length === 1) throw failures[0];
    throw new Error(
        `crossbind: no source of ${name} could be used:\n${failures.map((err) => `  - ${err.message}`).join('\n')}`,
        { cause: failures.at(-1) },
    );
}

// Older caches have only the archive name, or the archive itself beside the tree.
// A new extraction records the pin too, since the URL can stay the same across releases.
function sourceCameFrom(output, archive, stamp) {
    const marker = `${output}/source.archive`;
    if (!fs.existsSync(marker)) return fs.existsSync(`${output}/${archive}`);
    const saved = fs.readFileSync(marker, 'utf8').trim();
    return saved === stamp || saved === archive;
}

// Extraction runs through the system tar (GNU tar and bsdtar both detect gzip/bzip2/xz, and
// every platform the engine builds on ships one), and a zip archive, which GNU tar cannot read,
// through unzip. Extracting into a scratch directory keeps the archive from choosing where its
// files land, and gives the upstream root folder - which recipes address as build/source - one
// place to be renamed from.
export function extractArchive(filePath, url, output) {
    const work = `${output}/.extract`;
    fs.rmSync(work, { recursive: true, force: true });
    mkdirSync(work, { recursive: true });
    try {
        const [tool, args] = /\.(zip|aar)$/.test(filePath) ? ['unzip', ['-q', filePath, '-d', work]] : ['tar', ['-xf', filePath, '-C', work]];
        const extracted = spawnSync(tool, args, { encoding: 'utf8' });
        if (extracted.error) {
            throw new Error(`crossbind: cannot run ${tool} to extract ${filePath}: ${extracted.error.message}`);
        }
        if (extracted.status !== 0) {
            throw new Error(`crossbind: extracting ${filePath} (from ${url}) failed: ${(extracted.stderr || '').trim() || `${tool} exited ${extracted.status}`}`);
        }
        const entries = fs.readdirSync(work, { withFileTypes: true });
        if (entries.length === 0) {
            throw new Error(`crossbind: downloaded archive ${filePath} is empty or not a supported archive (from ${url}).`);
        }
        // Release tarballs carry one root folder; anything else is treated as the root itself.
        const root = entries.length === 1 && entries[0].isDirectory() ? `${work}/${entries[0].name}` : work;
        fs.renameSync(root, `${output}/source`);
    } finally {
        fs.rmSync(work, { recursive: true, force: true });
    }
}

const sumOf = (filePath) => crypto.createHash('sha256').update(fs.readFileSync(filePath)).digest('hex');

function verifyIntegrity(filePath, url, sha256) {
    const actual = sumOf(filePath);
    if (actual !== sha256.toLowerCase()) {
        fs.rmSync(filePath, { force: true });
        throw new Error(
            `crossbind: source integrity check failed for ${url}\n`
            + `  expected sha256: ${sha256}\n`
            + `  actual   sha256: ${actual}\n`
            + 'Refusing to build. If you intentionally bumped nativeVersion, update the recipe sha256.',
        );
    }
}

const LOOPBACK = new Set(['localhost', '127.0.0.1', '[::1]', '::1']);

// What lands here is compiled, so it may not arrive over a connection anyone can rewrite.
// Loopback is exempt so tests can serve fixtures without a certificate.
export function assertHttps(target, context = target) {
    const url = new URL(target);
    const { protocol, hostname } = url;
    if (protocol !== 'https:' && !LOOPBACK.has(hostname)) {
        throw new Error(`crossbind: refusing to download ${context} over ${protocol}// - upstream sources must come over https.`);
    }
    return url;
}

// fetch follows redirects itself, which release downloads rely on (github and the osgeo
// mirrors both bounce), so the download needs no redirect library of its own.
async function downloadFile(url, dest, retryDelaysMs = RETRY_DELAYS_MS) {
    for (let attempt = 1; ; attempt += 1) {
        try {
            await fetchTo(url, dest);
            return;
        } catch (err) {
            if (!err.retryable) throw err;
            if (attempt > retryDelaysMs.length) {
                throw new Error(`${err.message} (after ${attempt} attempts)`, { cause: err });
            }
            const delay = retryDelaysMs[attempt - 1];
            logger.info(`${err.message} Trying again in ${delay / 1000}s…`);
            await sleep(delay);
        }
    }
}

async function fetchTo(url, dest) {
    // The request takes the URL the check returns, so none goes out unchecked, whoever calls.
    const checked = assertHttps(url);
    let response;
    try {
        response = await fetch(checked, { headers: { 'User-Agent': 'curl/8.7.1' }, redirect: 'follow' });
    } catch (err) {
        throw retryable(new Error(`crossbind: cannot reach ${url}: ${err.message}`, { cause: err }));
    }
    // A redirect chain must not be able to downgrade the transport on its last hop.
    if (response.url) assertHttps(response.url, `${url} (redirected to ${response.url})`);
    if (!response.ok) {
        await response.body?.cancel();
        const error = new Error(`crossbind: download failed for ${url} — HTTP ${response.status}.`);
        throw response.status >= 500 || RETRYABLE_STATUS.has(response.status) ? retryable(error) : error;
    }
    try {
        await pipeline(Readable.fromWeb(response.body), fs.createWriteStream(dest));
    } catch (err) {
        // A half-written archive would fail its hash check later with a confusing message.
        fs.rmSync(dest, { force: true });
        throw retryable(new Error(`crossbind: download failed for ${url}: ${err.message}`, { cause: err }));
    }
}
