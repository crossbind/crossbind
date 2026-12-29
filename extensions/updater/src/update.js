import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

// The private key that signs a desktop app's updates, named by the environment alone so that no secret reaches a file.
export const UPDATER_KEY = 'CROSSBIND_UPDATER_PRIVATE_KEY';
// The fixed DER around an Ed25519 key's 32 bytes, private and public.
const PRIVATE_DER = Buffer.from('302e020100300506032b657004220420', 'hex');
const PUBLIC_DER = Buffer.from('302a300506032b6570032100', 'hex');
// The names an update goes by, of the platforms as the host knows them.
export const HOST_PLATFORMS = { macos: 'darwin', linux: 'linux', windows: 'win32' };
// The installer whose first file a Linux or Windows app updates itself from: an archive of the app's folder, which the
// host unpacks with tar, and a setup program, which it runs with /S /UPDATE /D=<the app's folder>.
const UPDATE_INSTALLERS = { linux: 'tar-gz', windows: 'nsis' };
const PLATFORM_NAMES = { linux: 'Linux', windows: 'Windows' };

// Semver's version: three numbers, then a prerelease and build metadata of dot-separated identifiers.
const SEMVER = /^\d+\.\d+\.\d+(-[0-9A-Za-z-]+(\.[0-9A-Za-z-]+)*)?(\+[0-9A-Za-z-]+(\.[0-9A-Za-z-]+)*)?$/;
// What an update's files are named after: characters an address carries as they are, and no leading dot.
const UPDATE_NAME = /^[A-Za-z0-9_~-][A-Za-z0-9._~-]*$/;
// The Ed25519 public keys of the points of small order, whatever the sign of x, whose signatures anyone can forge: the
// list libsodium's ge25519_has_small_order checks.
const SMALL_ORDER_KEYS = [
    '0000000000000000000000000000000000000000000000000000000000000000',
    '0100000000000000000000000000000000000000000000000000000000000000',
    '26e8958fc2b227b045c3f489f2ef98f0d5dfac05d3c63339b13802886d53fc05',
    'c7176a703d4dd84fba3c0b760d10670f2a2053fa2c39ccc64ec7fd7792ac037a',
    'ecffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff7f',
    'edffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff7f',
    'eeffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff7f',
].map((hex) => Buffer.from(hex, 'hex'));

const isSmallOrder = (key) => SMALL_ORDER_KEYS.some((point) => key.subarray(0, 31).equals(point.subarray(0, 31)) && (key[31] & 0x7f) === point[31]);

// The host takes an address as a C string, as it is written, and an update's files from beside what it names.
function checkedAddress(key, address, what) {
    const url = URL.canParse(address) ? new URL(address) : null;
    const isLocal = url?.protocol === 'http:' && ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
    if (!url || !(url.protocol === 'https:' || isLocal) || /[^\x21-\x7e]|["\\]/.test(address) || url.pathname.endsWith('/')) {
        throw new Error(`crossbind: updater's ${key} ${JSON.stringify(address)} is no https address of ${what} is; http serves localhost alone.`);
    }
    return address;
}

// The file name an address ends with.
export const fileOf = (address) => address.replace(/[?#].*$/, '').split('/').at(-1);

function checkedPageUrl(address) {
    const pageUrl = checkedAddress('pageUrl', address, 'a list, as https://example.com/updates/<name>-{platform}-{native}.page-update');
    if (!fileOf(pageUrl).includes('{native}')) {
        throw new Error(`crossbind: updater's pageUrl ${JSON.stringify(pageUrl)} has no {native} in its file name, so an app would get a page made for another native part: end it as https://example.com/updates/<name>-{platform}-{native}.page-update does.`);
    }
    if (!UPDATE_NAME.test(fileOf(pageUrl).replaceAll('{native}', '').replaceAll('{platform}', '') || '_')) {
        throw new Error(`crossbind: updater's pageUrl ${JSON.stringify(pageUrl)} names a file an app cannot fetch by name: letters, digits, {platform}, {native} and . _ ~ - alone, not starting with a dot.`);
    }
    return pageUrl;
}

// The app never learns of uploadTo, which crossbind updater upload alone reads. A server at localhost stands in for R2 in tests.
function checkUploadTo({ uploadTo, pageUrl }) {
    if (uploadTo === undefined) return;
    if (pageUrl === undefined) throw new Error('crossbind: updater\'s uploadTo is where the updates of the page go, which take a pageUrl: add it, or take uploadTo out.');
    const what = 'a Cloudflare R2 bucket, as https://<account>.r2.cloudflarestorage.com/<bucket>';
    const { protocol, hostname, pathname, search, hash, username, password } = new URL(checkedAddress('uploadTo', uploadTo, what));
    const isR2 = protocol === 'http:' || hostname.endsWith('.r2.cloudflarestorage.com');
    if (!isR2 || !/^\/[^/]+$/.test(pathname) || search || hash || username || password) {
        throw new Error(`crossbind: updater's uploadTo takes the address of ${what} is, and no more: crossbind config set keeps its access key.`);
    }
}

// Where an app finds its updates, whole ones at url and those of its page at pageUrl, the key their signatures are checked
// with, and the version they are newer than: package.json's, which semver orders. Null where the app lists no
// updater({ url, publicKey }), as github reads it.
export function appUpdater(api) {
    const updater = api.product ? api.product.update : api.parametersOf('updater');
    if (api.product && !updater) return null;
    if (updater === null) return null;
    const keys = 'url, pageUrl, publicKey and uploadTo';
    if (typeof updater !== 'object' || Array.isArray(updater)) {
        throw new Error(`crossbind: updater(${JSON.stringify(updater)}) takes no object of url and publicKey, as updater({ url: 'https://example.com/updates/<name>-{platform}-{arch}.update.json', publicKey: '…' }) does.`);
    }
    const unknown = Object.keys(updater).filter((key) => !['url', 'pageUrl', 'publicKey', 'uploadTo'].includes(key));
    if (unknown.length > 0) throw new Error(`crossbind: updater() takes ${keys}; ${unknown.join(', ')} is none of them.`);
    const addresses = {
        ...((updater.url !== undefined || updater.pageUrl === undefined) && {
            url: checkedAddress('url', updater.url, 'a manifest, as https://example.com/updates/<name>-{platform}-{arch}.update.json'),
        }),
        ...(updater.pageUrl !== undefined && { pageUrl: checkedPageUrl(updater.pageUrl) }),
    };
    checkUploadTo(updater);
    const publicKey = Buffer.from(typeof updater.publicKey === 'string' ? updater.publicKey : '', 'base64');
    if (publicKey.length !== 32 || publicKey.toString('base64') !== updater.publicKey) {
        throw new Error(`crossbind: updater's publicKey ${JSON.stringify(updater.publicKey)} is no Ed25519 public key, which \`crossbind key create updater\` prints.`);
    }
    if (isSmallOrder(publicKey)) {
        throw new Error(`crossbind: updater's publicKey ${JSON.stringify(updater.publicKey)} is a key anyone can forge signatures for, which no key pair has. Use the one \`crossbind key create updater\` prints.`);
    }
    const { version } = api.product ?? api.app;
    if (typeof version !== 'string' || !SEMVER.test(version)) {
        throw new Error(`crossbind: package.json's version ${JSON.stringify(version)} is no semver version, as 1.2.3 and 1.2.3-beta.1 are, which an app that updates needs to tell a newer one.`);
    }
    if (!UPDATE_NAME.test(api.project.name)) {
        throw new Error(`crossbind: general.name ${JSON.stringify(api.project.name)} names an app's update files, which an app fetches by name: letters, digits, and . _ ~ - alone, not starting with a dot. Change general.name in crossbind.config.js.`);
    }
    return { ...addresses, publicKey: updater.publicKey, version };
}

export const publicKeyFrom = (publicKey) => crypto.createPublicKey({ key: Buffer.concat([PUBLIC_DER, Buffer.from(publicKey, 'base64')]), format: 'der', type: 'spki' });
const publicKeyOf = (privateKey) => crypto.createPublicKey(privateKey).export({ format: 'der', type: 'spki' }).subarray(PUBLIC_DER.length);

// A new key pair: the public key for updater's publicKey, the private one for CROSSBIND_UPDATER_PRIVATE_KEY.
export function newUpdaterKey() {
    const { privateKey } = crypto.generateKeyPairSync('ed25519');
    return {
        publicKey: publicKeyOf(privateKey).toString('base64'),
        privateKey: privateKey.export({ format: 'der', type: 'pkcs8' }).subarray(PRIVATE_DER.length).toString('base64'),
    };
}

// The key a build signs updates with, or null without CROSSBIND_UPDATER_PRIVATE_KEY. It has to be the private half of
// updater's publicKey, or the app would refuse what it signs. A store whose build leaves out updater has none of this.
export function updaterSigning(api, env = process.env) {
    if (!env[UPDATER_KEY]) return null;
    const updater = appUpdater(api);
    if (!updater) throw new Error(`crossbind: ${UPDATER_KEY} is set, but updater() in crossbind.config.js names no url and publicKey, which tell an app where its updates are.`);
    const seed = Buffer.from(env[UPDATER_KEY], 'base64');
    if (seed.length !== 32) throw new Error(`crossbind: ${UPDATER_KEY} is no Ed25519 private key, which \`crossbind key create updater\` prints.`);
    const privateKey = crypto.createPrivateKey({ key: Buffer.concat([PRIVATE_DER, seed]), format: 'der', type: 'pkcs8' });
    if (!publicKeyOf(privateKey).equals(Buffer.from(updater.publicKey, 'base64'))) {
        throw new Error(`crossbind: ${UPDATER_KEY} is not the private key of updater's publicKey, so the app would refuse the updates it signs.`);
    }
    return { privateKey, version: updater.version };
}

// What an update's signature covers: the app's id, the platform and arch it is for, its version and its file's SHA-512,
// so that no file passes for another app's, platform's or version's. The host checks the same text.
export function signedText(id, target, version, file) {
    const hash = crypto.createHash('sha512').update(fs.readFileSync(file)).digest('hex');
    return `crossbind update\n${id}\n${target}\n${version}\n${hash}\n`;
}

// What stops a build whose update could not be made: a key that could not sign it, or an app({ installers }) that leaves out
// the installer whose file a Linux or Windows app updates itself from.
export function checkUpdate(api, { installers }) {
    updaterSigning(api);
    const needed = UPDATE_INSTALLERS[api.platform];
    if (!needed || !appUpdater(api) || installers.includes(needed)) return;
    const updates = `a ${PLATFORM_NAMES[api.platform]} app that lists updater() updates itself from what its ${needed} installer makes`;
    if (api.config.without?.includes(needed)) throw new Error(`crossbind: ${updates}, which without leaves out: take ${needed} out of it, or updater out of extensions.`);
    // A publisher's build may narrow the installers its store takes.
    if (api.publisherChanges?.app?.installers !== undefined) {
        throw new Error(`crossbind: ${updates}, which the publisher's build leaves out of app({ installers }): its build lists ${needed} too, or leaves out updater with { without: ['updater'] }.`);
    }
    throw new Error(`crossbind: ${updates}, which app({ installers }) leaves out: list ${needed} in it, or take updater out of extensions.`);
}

// The file a desktop app updates itself from, beside it: a macOS app as a zip, which keeps its signature and Apple's
// ticket, and a Linux or Windows app's of its installers.
function updateFile(api, app, arch, made) {
    const installer = UPDATE_INSTALLERS[api.platform];
    if (installer) {
        const file = made.find(({ name }) => name === installer)?.files[0];
        if (!file) throw new Error(`crossbind: the ${installer} installer made no file of ${app} for its update.`);
        return file;
    }
    const zip = path.join(path.dirname(app), `${api.project.name}-darwin-${arch}.app.zip`);
    fs.rmSync(zip, { force: true });
    api.run(['ditto', '-c', '-k', '--keepParent', app, zip], { cwd: path.dirname(app) });
    return zip;
}

// With a key in the environment, the update a desktop app finds at updater's url, beside the app: its file, and after
// it, as a publisher puts them up in this order, the manifest that gives its version, the file's name and its signature,
// <name>-<platform>-<arch>.update.json. Without a key, none.
export function makeUpdate(api, { app, arch, made }) {
    const signing = updaterSigning(api);
    if (!signing) return [];
    const file = updateFile(api, app, arch, made);
    const target = `${HOST_PLATFORMS[api.platform]}-${arch}`;
    const signature = crypto.sign(null, Buffer.from(signedText(api.app.id, target, signing.version, file)), signing.privateKey).toString('base64');
    const manifest = path.join(path.dirname(app), `${api.project.name}-${target}.update.json`);
    fs.writeFileSync(manifest, `${JSON.stringify({ version: signing.version, file: path.basename(file), signature }, null, 2)}\n`);
    return [file, manifest];
}

export function signingFor(context) {
    const updater = appUpdater(context);
    const seed = Buffer.from(context.settings.UPDATER_PRIVATE_KEY, 'base64');
    if (seed.length !== 32) throw new Error(`crossbind: ${UPDATER_KEY} is no Ed25519 private key, which \`crossbind key create updater\` prints.`);
    const privateKey = crypto.createPrivateKey({ key: Buffer.concat([PRIVATE_DER, seed]), format: 'der', type: 'pkcs8' });
    if (!publicKeyOf(privateKey).equals(Buffer.from(updater.publicKey, 'base64'))) {
        throw new Error(`crossbind: ${UPDATER_KEY} is not the private key of updater's publicKey, so the app would refuse the updates it signs.`);
    }
    return { privateKey, version: updater.version };
}

// What stops an update before anything is built.
export function checkProduct(context) {
    appUpdater(context);
    if (!context.settings.UPDATER_PRIVATE_KEY) return { missing: [`crossbind: updater() has the app update from where it says, so its release takes the update ${UPDATER_KEY} signs: set it, or make a pair with crossbind key create updater.`] };
    signingFor(context);
    return {};
}

// What an update's signature covers: the app's id, the platform and arch it is for, its version and its file's SHA-512,
// so that no file passes for another app's, platform's or version's. The host checks the same text.
function productFile({ file, form, name, work, run }) {
    if (form !== 'app') return file;
    const zip = `${work}/${name}.app.zip`;
    fs.rmSync(zip, { force: true });
    run(['ditto', '-c', '-k', '--keepParent', file, zip]);
    return zip;
}

// The update a desktop app finds at updater's url: its file, and after it, as a store puts them up in this order, the manifest
// that gives its version, the file's name and its signature, <name>-<platform>-<arch>.update.json, one for each machine the
// file is for.
export function packageUpdate(context) {
    const { platform, arch, project, product, work } = context;
    const signing = signingFor(context);
    const file = productFile(context);
    const manifests = [arch].flat().map((one) => {
        const target = `${HOST_PLATFORMS[platform]}-${one}`;
        const signature = crypto.sign(null, Buffer.from(signedText(product.id, target, signing.version, file)), signing.privateKey).toString('base64');
        const manifest = path.join(work, `${project.name}-${target}.update.json`);
        fs.writeFileSync(manifest, `${JSON.stringify({ version: signing.version, file: path.basename(file), signature }, null, 2)}\n`);
        return manifest;
    });
    return [file, ...manifests];
}
