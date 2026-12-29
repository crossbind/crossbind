import crypto from 'node:crypto';
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
import upath from 'upath';
import { cloudUrl, dayWords, listSession, previewAccount, removeSnapshot, uploadSnapshot } from '@crossbind/core-account';
import { resolveAppPageApi } from '../utils/resolveAppHost.js';
import { identityLine, previewBlockers } from '../utils/previewBlockers.js';
import { PREVIEW_PLATFORM, previewModuleSource } from '../utils/previewModule.js';
import { PREVIEW_PROTOCOL, listedNameProblem, newPreviewKey } from '../utils/previewSession.js';
import startPreviewProxy from '../utils/previewProxy.js';
import {
    defaultRouteAddress, listedAddress, previewHost, previewPort, urlHost,
} from '../utils/previewAddress.js';
import { halfBlocks, qrMatrix } from '../utils/qrMatrix.js';

const { version: CROSSBIND_VERSION } = JSON.parse(fs.readFileSync(new URL('../../package.json', import.meta.url), 'utf8'));
const UPDATES = {
    npm: 'npm update crossbind', pnpm: 'pnpm up crossbind', yarn: 'yarn up crossbind', bun: 'bun update crossbind',
};
// What tells a bundler plugin it builds an app, which a preview's web build leaves out.
const APP_BUILD_ENV = ['CROSSBIND_APP_BUILD', 'CROSSBIND_APP_PLATFORM', 'CROSSBIND_APP_DEVICE'];
const APP_HEADER = /#\s*include\s*[<"]crossbind\/app\.h[>"]/;
// What a QR code or a link opens a session with: crossbind.dev's page, which hands it to the crossbind app. It names
// the session alone; the device reads the rest, the key among it, from its own account's list.
const OPEN_PAGE = 'https://crossbind.dev/open/';
const SESSION_ID_BYTES = 16;
const PROJECT_ID_BYTES = 16;
// Black on bright white, so that a terminal's dark theme does not turn the code over.
const BLACK_ON_WHITE = ['\x1b[30;107m', '\x1b[0m'];

// The project's id on the account's list, the same at each run and for no other project, from its name and its root's
// real path, with nothing written to disk.
export const projectIdOf = (name, root) => crypto.createHash('sha256').update(`crossbind-project.${name}.${fs.realpathSync(root)}`).digest()
    .subarray(0, PROJECT_ID_BYTES).toString('base64url');

// A session's QR code as the terminal shows it, in its own colours under NO_COLOR.
export const qrLines = (link, env = process.env) => halfBlocks(qrMatrix(link).modules)
    .map((line) => (env.NO_COLOR ? line : `${BLACK_ON_WHITE[0]}${line}${BLACK_ON_WHITE[1]}`));

// The project's own @crossbind/extension-app/page as Node imports it, whose names the module of the project's side passes on.
export async function projectPageApi(file = resolveAppPageApi()) {
    let api;
    try {
        api = await import(pathToFileURL(file).href);
    } catch (error) {
        throw new Error(`crossbind: crossbind app preview reads the names of this project's @crossbind/extension-app/page from ${file}, which Node cannot import: ${error.message}. Update @crossbind/extension-app to match crossbind.`, { cause: error });
    }
    previewModuleSource(api);
    return api;
}

// A compile that stopped at <crossbind/app.h>, which a web build does not have, named by the files that include it.
export function appHeaderBlocker(error, files, project) {
    const said = `${error?.cause?.stdout ?? ''}${error?.cause?.stderr ?? ''}`;
    if (!said.includes('crossbind/app.h')) return null;
    const including = files.filter((file) => APP_HEADER.test(fs.readFileSync(file, 'utf8'))).map((file) => upath.relative(project, file));
    return new Error(`crossbind: ${including.join(', ') || "the project's native code"} includes <crossbind/app.h>, the app's native API, which a preview's WebAssembly does not have: keep it under #ifdef CROSSBIND_APP, or run crossbind app dev.`, { cause: error });
}

// The web build's native code, as the page's first /crossbind.js would build it, so a compile that fails stops the
// preview and removes its listing.
async function buildNative(native, files, root) {
    try {
        await native.build();
    } catch (error) {
        throw appHeaderBlocker(error, files, root) ?? error;
    }
}

// What a preview prints: its project, the account it opens on, where it runs,
// and the QR code of its link, which names the session alone.
function printPreview({
    name, account, id, where, identity,
}) {
    const link = `${OPEN_PAGE}?s=${id}`;
    console.log(`crossbind app preview: ${name}, protocol ${PREVIEW_PROTOCOL}`);
    console.log(`  signed in to crossbind cloud as ${account.name}`);
    where.forEach((line) => console.log(`  ${line}`));
    console.log(`  scan this with a phone's camera, or open ${link}`);
    qrLines(link).forEach((line) => console.log(`  ${line}`));
    console.log(`  Projects lists it in the crossbind app on every device signed in as ${account.name}`);
    if (identity) console.log(`  ${identity}`);
}

// --cloud: the project's web build in preview mode uploaded as a snapshot that the crossbind app on the account's devices
// lists and opens from anywhere; it prints the same QR code, and ends.
async function uploadedPreview({ url, account, dir, identity, presentation, project: { name, root } }) {
    const { id, version, expiresOn } = await uploadSnapshot({
        url, token: account.token, project: { id: projectIdOf(name, root), name }, protocol: PREVIEW_PROTOCOL, dir, presentation,
    });
    printPreview({
        name, account, id, identity, where: [`uploaded as a snapshot, version ${version}, kept until ${dayWords(expiresOn)}`],
    });
    return 0;
}

// --cloud --remove: the project's snapshot removed from crossbind cloud, found as an upload finds it. It needs the
// project's name, which crossbind cloud lists projects by, and this machine's sign-in, and nothing of a web build.
async function removedPreview({ name, root }, settings) {
    const named = listedNameProblem(name);
    if (named) throw new Error(named);
    const url = cloudUrl(settings);
    const account = await previewAccount({ url });
    await removeSnapshot({
        url, token: account.token, project: { id: projectIdOf(name, root), name }, protocol: PREVIEW_PROTOCOL,
    });
    console.log(`crossbind app preview: ${name}`);
    console.log(`  signed in to crossbind cloud as ${account.name}`);
    console.log(`  removed its snapshot from crossbind cloud: no device signed in as ${account.name} lists it now`);
    return 0;
}

// A hint for the Open sheet. Only a user gesture on that sheet can grant VR.
export function previewPresentation({ extensions = [] }, requested) {
    if (requested !== undefined) {
        if (!['window', 'vr', 'hybrid'].includes(requested)) throw new Error('crossbind: --presentation takes window, vr or hybrid.');
        return requested;
    }
    if (!extensions.some(extension => extension.name === 'openxr')) return 'window';
    return extensions.some(extension => extension.gives?.['app:part']?.android?.window?.hybrid === true) ? 'hybrid' : 'vr';
}

// A preview uses the same page tool as a build. Only the proxy and the account know the session key.
export async function previewPage({ options, page, work, project, settings, log }, app) {
    const { host, port, cloud: asSnapshot, remove: isRemoval, web, snapshot } = options;
    const { name, root } = project;
    if ((web || isRemoval) && options.presentation !== undefined) throw new Error('crossbind: --presentation applies to Lab previews only.');
    if (web && (asSnapshot || isRemoval)) throw new Error('crossbind: --web opens a local preview. Leave out --cloud and --remove.');
    if (options.link && snapshot === undefined) throw new Error('crossbind: --link needs --web --snapshot <id>.');
    if (snapshot !== undefined) {
        if (!web) throw new Error('crossbind: open a workspace snapshot with --web --snapshot <id>.');
        if (host !== undefined || port !== undefined) throw new Error('crossbind: --snapshot uses a fresh local port. Leave out --host and --port.');
        const { snapshotPreview } = await import('../web/snapshot.js');
        return snapshotPreview(options, settings, log);
    }
    if (options.workspace !== undefined || options.project !== undefined) throw new Error('crossbind: --workspace and --project need --web --snapshot <id>.');
    if (isRemoval && !asSnapshot) throw new Error('crossbind: --remove removes this project\'s snapshot from crossbind cloud, with --cloud: crossbind app preview --cloud --remove.');
    if (isRemoval) return removedPreview(project, settings);
    // The web build's native code compiles without CROSSBIND_APP here, and its dev server is no app's.
    for (const variable of APP_BUILD_ENV) delete process.env[variable];
    if (web) {
        const { webPreview } = await import('../web/server.js');
        return webPreview({ page, project, host, port, app, buildNative });
    }
    const api = await projectPageApi();
    const file = upath.join(work, 'preview.mjs');
    fs.writeFileSync(file, previewModuleSource(api, { isLoadedAtRun: true }));
    // An extension's page imports @crossbind/core-app-page, whose names the module passes on too.
    const asked = { platformFrom: PREVIEW_PLATFORM.replace('?.', '.'), replaced: { '@crossbind/extension-app/page': file, '@crossbind/core-app-page': file } };
    const native = await page.native();
    const presentation = previewPresentation(native, options.presentation);
    const blockers = previewBlockers(native, native.target);
    const identity = identityLine({ app });
    if (blockers.length > 0) throw new Error(blockers.join('\n'));
    const named = listedNameProblem(name);
    if (named) throw new Error(named);
    const cloud = cloudUrl(settings);
    const account = await previewAccount({ url: cloud });
    if (asSnapshot) return uploadedPreview({ url: cloud, account, dir: await page.build(asked), identity, project, presentation });
    const where = previewHost(host, host === undefined || ['0.0.0.0', '::'].includes(host) ? await defaultRouteAddress() : null);
    const chosenPort = await previewPort(where.listen, port);
    const files = native.sources();

    const key = newPreviewKey();
    const id = crypto.randomBytes(SESSION_ID_BYTES).toString('base64url');
    const update = UPDATES[native.manager];
    const address = `${urlHost(where.address)}:${chosenPort}`;
    const listed = await listSession({
        url: cloud,
        token: account.token,
        id,
        session: {
            source: 'dev',
            project: { id: projectIdOf(name, root), name },
            addresses: [listedAddress(where.address, chosenPort)],
            protocol: PREVIEW_PROTOCOL,
            key,
        },
    });
    printPreview({
        name,
        identity,
        account,
        id,
        where: [`on ${address}${where.interface ? ` (${where.interface})` : ''}${where.listen === where.address ? '' : `, listening on ${where.listen}`}`],
    });

    const session = {
        protocol: PREVIEW_PROTOCOL, project: { name }, presentation, crossbind: CROSSBIND_VERSION, update, account: { id: account.id, name: account.name }, session: id,
    };
    const preview = {
        key, address: where.address, listen: where.listen, port: chosenPort, session, update,
    };
    let proxy;
    try {
        if (files.length > 0) await buildNative(native, files, root);
        const served = await page.serve(asked, { port: 0, host: '127.0.0.1' });
        const { port: inner, pathname } = new URL(served.url);
        proxy = await startPreviewProxy({ preview, listen: where.listen, port: chosenPort, reach: address,
            inner: Number(inner), pathname, logger: console });
        return await served.ended;
    } finally {
        proxy?.close();
        await listed.stop();
    }
}
