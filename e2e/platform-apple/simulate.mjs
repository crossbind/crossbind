// node e2e/platform-apple/simulate.mjs watchsimulator | appletvsimulator | xrsimulator
// Opt in to exercising the same sources on iOS with: simulate.mjs iphonesimulator 18.5
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { setTimeout as wait } from 'node:timers/promises';
import { buildApps } from './app.mjs';
import { outputDir, selectSDKs } from './probe.mjs';

const platforms = {
    watchsimulator: /^watchOS /,
    appletvsimulator: /^tvOS /,
    xrsimulator: /^(visionOS|xrOS) /,
    iphonesimulator: /^iOS /,
};

export function runtimeFor(sdk, version, runtimes) {
    selectSDKs([sdk], Object.keys(platforms));
    const supported = runtimes.filter(item => item.isAvailable && platforms[sdk].test(item.name)
        && (!version || item.version === version));
    const runtime = supported.sort((a, b) => b.version.localeCompare(a.version, 'en', { numeric: true }))[0];
    if (!runtime) throw new Error('No installed ' + sdk + ' runtime' + (version ? ' ' + version : '') + '.');
    const type = runtime.supportedDeviceTypes.find(device => sdk !== 'iphonesimulator' || device.identifier.includes('iPhone-'));
    if (!type) throw new Error('No compatible device for ' + runtime.name);
    return { runtime, type };
}

export function verify(values, page) {
    const error = 'Expected a signed 32-bit integer.';
    if (page) {
        assert.equal(values.first, 'C++ 42 · Rust 42');
        assert.deepEqual(values.invalid, Array(4).fill('Error: ' + error));
        assert.equal(values.recovered, 'C++ 40 · Rust 44');
        assert.equal(values.boundary, 'C++ 2147483605 · Rust -2147483607');
    } else {
        assert.equal(values.first, 'C++  42\nRust  42');
        assert.equal(values.invalid, 'RangeError: ' + error);
        assert.equal(values.recovered, 'C++  40\nRust  44');
        assert.equal(values.boundary, 'C++  2147483605\nRust  -2147483607');
        assert.ok(Number.isInteger(values.heapBytes) && values.heapBytes > 0);
    }
}

async function simulate(sdk, version) {
    const inventory = execFileSync('xcrun', ['simctl', 'list', 'runtimes', '-j'], { encoding: 'utf8' });
    const { runtime, type } = runtimeFor(sdk, version, JSON.parse(inventory).runtimes);
    const proxy = sdk === 'iphonesimulator';
    console.log(runtime.name, proxy ? 'iOS proxy test' : 'target simulator', type.identifier);
    const apps = buildApps(proxy ? ['phoneEngine', 'phonePage'] : [sdk], runtime.version);
    const out = outputDir();
    console.log('Simulator reports', out);
    // launchd_sim cannot bind its sockets under a long project path. Only the
    // disposable simulator cache lives here. Binaries and reports stay in dist.
    const set = mkdtempSync('/private/tmp/cb-apple-');
    const simctl = (...args) => execFileSync('xcrun', ['simctl', '--set', set, ...args], {
        timeout: 120000, encoding: 'utf8',
    }).trim();
    const device = simctl('create', 'crossbind-apple-rust', type.identifier, runtime.identifier);
    assert.match(device, /^[A-F\d-]{36}$/i);

    async function launch(app, label, previous) {
        const { id, page } = app;
        const directory = sdk === 'appletvsimulator' ? 'Library/Caches' : 'Documents';
        const file = join(simctl('get_app_container', device, id, 'data'), directory, 'crossbind-probe.json');
        const resumed = label === 'resume';
        let launched;
        // SpringBoard may still refuse the first launch just after bootstatus.
        for (let attempt = 0; ; attempt++) {
            try {
                launched = simctl('launch', ...(label === 'restart' ? ['--terminate-running-process'] : []),
                    device, id, '--verify-probe');
                break;
            } catch (error) {
                if (attempt === 4 || !/No such process|SBMainWorkspace/.test(error.stderr)) throw error;
                await wait(2000);
            }
        }
        const pid = Number(launched.match(/: (\d+)$/)?.[1]);
        assert.ok(pid > 0, launched);
        if (previous) assert.equal(pid === previous.pid, resumed, 'Unexpected process after ' + label);
        const deadline = Date.now() + 45000;
        while (Date.now() < deadline) {
            if (existsSync(file)) {
                const report = JSON.parse(readFileSync(file, 'utf8'));
                if (report.pid === pid && report.sequence > (resumed ? previous.sequence : 0)) {
                    writeFileSync(join(out, id + '-' + label + '.json'), JSON.stringify(report) + '\n');
                    verify(report.values, page);
                    console.log('PASS', id, label, JSON.stringify(report));
                    return report;
                }
            }
            await wait(200);
        }
        throw new Error('No fresh ' + label + ' report from ' + id + ' pid ' + pid);
    }

    try {
        simctl('boot', device, '--arch=arm64');
        simctl('bootstatus', device);
        for (const app of apps) simctl('install', device, app.bundle);
        const first = await launch(apps[0], 'cold');
        if (proxy) {
            // The second probe backgrounds the first without touching another app.
            const other = await launch(apps[1], 'cold');
            await launch(apps[0], 'resume', first);
            await launch(apps[1], 'restart', other);
        }
        await launch(apps[0], 'restart', first);
    } finally {
        try { simctl('shutdown', device); }
        finally {
            simctl('delete', device);
            rmSync(set, { recursive: true, force: true });
        }
    }
}

if (import.meta.main) await simulate(...process.argv.slice(2));
