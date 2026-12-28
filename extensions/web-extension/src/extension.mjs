import fs from 'node:fs';
import path from 'node:path';
import { checkFiles, copyPage, localPage } from 'crossbind/kit';

function checkNames(files) {
    const collision = files.find(file => typeof file === 'string' && /^(?:build\.txt|package\.zip|source\.zip)(?:\/|$)/i.test(file));
    if (collision) throw new Error('Reserved extension file: ' + collision);
}

// The unpacked output and Safari's packager take the whole directory, while zip takes only the named files.
function checkPreparedFiles(directory, files) {
    checkNames(files);
    checkFiles(directory, files);
    const members = new Set(files);
    for (const item of fs.readdirSync(directory, { recursive: true, withFileTypes: true })) {
        if (item.isDirectory()) continue;
        const file = path.relative(directory, path.join(item.parentPath, item.name)).split(path.sep).join('/');
        if (!item.isFile() || !members.has(file)) throw new Error('Unexpected extension file: ' + file);
    }
}

function zip(directory, { work, run }, archive, files) {
    // The temporary archive always starts empty, even when a rebuild removed a member.
    using temporary = fs.mkdtempDisposableSync(path.join(work, 'archive-'));
    const target = path.join(temporary.path, archive);
    run(['zip', '-qX', target, ...files], { in: directory, env: { ZIPOPT: '' }, image: null });
    fs.renameSync(target, path.join(work, archive));
    return { [archive]: archive };
}

// Keep the sources outside the installable extension. Prebuilt assets are copied verbatim.
// A build step can substitute its inputs and instructions for its generated files.
async function reviewArchive(directory, context, files, review) {
    using temporary = fs.mkdtempDisposableSync(path.join(context.work, 'review-'));
    const source = temporary.path;
    copyPage(directory, source, files);
    const extra = await review?.(source, context) ?? {};
    const members = [...files, ...(extra.files ?? [])];
    checkNames(members);
    checkFiles(source, members);
    const instructions = ['The listed page assets are copied into the extension without compilation.', '', ...(extra.instructions ?? [])];
    fs.writeFileSync(path.join(source, 'BUILD.txt'), instructions.join('\n'), { flag: 'wx' });
    return zip(source, context, 'firefox-source.zip', ['BUILD.txt', ...members]);
}

// Check the policy and file references that actually ship, including after browser-specific edits.
function validate(manifest, files) {
    const policy = manifest?.content_security_policy?.extension_pages;
    const directives = new Map();
    for (const rule of typeof policy === 'string' ? policy.split(';') : []) {
        const [directive, ...values] = rule.trim().split(/\s+/);
        const key = directive.toLowerCase();
        if (!key) continue;
        if (directives.has(key)) throw new Error('Duplicate CSP directive: ' + key);
        directives.set(key, values);
    }
    const scripts = directives.get('script-src');
    if (!scripts?.includes("'wasm-unsafe-eval'")) throw new Error("WebAssembly needs 'wasm-unsafe-eval' in script-src.");
    const onlySelf = key => directives.get(key)?.join(' ') === "'self'";
    if (scripts.length !== 2 || !scripts.includes("'self'") || !onlySelf('connect-src')
        || ['worker-src', 'script-src-elem'].some(key => directives.has(key) && !onlySelf(key))) {
        throw new Error('Offline extensions require package-only script-src and connect-src.');
    }
    const background = manifest.background;
    const worker = background?.service_worker;
    const page = background?.scripts;
    if (manifest.manifest_version !== 3 || background?.page !== undefined || (worker !== undefined) === (page !== undefined) ||
        (page !== undefined && (!Array.isArray(page) || !page.length))) {
        throw new Error('Expected an MV3 manifest with one background entry type.');
    }
    for (const file of [manifest.action?.default_popup, ...(page ?? [worker])]) {
        if (typeof file !== 'string' || !files.includes(file)) throw new Error('Missing packaged extension entry: ' + file);
    }
}

export function webExtension({ name, root, source, files: selected, adapt, prepare, bundle }) {
    if (!Array.isArray(selected) || !selected.includes('manifest.json')) throw new Error('Include manifest.json in the extension files.');
    const files = [...selected];
    checkNames(files);
    if (typeof root !== 'string' || !path.isAbsolute(root)) throw new Error('Supply an absolute extension project root.');
    if (typeof source !== 'string' || !source) throw new Error('Supply an extension source directory.');
    const background = name === 'firefox' ? 'scripts' : 'service_worker';
    function checkManifest(manifest, members) {
        validate(manifest, members);
        if (!Object.hasOwn(manifest.background, background)) throw new Error('Expected background.' + background + ' for ' + name);
    }
    return localPage({
        name, root: path.resolve(import.meta.dirname, '..'), source: path.resolve(root, source), files,
        async prepare(directory, context) {
            const file = path.join(directory, 'manifest.json');
            const manifest = JSON.parse(fs.readFileSync(file, 'utf8'));
            const output = adapt ? adapt(manifest) : manifest;
            checkManifest(output, files);
            const generated = await prepare?.(directory, context, output) ?? {};
            const members = [...files, ...(generated.files ?? [])];
            if (prepare) {
                checkPreparedFiles(directory, members);
                checkManifest(output, members);
            }
            for (const asset of members.filter(item => /\.wasm$/i.test(item))) {
                if (!WebAssembly.validate(fs.readFileSync(path.join(directory, asset)))) throw new Error('Invalid packaged Wasm: ' + asset);
            }
            if (adapt || prepare) fs.writeFileSync(file, JSON.stringify(output, null, 4) + '\n');
            if (bundle) return bundle(directory, context, members);
            const result = zip(directory, context, name + '.zip', members);
            if (name === 'firefox') {
                Object.assign(result, await reviewArchive(directory, context, generated.review ? files : members, generated.review));
            }
            return result;
        },
    });
}

export function chrome({ root = process.cwd(), source = 'src', files = ['manifest.json', 'popup.html', 'popup.js', 'worker.js'], prepare } = {}) {
    return webExtension({ name: 'chrome', root, source, files, prepare });
}

export function firefox({ root, source, files, prepare, id, dataCollection } = {}) {
    if (typeof id !== 'string' || !/^(?:[\w.-]+@[\w.-]+|\{[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}\})$/i.test(id)) {
        throw new Error('Supply an email-style or UUID Gecko id.');
    }
    return webExtension({
        name: 'firefox', root, source, files, prepare,
        adapt({ background, browser_specific_settings: settings, ...manifest }) {
            if (!background?.service_worker || background.scripts !== undefined || background.page !== undefined) throw new Error('Expected an MV3 service worker to adapt.');
            return {
                ...manifest,
                background: { scripts: [background.service_worker], type: background.type },
                browser_specific_settings: {
                    ...settings,
                    gecko: {
                        ...settings?.gecko, id,
                        data_collection_permissions: dataCollection ?? settings?.gecko?.data_collection_permissions,
                    },
                },
            };
        },
    });
}
