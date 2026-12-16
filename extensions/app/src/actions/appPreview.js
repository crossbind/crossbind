import crypto from 'node:crypto';
import fs from 'node:fs';
import net from 'node:net';
import { pathToFileURL } from 'node:url';
import upath from 'upath';
import {
    buildDependencies, buildWasm, cloudUrl, createBridges, createLib, dayWords, findFiles, getFilteredBuildTargets,
    getTargetParams, isSourceNewer, languageFileEndings, languageHeaders, listSession, loadSystemConfig,
    packageManagerOf, previewAccount, removeSnapshot, state, takeServedPageDir, uploadSnapshot,
} from '../crossbind.js';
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

// The web build's targets of its dev server, as the bundler plugins pick them: the debug build links, the release
// target's bridges bind.
function webTargets() {
    const params = getTargetParams({ platform: ['wasm'], arch: ['wasm32'], runtime: ['st'], runtimeEnv: ['browser'] }, true);
    const [release] = getFilteredBuildTargets(params, { buildType: 'release' });
    const [debug] = getFilteredBuildTargets(params, { buildType: 'debug' });
    return { params, release, debug: debug ?? release };
}

const isPlainObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);

// What the tool's integration says of a preview on it, once its tool.previews has checked the project's tool: the tool
// as the preview names it, and the arguments that make its build write the page into a folder, emptied first, which
// --cloud uploads; either null where it says no more than that it previews.
export function previewedTool({ name: owner, integration, context }) {
    const { previews } = integration.tool;
    const said = (typeof previews === 'function' ? previews(context) : null) ?? {};
    if (!isPlainObject(said) || !['undefined', 'string'].includes(typeof said.name) || !['undefined', 'function'].includes(typeof said.buildArgs)) {
        throw new Error(`crossbind: ${owner}'s tool.previews gives no { name, buildArgs } as a preview takes them: the tool's name as text, and a function of the folder its build writes into.`);
    }
    return { owner, name: said.name ?? null, buildArgs: said.buildArgs ?? null };
}

// A free port of the loopback, which the tool's dev server behind a preview's proxy holds.
const loopbackPort = () => new Promise((resolve, reject) => {
    const server = net.createServer();
    server.once('error', reject);
    server.listen(0, '127.0.0.1', () => {
        const { port } = server.address();
        server.close(() => resolve(port));
    });
});

// A dev run of a tool whose dev server leaves the gate to crossbind, as its integration's devArgs says, or of one with no
// dev server, which crossbind's own serves: the page is served on the loopback, behind crossbind's own proxy where a
// device reaches it (previewProxy.js).
async function proxiedDev({
    preview, where, reach, args, env, runTool,
}) {
    const inner = await loopbackPort();
    const proxy = await startPreviewProxy({
        preview, listen: where.listen, port: preview.port, reach, inner, logger: console,
    });
    try {
        return await runTool('dev', args, env, { server: { port: inner, host: '127.0.0.1' } });
    } finally {
        proxy.close();
    }
}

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

const nativeFiles = () => {
    const { paths, ext } = state.config;
    const pattern = `**/*.{${[...ext.source, ...languageFileEndings()].join(',')}}`;
    return [...new Set([...paths.native, ...languageHeaders(state.config).dirs])].filter((dir) => fs.existsSync(dir)).flatMap((dir) => findFiles(pattern, { cwd: dir }));
};

// A compile that stopped at <crossbind/app.h>, which a web build does not have, named by the files that include it.
export function appHeaderBlocker(error, files, project) {
    const said = `${error?.cause?.stdout ?? ''}${error?.cause?.stderr ?? ''}`;
    if (!said.includes('crossbind/app.h')) return null;
    const including = files.filter((file) => APP_HEADER.test(fs.readFileSync(file, 'utf8'))).map((file) => upath.relative(project, file));
    return new Error(`crossbind: ${including.join(', ') || "the project's native code"} includes <crossbind/app.h>, the app's native API, which a preview's WebAssembly does not have: keep it under #ifdef CROSSBIND_APP, or run crossbind app dev.`, { cause: error });
}

// The web build's native code, as the page's first /crossbind.js would build it, so a compile that fails stops the
// preview and removes its listing.
async function buildNative({ params, release, debug }, files) {
    await buildDependencies({ targetParams: { ...params, buildType: [debug.buildType] } });
    const force = isSourceNewer(debug);
    let sourceBuilt;
    try {
        sourceBuilt = createLib(debug, 'Source', { force, buildSource: true });
    } catch (error) {
        throw appHeaderBlocker(error, files, state.config.paths.project) ?? error;
    }
    const bridges = createBridges(release).map(({ bridge }) => bridge);
    const nativeGlob = [`${state.config.paths.cli}/assets/cpp-runtime/commonBridges.cpp`, ...bridges];
    const bridgeBuilt = createLib(debug, 'Bridge', { force, buildSource: false, nativeGlob });
    await buildWasm(debug, { force: force || Boolean(sourceBuilt) || Boolean(bridgeBuilt) });
}

// What a preview prints: its project and the tool as its integration names it, the account it opens on, where it runs,
// and the QR code of its link, which names the session alone.
function printPreview({
    name, tool, account, id, where,
}) {
    const link = `${OPEN_PAGE}?s=${id}`;
    const identity = identityLine(state.config);
    console.log(`crossbind app preview: ${name}, protocol ${PREVIEW_PROTOCOL}${tool.name ? `, ${tool.name}` : ''}`);
    console.log(`  signed in to crossbind cloud as ${account.name}`);
    where.forEach((line) => console.log(`  ${line}`));
    console.log(`  scan this with a phone's camera, or open ${link}`);
    qrLines(link).forEach((line) => console.log(`  ${line}`));
    console.log(`  Projects lists it in the crossbind app on every device signed in as ${account.name}`);
    if (identity) console.log(`  ${identity}`);
}

// The project's web build in preview mode, which takes no key: its exit code, and the folder it wrote, where the tool's
// integration says, else where the build says it wrote it, else where the tool writes the page after its own hooks
// (tool.page).
async function builtSnapshot({
    owner, args, tool, runTool,
}) {
    const env = { ...process.env, CROSSBIND_APP_PREVIEW: JSON.stringify({ build: true }) };
    if (tool.buildArgs) {
        const outDir = `${state.config.paths.build}/snapshot`;
        fs.rmSync(outDir, { recursive: true, force: true });
        return { code: await runTool('build', [...tool.buildArgs(outDir), ...args], env, { isPreview: true }), dir: outDir };
    }
    const record = `${state.config.paths.build}/snapshot.json`;
    fs.mkdirSync(state.config.paths.build, { recursive: true });
    fs.rmSync(record, { force: true });
    const code = await runTool('build', args, { ...env, CROSSBIND_APP_DEV_PAGE: record }, { isPreview: true });
    const recorded = takeServedPageDir(record);
    if (code !== 0) return { code, dir: null };
    const { page } = owner.integration.tool;
    const dir = recorded ?? (page ? upath.resolve(owner.context.project, page(owner.context).dir) : null);
    if (!dir || !fs.existsSync(dir)) {
        throw new Error(`crossbind: crossbind app preview --cloud uploads the page the tool's build writes, and the build named no folder it wrote it to: crossbind() must be among the plugins of ${tool.owner}'s build.`);
    }
    return { code, dir };
}

// --cloud: the project's web build in preview mode uploaded as a snapshot that the crossbind app on the account's devices
// lists and opens from anywhere; it prints the same QR code, and ends.
async function uploadedPreview({
    url, account, args, owner, tool, runTool, snapshot,
}) {
    const { name } = state.config.general;
    const { code, dir } = snapshot ? { code: 0, dir: await snapshot() } : await builtSnapshot({
        owner, args, tool, runTool,
    });
    if (code !== 0) return code;
    const { id, version, expiresOn } = await uploadSnapshot({
        url, token: account.token, project: { id: projectIdOf(name, state.config.paths.project), name }, protocol: PREVIEW_PROTOCOL, dir,
    });
    printPreview({
        name, tool, account, id, where: [`uploaded as a snapshot, version ${version}, kept until ${dayWords(expiresOn)}`],
    });
    return 0;
}

// --cloud --remove: the project's snapshot removed from crossbind cloud, found as an upload finds it. It needs the
// project's name, which crossbind cloud lists projects by, and this machine's sign-in, and nothing of a web build.
async function removedPreview() {
    const { name } = state.config.general;
    const named = listedNameProblem(name);
    if (named) throw new Error(named);
    const url = cloudUrl(loadSystemConfig());
    const account = await previewAccount({ url });
    await removeSnapshot({
        url, token: account.token, project: { id: projectIdOf(name, state.config.paths.project), name }, protocol: PREVIEW_PROTOCOL,
    });
    console.log(`crossbind app preview: ${name}`);
    console.log(`  signed in to crossbind cloud as ${account.name}`);
    console.log(`  removed its snapshot from crossbind cloud: no device signed in as ${account.name} lists it now`);
    return 0;
}

// crossbind app preview: what it checks before it prints anything, in order, the account it opens on, then the
// project's tool (`owner`, as appTool gives it) in preview mode, whose exit code it gives back, with its session on the
// account's list meanwhile; with --cloud (`asSnapshot`), its web build uploaded as a snapshot instead, or with --remove
// too (`isRemoval`), the snapshot removed.
export default async function appPreview({
    host, port, asSnapshot, isRemoval, args, owner, runTool, page, work,
}) {
    if (isRemoval && !asSnapshot) throw new Error('crossbind: --remove removes this project\'s snapshot from crossbind cloud, with --cloud: crossbind app preview --cloud --remove.');
    if (isRemoval) return removedPreview();
    // The web build's native code compiles without CROSSBIND_APP here, and its dev server is no app's.
    for (const variable of APP_BUILD_ENV) delete process.env[variable];
    const tool = page ? {} : previewedTool(owner);
    const api = await projectPageApi();
    let asked;
    if (page) {
        const file = upath.join(work, 'preview.mjs');
        fs.writeFileSync(file, previewModuleSource(api, { isLoadedAtRun: true }));
        asked = { platformFrom: PREVIEW_PLATFORM.replace('?.', '.'), replaced: { '@crossbind/extension-app/page': file } };
    }
    const targets = webTargets();
    const blockers = previewBlockers(state.config, targets.debug);
    if (blockers.length > 0) throw new Error(blockers.join('\n'));
    const named = listedNameProblem(state.config.general.name);
    if (named) throw new Error(named);
    const cloud = cloudUrl(loadSystemConfig());
    const account = await previewAccount({ url: cloud });
    if (asSnapshot) {
        return uploadedPreview({
            url: cloud, account, args, owner, tool, runTool, snapshot: page && (() => page.build(asked)),
        });
    }
    const where = previewHost(host, host === undefined || ['0.0.0.0', '::'].includes(host) ? await defaultRouteAddress() : null);
    const chosenPort = await previewPort(where.listen, port);
    const files = nativeFiles();

    const key = newPreviewKey();
    const id = crypto.randomBytes(SESSION_ID_BYTES).toString('base64url');
    const { name } = state.config.general;
    const update = UPDATES[packageManagerOf(state.config.paths.project, process.env.npm_config_user_agent)];
    const address = `${urlHost(where.address)}:${chosenPort}`;
    const listed = await listSession({
        url: cloud,
        token: account.token,
        id,
        session: {
            source: 'dev',
            project: { id: projectIdOf(name, state.config.paths.project), name },
            addresses: [listedAddress(where.address, chosenPort)],
            protocol: PREVIEW_PROTOCOL,
            key,
        },
    });
    printPreview({
        name,
        tool,
        account,
        id,
        where: [`on ${address}${where.interface ? ` (${where.interface})` : ''}${where.listen === where.address ? '' : `, listening on ${where.listen}`}`],
    });

    try {
        if (files.length > 0) await buildNative(targets, files);
    } catch (error) {
        await listed.stop();
        throw error;
    }

    const session = {
        protocol: PREVIEW_PROTOCOL, project: { name }, crossbind: CROSSBIND_VERSION, update, account: { id: account.id, name: account.name }, session: id,
    };
    const preview = {
        key, address: where.address, listen: where.listen, port: chosenPort, session, update,
    };
    if (page) {
        let proxy;
        try {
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
    const env = { ...process.env, CROSSBIND_APP_PREVIEW: JSON.stringify(preview) };
    // A Ctrl-C ends the tool, then the preview once its session is off the list: crossbind's own end at a SIGINT
    // (utils/logger.js) is set aside until the tool has ended, and a second Ctrl-C meanwhile ends it at once.
    const onInterrupt = process.listeners('SIGINT');
    onInterrupt.forEach((listener) => process.off('SIGINT', listener));
    try {
        const { devArgs, watch, rebuilds } = owner.integration.tool;
        if (devArgs || watch || rebuilds) {
            return await proxiedDev({
                preview, where, reach: address, args, env, runTool,
            });
        }
        return await runTool('dev', args, env);
    } finally {
        onInterrupt.forEach((listener) => process.on('SIGINT', listener));
        await listed.stop();
    }
}

export function previewPage({ options: { host, port, cloud, remove }, page, work }) {
    return appPreview({ host, port, asSnapshot: cloud, isRemoval: remove, page, work });
}
