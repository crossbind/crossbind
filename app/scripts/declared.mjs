import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// What a built Apple app declares of what the app without Projects leaves out: a URL scheme, an associated domain, the
// local network's text, App Transport Security's exceptions, and the microphone's and the location's usage texts, with
// their entitlements on macOS; and beside it the camera's, which both builds declare for Learn's camera step. Read from
// its Info.plist and its entitlements: its signature's, and those Xcode puts in a Simulator build's executable
// (__TEXT,__entitlements), whose signature carries none.
// `node scripts/declared.mjs <app>` prints what an .app declares of each and ends non-zero where it declares any of what
// the app without Projects leaves out: whether the app is one without Projects, whatever it was built as. It installs
// and opens nothing.
export const LEFT_OUT = Object.freeze({
    info: ['CFBundleURLTypes', 'NSLocalNetworkUsageDescription', 'NSAppTransportSecurity', 'NSMicrophoneUsageDescription',
        'NSLocationWhenInUseUsageDescription', 'NSLocationUsageDescription'],
    entitlements: ['com.apple.developer.associated-domains', 'com.apple.security.device.audio-input',
        'com.apple.security.device.microphone', 'com.apple.security.personal-information.location'],
});
export const CAMERA_KEYS = Object.freeze({
    info: ['NSCameraUsageDescription'],
    entitlements: ['com.apple.security.device.camera'],
});

const plistOf = (text) => JSON.parse(execFileSync('plutil', ['-convert', 'json', '-o', '-', '--', '-'], { input: text, encoding: 'utf8' }));

// The entitlements of the app's signature: none for an app not signed at all.
function signedEntitlements(app) {
    const read = spawnSync('codesign', ['-d', '--entitlements', '-', '--xml', app], { encoding: 'utf8' });
    if (read.status !== 0) {
        if (/not signed at all/.test(read.stderr)) return {};
        throw new Error(`codesign read no entitlements of ${app}: ${read.stderr.trim()}`);
    }
    return read.stdout.trim() ? plistOf(read.stdout) : {};
}

// The entitlements an executable holds in a section of its own, as Xcode puts a Simulator build's there: none where it
// has no such section.
function sectionEntitlements(executable) {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-declared-'));
    try {
        const file = path.join(dir, 'entitlements.plist');
        const extracted = spawnSync('segedit', [executable, '-extract', '__TEXT', '__entitlements', file], { encoding: 'utf8' });
        return extracted.status === 0 && fs.existsSync(file) ? plistOf(fs.readFileSync(file)) : {};
    } finally {
        fs.rmSync(dir, { recursive: true, force: true });
    }
}

// What an .app, of macOS or of iOS, declares of `keys`, LEFT_OUT unless named, by key.
export function declaredOf(app, keys = LEFT_OUT) {
    const isMac = fs.existsSync(path.join(app, 'Contents', 'Info.plist'));
    const contents = isMac ? path.join(app, 'Contents') : app;
    const info = plistOf(fs.readFileSync(path.join(contents, 'Info.plist')));
    const executable = isMac ? path.join(contents, 'MacOS', info.CFBundleExecutable) : path.join(contents, info.CFBundleExecutable);
    const entitlements = { ...signedEntitlements(app), ...sectionEntitlements(executable) };
    return Object.fromEntries([
        ...keys.info.filter((key) => Object.hasOwn(info, key)).map((key) => [key, info[key]]),
        ...keys.entitlements.filter((key) => Object.hasOwn(entitlements, key)).map((key) => [key, entitlements[key]]),
    ]);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    const app = process.argv[2];
    if (!app || !fs.existsSync(path.join(app, 'Info.plist')) && !fs.existsSync(path.join(app, 'Contents', 'Info.plist'))) {
        process.stderr.write('Give the path of a built .app: node scripts/declared.mjs <app>\n');
        process.exit(2);
    }
    const declared = Object.entries(declaredOf(app));
    const camera = Object.entries(declaredOf(app, CAMERA_KEYS));
    process.stdout.write(`${app} declares the camera's, for Learn's camera step:\n${camera.map(([key, value]) => `  ${key}: ${JSON.stringify(value)}\n`).join('') || '  none\n'}`);
    if (declared.length === 0) {
        process.stdout.write(`${app} declares none of what the app without Projects leaves out.\n`);
        process.exit(0);
    }
    process.stdout.write(`${app} declares what the app without Projects leaves out:\n${declared.map(([key, value]) => `  ${key}: ${JSON.stringify(value)}\n`).join('')}`);
    process.exit(1);
}
