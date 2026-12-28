// node e2e/platform-godot-ios/simulate.mjs <export directory or CLI .app> <isolated device set> <UDID>
// Use a dedicated booted iOS simulator called crossbind_Godot_iOS. Never select a developer's default device.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { join, resolve } from 'node:path';
import { readFileSync, statSync } from 'node:fs';
import { setTimeout as wait } from 'node:timers/promises';
import { checkRuntime } from './runtime.mjs';

const [output, devices, id] = process.argv.slice(2);
if (!output || !devices || !/^[0-9a-f-]{36}$/i.test(id ?? '')) {
    throw new Error('Expected the run directory or CLI .app, isolated simulator set and device UDID.');
}
const app = output.endsWith('.app') ? resolve(output)
    : resolve(output, 'DerivedData/iphonesimulator/Build/Products/Release-iphonesimulator/Probe.app');
const bundle = 'dev.crossbind.godot.probe';
const simctl = (...args) => execFileSync('xcrun', ['simctl', '--set', resolve(devices), ...args], {
    encoding: 'utf8', timeout: 90000,
}).trim();
const list = JSON.parse(simctl('list', 'devices', '-j')).devices;
const runtimeId = Object.keys(list).find(key => list[key].some(item => item.udid === id));
const device = list[runtimeId]?.find(item => item.udid === id);
assert.equal(device?.name, 'crossbind_Godot_iOS');
assert.equal(device.state, 'Booted');
assert.equal(execFileSync('plutil', ['-extract', 'CFBundleIdentifier', 'raw', join(app, 'Info.plist')], { encoding: 'utf8' }).trim(), bundle);
const runtimes = JSON.parse(simctl('list', 'runtimes', '-j')).runtimes;
checkRuntime(app, runtimes.find(runtime => runtime.identifier === runtimeId));
simctl('install', id, app);
const data = simctl('get_app_container', id, bundle, 'data');
const report = join(data, 'Documents/crossbind-result.json');
const before = statSync(report, { throwIfNoEntry: false })?.mtimeMs ?? 0;
const started = Date.now();
console.log(simctl('launch', '--terminate-running-process', id, bundle, '--headless', '--quit-after', '120'));
try {
    while (Date.now() - started < 90000) {
        const file = statSync(report, { throwIfNoEntry: false });
        if (file?.size && file.mtimeMs > before && file.mtimeMs >= started) break;
        await wait(250);
    }
    const modified = statSync(report, { throwIfNoEntry: false })?.mtimeMs;
    assert.ok(modified > before && modified >= started, 'Missing a fresh GDScript result from this launch.');
    const result = JSON.parse(readFileSync(report, 'utf8'));
    assert.deepEqual(result, { platform: 'iOS', registered: true, add: 42, read_data: 42 });
    console.log('PASS', JSON.stringify(result));
} finally {
    // A release build can stay alive under UIKit after SceneTree.quit().
    try { simctl('terminate', id, bundle); } catch (error) {
        if (!/not running|no such process/i.test(String(error.stderr))) {
            console.error(error.message);
            process.exitCode = 1;
        }
    }
}
