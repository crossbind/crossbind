// Run the API-only Android probe on an isolated crossbind_lab_hybrid AVD.
// Build with CROSSBIND_APP_E2E=1 CROSSBIND_APP_HYBRID_E2E=1, Projects enabled.
// ANDROID_SERIAL must name this test's emulator. --manifest checks the APK alone.
// Start a fresh crossbind_lab_hybrid phone AVD matching the APK ABI with
// emulator -avd crossbind_lab_hybrid -no-window -no-snapshot -no-audio
// ANDROID_SERIAL=emulator-5554 node app/e2e/run.mjs --hybrid [path/to.apk]
// CROSSBIND_PREVIOUS_APK selects the earlier signed test APK to upgrade.
// With CROSSBIND_PREVIOUS_APK_SESSION=1 both APKs must carry this probe.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { once } from 'node:events';
import { existsSync, readdirSync } from 'node:fs';
import { createServer } from 'node:http';
import { join, resolve } from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';
import { CLOUD_PORT, RUN_PORT, SNAPSHOTS_PORT, TEST_ID } from './test-build.mjs';

const sdk = process.env.ANDROID_HOME || process.env.ANDROID_SDK_ROOT;
const panel = 'dev.crossbind.app.CrossbindActivity';
const immersive = 'dev.crossbind.extension.openxr.ImmersiveActivity';
// In a build with CROSSBIND_APP_GODOT=1 alone.
const game = 'dev.crossbind.extension.godot.GameActivity';
const launcher = 'android.intent.category.LAUNCHER';
const windowCategory = 'com.oculus.intent.category.2D';
const vr = 'com.oculus.intent.category.VR';
const hmd = 'org.khronos.openxr.intent.category.IMMERSIVE_HMD';
const main = 'android.intent.action.MAIN';
const resultPort = 27859;
const executable = name => process.platform === 'win32' ? name + '.exe' : name;
const run = (program, ...args) => execFileSync(program, args, { encoding: 'utf8', timeout: 45000, maxBuffer: 4 * 1024 * 1024 }).trimEnd();

function tool() {
    if (process.env.AAPT2) return process.env.AAPT2;
    if (sdk) {
        const root = join(sdk, 'build-tools');
        const paths = readdirSync(root).sort((a, b) => b.localeCompare(a, 'en', { numeric: true }));
        for (const version of paths) {
            const file = join(root, version, executable('aapt2'));
            if (existsSync(file)) return file;
        }
    }
    return 'aapt2';
}

// Scope each attribute and category to its element. A second activity with
// the right attributes must not hide an exported one or a wrong launcher.
function manifest(file, checkOnly) {
    const tree = run(tool(), 'dump', 'xmltree', file, '--file', 'AndroidManifest.xml');
    const nodes = [];
    const stack = [];
    for (const line of tree.split(/\r?\n/)) {
        const element = /^(\s*)E: (\S+)/.exec(line);
        if (element) {
            const depth = element[1].length;
            while (stack.length && stack.at(-1).depth >= depth) stack.pop();
            const node = { depth, tag: element[2], attrs: {}, children: [] };
            stack.at(-1)?.children.push(node);
            stack.push(node);
            nodes.push(node);
            continue;
        }
        const attr = /^\s*A: (?:\S+:)?(\w+)(?:\(0x[\da-f]+\))?=(?:"([^"]*)"|(\S+))/.exec(line);
        if (attr) stack.at(-1).attrs[attr[1]] = attr[2] ?? attr[3];
    }
    const named = (tag, name) => {
        const matches = nodes.filter(node => node.tag === tag && (!name || node.attrs.name === name));
        assert.equal(matches.length, 1, 'Expected one ' + tag + ' ' + (name ?? ''));
        return matches[0];
    };
    const packageName = named('manifest').attrs.package;
    // The store package can be inspected offline. Only a test build can be installed here.
    if (!checkOnly || packageName !== 'dev.crossbind.lab') assert.equal(packageName, TEST_ID);
    const sdk = named('http://schemas.meta.com/metavr-sdk:uses-metavr-sdk').attrs;
    assert.equal(sdk.minSdkVersion, '69');
    assert.ok(Number(sdk.targetSdkVersion) >= 207);
    for (const name of ['android.hardware.vr.headtracking', 'android.hardware.screen.landscape', 'oculus.software.handtracking', 'com.oculus.feature.PASSTHROUGH']) {
        assert.equal(named('uses-feature', name).attrs.required, 'false', name);
    }
    // Meta's store takes no app with VR that names no graphics version.
    assert.deepEqual(nodes.filter(node => node.tag === 'uses-feature' && node.attrs.glEsVersion).map(node => Number(node.attrs.glEsVersion)), [0x30000]);
    for (const permission of ['org.khronos.openxr.permission.OPENXR', 'org.khronos.openxr.permission.OPENXR_SYSTEM', 'com.oculus.permission.HAND_TRACKING']) {
        named('uses-permission', permission);
    }
    named('meta-data', 'com.oculus.supportedDevices');
    const front = named('activity', panel);
    const own = { [immersive]: '.immersive', ...(nodes.some(node => node.attrs.name === game) && { [game]: '.game' }) };
    assert.equal(front.attrs.exported, 'true');
    assert.notEqual(front.attrs.resizeableActivity, 'false');
    assert.notEqual(front.attrs.excludeFromRecents, 'true');
    assert.ok(front.children.some(node => node.tag === 'layout' && node.attrs.defaultWidth && node.attrs.defaultHeight));
    for (const [name, affinity] of Object.entries(own)) {
        const { attrs } = named('activity', name);
        assert.equal(attrs.exported, 'false', name);
        assert.equal(attrs.taskAffinity, packageName + affinity);
        assert.equal(attrs.excludeFromRecents, 'true', name);
        assert.equal(attrs.resizeableActivity, 'false', name);
    }
    const components = nodes.filter(node => ['activity', 'activity-alias'].includes(node.tag));
    assert.ok(!components.some(node => own[node.attrs.targetActivity] && node.attrs.exported !== 'false'));
    for (const [category, owners] of [[launcher, [panel]], [windowCategory, [panel]], [vr, Object.keys(own)], [hmd, Object.keys(own)]]) {
        const found = components.flatMap(node => node.children.filter(child => child.tag === 'intent-filter'
            && child.children.some(item => item.tag === 'action' && item.attrs.name === main)
            && child.children.some(item => item.tag === 'category' && item.attrs.name === category)).map(() => node.attrs.name));
        assert.deepEqual(found.sort(), owners.sort(), category);
    }
    console.log('PASS compiled Lab manifest: one 2D launcher, private immersive task, optional XR features.');
}

async function results() {
    const { promise, resolve: accept, reject } = Promise.withResolvers();
    const server = createServer(async (request, response) => {
        if (request.method !== 'POST' || request.url !== '/hybrid' || request.headers.origin !== 'https://appassets.androidplatform.net') {
            response.writeHead(403).end();
            return;
        }
        response.setHeader('Access-Control-Allow-Origin', request.headers.origin);
        try {
            let body = '';
            for await (const chunk of request.setEncoding('utf8')) {
                body += chunk;
                if (body.length > 8192) throw new Error('Oversized hybrid probe report.');
            }
            const result = JSON.parse(body);
            response.end('', () => accept(result));
        } catch (error) {
            response.writeHead(400).end();
            reject(error);
        }
    });
    server.listen(resultPort, '127.0.0.1');
    await once(server, 'listening');
    return { promise, reject, stop() { server.close(); server.closeAllConnections(); } };
}

async function test(apk) {
    const { previewHarness } = await import('./hybrid-preview.mjs');
    const serial = process.env.ANDROID_SERIAL;
    assert.match(serial ?? '', /^emulator-\d+$/, 'Select only a dedicated emulator with ANDROID_SERIAL.');
    const adb = (...args) => run(sdk ? join(sdk, 'platform-tools', executable('adb')) : 'adb', '-s', serial, ...args);
    const shell = (...args) => adb('shell', ...args);
    assert.equal(adb('emu', 'avd', 'name').split(/\r?\n/)[0], 'crossbind_lab_hybrid');
    assert.equal(shell('getprop', 'ro.kernel.qemu'), '1');
    assert.equal(shell('getprop', 'sys.boot_completed'), '1');
    assert.doesNotMatch(shell('pm', 'list', 'features'), /feature:(android\.hardware\.vr\.headtracking|oculus\.hardware\.standalone_vr)/);
    assert.equal(shell('pm', 'list', 'packages', TEST_ID), '', 'The test requires a fresh emulator.');
    const previous = process.env.CROSSBIND_PREVIOUS_APK;
    const preserveSession = process.env.CROSSBIND_PREVIOUS_APK_SESSION === '1';
    if (preserveSession) assert.ok(previous, 'The earlier hybrid APK is required to test sign-in persistence.');
    const update = install => run(process.execPath, join(import.meta.dirname, '../../scripts/xr/check-update.mjs'),
        '--fixture', ...(install ? ['--upgrade'] : []), previous, apk);
    const launch = () => {
        for (const category of [launcher, windowCategory]) {
            const found = shell('cmd', 'package', 'query-activities', '--components', '-a', main, '-c', category, '-p', TEST_ID);
            assert.equal(found, TEST_ID + '/' + panel, category);
        }
        const output = shell('am', 'start', '-W', '-a', main, '-c', launcher, '-p', TEST_ID);
        assert.match(output, /Status: ok/);
    };
    const report = await results();
    let upgraded = false, signedIn = 0;
    const openLink = url => {
        assert.match(url, /^dev\.crossbind\.lab:\/\/(?:signed-in\?code=[\w-]{43}&state=[\w-]{43}|open)$/);
        if (url.startsWith('dev.crossbind.lab://signed-in?')) signedIn++;
        if (preserveSession && !upgraded && url === 'dev.crossbind.lab://open') {
            // The first project proves the original APK has an account. The
            // next project needs that same account after replacing the APK.
            try {
                console.log(update(true));
                upgraded = true;
                launch();
            } catch (error) {
                report.reject(error);
            }
            return;
        }
        const started = shell('am', 'start', '-a', 'android.intent.action.VIEW', '-d', "'" + url + "'", '-p', TEST_ID);
        assert.doesNotMatch(started, /Error:|Exception/);
    };
    const reversed = [];
    let harness, timer;
    try {
        for (const port of [RUN_PORT, CLOUD_PORT, SNAPSHOTS_PORT, resultPort]) {
            adb('reverse', '--no-rebind', 'tcp:' + port, 'tcp:' + port);
            reversed.push(port);
        }
        harness = await previewHarness({ openLink });
        if (preserveSession) {
            update(false); // Both identities and versions must match before installing either APK.
            manifest(previous, false);
            assert.match(adb('install', resolve(previous)), /Success/);
        } else if (previous) console.log(update(true));
        else assert.match(adb('install', apk), /Success/);
        launch();
        const result = await Promise.race([report.promise, new Promise((_, reject) => {
            timer = setTimeout(() => reject(new Error('Lab did not finish its hybrid probe in 120 s. Check the test build flags.')), 120000);
        })]);
        assert.ifError(result.error ? new Error(result.error) : null);
        assert.equal(result.panel, true);
        assert.equal(result.supported, false);
        assert.match(result.rejected, /needs an XR headset with head tracking/);
        assert.deepEqual(result.roles, ['project', 'project-xr', 'project']);
        if (preserveSession) {
            assert.equal(upgraded, true);
            assert.equal(signedIn, 1);
            console.log('PASS upgraded Lab opened the next project without signing in again.');
        }
        await sleep(300);
        const state = shell('dumpsys', 'activity', 'activities');
        assert.ok(state.split('\n').some(line => /topResumedActivity|mResumedActivity/.test(line) && line.includes(TEST_ID + '/' + panel)), 'Panel is no longer active.');
        assert.ok(!state.includes(TEST_ID + '/' + immersive), 'Immersive activity started on a phone.');
        console.log('PASS Android Lab emulator:', JSON.stringify(result));
    } finally {
        clearTimeout(timer);
        report.stop();
        for (const port of reversed) adb('reverse', '--remove', 'tcp:' + port);
        await harness?.close();
    }
}

const args = process.argv.slice(2);
const apk = resolve(args.find(arg => arg !== '--manifest') ?? join(import.meta.dirname, '../release/crossbind-lab-android.apk'));
manifest(apk, args.includes('--manifest'));
if (!args.includes('--manifest')) await test(apk);
