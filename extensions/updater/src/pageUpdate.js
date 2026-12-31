import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { UPDATER_KEY, HOST_PLATFORMS, fileOf, signingFor } from './update.js';

// What an app takes at most, as native/page_list.h has it.
const MAX_LIST_SIZE = 1024 * 1024;
const MAX_PAGE_SIZE = 256 * 1024 * 1024;
const HASH_LENGTH = 64;
const ASK_TIMEOUT = 10_000;

export const LIST_KIND = 'crossbind page update';
export const NO_PAGE_URL = "crossbind: updater() in crossbind.config.js has no pageUrl, where an app finds the updates of its page: add it, as updater({ pageUrl: 'https://example.com/updates/<name>-{platform}-{native}.page-update', publicKey: '…' }).";

export const hashOf = (bytes) => crypto.createHash('sha512').update(bytes).digest('hex').slice(0, HASH_LENGTH);

// Where the apps of a target, <platform>-<native>, find their list.
export function addressOf(pageUrl, target) {
    const at = target.lastIndexOf('-');
    return pageUrl.replaceAll('{platform}', target.slice(0, at)).replaceAll('{native}', target.slice(at + 1));
}

// The text of an update's list, and null for any other file of its folder.
export function listAt(file) {
    const bytes = fs.readFileSync(file);
    return bytes.subarray(0, LIST_KIND.length + 1).toString() === `${LIST_KIND}\n` ? bytes.toString() : null;
}

// The folder has one update of a platform, the last one built, which crossbind updater upload takes.
function dropEarlier(to, platform) {
    if (!fs.existsSync(to)) return;
    for (const file of fs.readdirSync(to).map((name) => path.join(to, name))) {
        if (listAt(file)?.split('\n')[2].startsWith(`${platform}-`)) fs.rmSync(file);
    }
}

const pathsIn = (dir, folder = '') => fs.readdirSync(path.join(dir, folder)).sort().flatMap((name) => {
    const file = `${folder}${name}`;
    return fs.statSync(path.join(dir, file)).isDirectory() ? pathsIn(dir, `${file}/`) : [file];
});

function checkPaths(files) {
    if (!files.includes('index.html')) throw new Error('crossbind: the page has no index.html, which an app opens first.');
    const odd = files.find((file) => /[\\:\p{Cc}]/u.test(file));
    if (odd) throw new Error(`crossbind: the page's file ${JSON.stringify(odd)} has a character in its name that not every system can keep: rename it.`);
    const seen = new Map();
    for (const file of files) {
        const name = file.normalize('NFC').toLowerCase();
        if (seen.has(name)) throw new Error(`crossbind: the page has ${seen.get(name)} and ${file}, which are one file on some systems: rename one.`);
        seen.set(name, file);
    }
}

// Writes an update of a page: each file under its content's hash, and after them the signed list that names them.
export function writePageUpdate({ page, to, name, id, target, version, privateKey }) {
    const paths = pathsIn(page);
    checkPaths(paths);
    fs.mkdirSync(to, { recursive: true });
    const files = paths.map((file) => {
        const bytes = fs.readFileSync(path.join(page, file));
        const hash = hashOf(bytes);
        fs.writeFileSync(path.join(to, hash), bytes);
        return { file, hash, size: bytes.length };
    });
    const size = files.reduce((sum, one) => sum + one.size, 0);
    if (size > MAX_PAGE_SIZE) throw new Error(`crossbind: the page has ${size} bytes, and an app takes an update of ${MAX_PAGE_SIZE} at most.`);
    const text = [LIST_KIND, id, target, version, ...files.map((one) => `${one.hash} ${one.size} ${one.file}`), ''].join('\n');
    const list = `${text}signature ${crypto.sign(null, Buffer.from(text), privateKey).toString('base64')}\n`;
    if (Buffer.byteLength(list) > MAX_LIST_SIZE) throw new Error(`crossbind: the page has ${files.length} files, whose list is over the ${MAX_LIST_SIZE} bytes an app takes.`);
    fs.writeFileSync(path.join(to, name), list);
}

// What the address has for this native part, which tells whether an app in a store takes the update at all.
async function warnOfAddress(address, version, warn) {
    let answer;
    try {
        answer = await fetch(address, { signal: AbortSignal.timeout(ASK_TIMEOUT) });
    } catch (error) {
        return warn(`crossbind: ${address} did not answer (${error.cause?.code ?? error.name}), so it is not known whether an app with this native part is out.`);
    }
    if (!answer.ok) {
        return warn(`crossbind: no app with this native part is out, as far as ${address} tells, which answered ${answer.status}: the apps in the stores do not take this update. `
            + 'That is right for a new version of the app on its way to a store. If the C++, an extension or crossbind changed since the last one, the change takes a new version there.');
    }
    const [, , , out] = (await answer.text()).split('\n');
    if (out === version) warn(`crossbind: ${version} is at ${address} already, and an app takes a higher version alone: raise the version in package.json.`);
}

// The command crossbind updater build.
export async function buildPageUpdate({ platform, project, settings, outDir, output, log, warn }, update) {
    if (!update?.pageUrl) throw new Error(NO_PAGE_URL);
    if (!settings.UPDATER_PRIVATE_KEY) throw new Error(`crossbind: ${UPDATER_KEY} signs an update of the page: set it, or make a pair with crossbind key create updater.`);
    const { product, page } = await output('app');
    const { privateKey, version } = signingFor({ project, settings, product: { ...product, update } });
    if (!product.id) throw new Error("crossbind: an update's signature covers the app's id: set app({ id }) in crossbind.config.js.");
    const packages = [{ product, page }];
    for (const other of (product.outputs ?? []).filter((one) => one !== 'app')) packages.push(await output(other));
    const name = HOST_PLATFORMS[platform] ?? platform;
    const to = path.join(outDir, 'updates');
    const pages = [];
    for (const one of packages) pages.push(await one.page());
    dropEarlier(to, name);
    for (const [index, { product: { nativePart } }] of packages.entries()) {
        const target = `${name}-${nativePart}`;
        const address = addressOf(update.pageUrl, target);
        writePageUpdate({ page: pages[index], to, name: fileOf(address), id: product.id, target, version, privateKey });
        log(`crossbind: ${product.name} ${version}'s page for ${platform} is in ${path.relative(project.root, to) || to}. ${update.uploadTo
            ? `crossbind updater upload puts it at ${address}.`
            : `Upload the files there first and ${fileOf(address)} last, to where ${address} is.`}`);
        await warnOfAddress(address, version, warn);
    }
}
