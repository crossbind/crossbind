import test from 'node:test';
import assert from 'node:assert/strict';
import { checkDevice, checkInstall, result } from './runtime.mjs';

test('refuses a phone, unrelated AVD, previous installation or translated ARM execution', () => {
    const serial = 'emulator-5554';
    const answers = {
        'emu avd name': 'crossbind_godot_x64\nOK',
        'shell getprop ro.boot.qemu': '1',
        'shell getprop ro.product.cpu.abi': 'x86_64',
        'shell getprop ro.build.version.sdk': '35',
        'shell pm list packages dev.crossbind.godotprobe': '',
    };
    const adb = values => (...args) => values[args.join(' ')];
    checkDevice(serial, adb(answers));
    assert.throws(() => checkDevice('phone', adb(answers)), /dedicated emulator/);
    for (const key of Object.keys(answers)) {
        assert.throws(() => checkDevice(serial, adb({ ...answers, [key]: 'different' })));
    }
});

test('checks the installed architecture and the exact set of APKs', () => {
    const details = 'primaryCpuAbi=x86_64';
    const base = 'package:/data/app/probe/base.apk';
    const split = ['en', 'x86_64', 'xxhdpi'].map(qualifier => 'package:/data/app/probe/split_config.' + qualifier + '.apk');
    checkInstall(base, details, false);
    checkInstall([base, ...split].join('\n'), details, true);
    assert.throws(() => checkInstall(base, details, true));
    assert.throws(() => checkInstall(base, 'primaryCpuAbi=arm64-v8a', false));
});

test('requires both fresh GDScript results from one process', () => {
    const marker = 'new-launch';
    const log = (payload, pid = 4356) => ' 1798414806.882  ' + pid + '  4414 I godot   : ' + payload + '\n';
    const start = log('Godot Engine v4.6.3.stable.official.7d41c59c4');
    const add = log('CrossbindProbe.add(17, 25) = 42');
    const read = log('CrossbindProbe.read_data() = 42');
    const prefix = marker + '\n' + start;
    assert.equal(result(prefix + add + read, marker), '4356');
    assert.equal(result(prefix.replace('4.6.3', '4.6.1') + add + read, marker), undefined);
    assert.equal(result((prefix + add + read).replaceAll('\n', '\r\n'), marker), '4356');
    assert.equal(result(start + add + read, marker), undefined);
    assert.equal(result(start + add + read + prefix, marker), undefined);
    assert.equal(result(prefix + add + read.replace('4356', '9999'), marker), undefined);
    assert.equal(result(prefix + add + read.replace('= 42', '= 420'), marker), undefined);
});
