// pnpm run doctor: whether this machine has the tools crossbind's development needs. It exits 1 when a required tool is
// missing or too old; --quiet leaves the hints out.

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { styleText } from 'node:util';
import { spawnCommandSync } from './lib/command.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
const NODE_MAJOR = Number(manifest.engines.node.match(/\d+/)[0]);
const PNPM_VERSION = manifest.packageManager.match(/^pnpm@([^+]+)/)[1];
const isQuiet = process.argv.includes('--quiet') || process.argv.includes('-q');

const counts = { ok: 0, warn: 0, fail: 0 };
const report = (kind, mark, color) => (text) => {
    counts[kind] += 1;
    console.log(`  ${styleText(color, mark)} ${text}`);
};
const ok = report('ok', '✓', 'green');
const warn = report('warn', '!', 'yellow');
const fail = report('fail', '✗', 'red');
const hint = (text) => isQuiet || console.log(`      ${styleText('dim', text)}`);
const section = (title) => console.log(`\n${title}`);

// The tool's first line of output, or null when it is not on the PATH or fails.
function firstLine(command, args) {
    const result = spawnCommandSync(command, args, { encoding: 'utf8' });
    if (result.error || result.status !== 0) return null;
    return result.stdout.trim().split(/\r?\n/)[0];
}
const major = (version) => Number(version.split('.')[0]);

section('Node.js');
const nodeVersion = process.versions.node;
if (major(nodeVersion) >= NODE_MAJOR) {
    ok(`node ${nodeVersion} (≥ ${NODE_MAJOR})`);
} else {
    fail(`node ${nodeVersion} (need ≥ ${NODE_MAJOR})`);
    hint('Install the version the root .nvmrc pins, with nvm, fnm or volta.');
}

section('pnpm');
const pnpmVersion = firstLine('pnpm', ['--version']);
if (!pnpmVersion) {
    fail('pnpm not found');
    hint(`Install it with corepack: 'corepack enable && corepack install' (the workspace pins pnpm ${PNPM_VERSION}).`);
} else if (major(pnpmVersion) >= major(PNPM_VERSION)) {
    ok(`pnpm ${pnpmVersion} (≥ ${major(PNPM_VERSION)})`);
} else {
    warn(`pnpm ${pnpmVersion} (the workspace pins ${PNPM_VERSION})`);
    hint("Use the pinned version: 'corepack enable && corepack install'.");
}

section('git');
const gitVersion = firstLine('git', ['--version']);
if (gitVersion) ok(gitVersion.replace(/^git version /, 'git '));
else fail('git not found');

section('Docker (Emscripten, Android, Linux and Windows builds run inside Docker)');
const dockerVersion = firstLine('docker', ['--version']);
if (!dockerVersion) {
    fail('docker not found');
    hint('Install Docker Desktop (macOS, Windows) or Docker Engine (Linux): https://docs.docker.com/get-started/get-docker/');
} else if (firstLine('docker', ['info', '--format', '{{.ServerVersion}}'])) {
    ok(`${dockerVersion.replace(/^Docker version ([^,]+).*/, 'docker $1')} (daemon running)`);
} else {
    fail('docker installed but daemon not running');
    hint("Start Docker Desktop, or 'systemctl start docker'.");
}

section('Android SDK / NDK');
const androidHome = process.env.ANDROID_HOME || process.env.ANDROID_SDK_ROOT;
if (!androidHome) {
    warn('ANDROID_HOME / ANDROID_SDK_ROOT not set (skipping Android checks)');
    hint('Needed only to build for Android outside Docker; Android Studio installs the SDK.');
} else if (!fs.existsSync(androidHome)) {
    fail(`ANDROID_HOME=${androidHome} but the directory is missing`);
} else {
    ok(`ANDROID_HOME=${androidHome}`);
    const ndkDir = path.join(androidHome, 'ndk');
    const ndks = fs.existsSync(ndkDir) ? fs.readdirSync(ndkDir) : [];
    if (ndks.length) ok(`NDK installed: ${ndks.join(' ')}`);
    else warn(`NDK not found under ${ndkDir}`);
}

if (os.platform() === 'darwin') {
    section('Xcode (iOS builds)');
    const xcodeVersion = firstLine('xcodebuild', ['-version']);
    if (!xcodeVersion) {
        fail('xcodebuild not found');
        hint("Install Xcode from the Mac App Store, then 'xcode-select --install'.");
    } else {
        ok(xcodeVersion.replace(/^Xcode /, 'xcodebuild '));
        if (firstLine('xcrun', ['--find', 'clang'])) ok('xcrun + Command Line Tools available');
        else {
            warn('xcrun missing Command Line Tools');
            hint("Run: 'xcode-select --install'");
        }
    }
}

section('Summary');
console.log(
    `  ${styleText('green', String(counts.ok))} OK  ${styleText('yellow', String(counts.warn))} warnings  ${styleText('red', String(counts.fail))} failures`,
);
if (counts.fail > 0) {
    console.log(`\n${styleText('red', 'doctor: at least one required tool is missing or out of date.')}`);
    process.exitCode = 1;
} else if (counts.warn > 0) {
    console.log(`\n${styleText('yellow', 'doctor: warnings only — proceed but address when convenient.')}`);
}
