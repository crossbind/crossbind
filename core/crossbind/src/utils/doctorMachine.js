import { cloudRunner } from '@crossbind/core-account';
import { addresses } from '@crossbind/extension-remote';
import { runners, readSettings, runnerName, runnerOfProject } from '../run/runner.js';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { HOST_BUILT_PLATFORMS } from './targets.js';
import { MIN_ENGINE } from './toolImages.js';

// What crossbind doctor says of this machine: the Node it runs on, where the toolchain's steps run and, on a Mac, what
// builds there. Each line is ok, warn or fail; a fail stops a build, a warn stops some.

const require = createRequire(import.meta.url);
const NEEDED_NODE = require('../../package.json').engines.node.match(/\d+(?:\.\d+)*/)[0];
// The CMake every build's CMakeLists.txt asks for, which iOS and macOS run on the Mac itself.
const NEEDED_CMAKE = fs.readFileSync(new URL('../assets/cmake/CMakeLists.txt', import.meta.url), 'utf8')
    .match(/cmake_minimum_required\(VERSION (\d+)\.(\d+)/).slice(1).map(Number);
// How long a tool has to say its version: a Docker that does not answer takes its own time to say so.
const TIMEOUT_MS = 20000;

export const ok = (text) => ({ level: 'ok', text });
export const warn = (text) => ({ level: 'warn', text });
export const fail = (text) => ({ level: 'fail', text });

const runProgram = (program, args) => spawnSync(program, args, { encoding: 'utf8', timeout: TIMEOUT_MS });

// What a program printed, or null where it is not on the PATH or fails.
function outputOf(exec, program, args) {
    const result = exec(program, args);
    return result.error || result.status !== 0 ? null : result.stdout.trim();
}

function isOlder(version, floor) {
    const [have, need] = [version, floor].map((text) => text.split('.').map(Number));
    const index = need.findIndex((part, i) => have[i] !== part);
    return index !== -1 && have[index] < need[index];
}

const nodeLine = (node) => (isOlder(node, NEEDED_NODE)
    ? fail(`Node ${node}: crossbind needs Node ${NEEDED_NODE} or later`)
    : ok(`Node ${node}`));

function dockerLine(exec) {
    const result = exec('docker', ['version', '--format', '{{.Server.Version}}']);
    if (result.error?.code === 'ENOENT') {
        return fail('docker is not on the PATH: wasm, WASI, Android, Linux and Windows builds run in Docker. Install Docker Desktop, or Docker Engine on Linux.');
    }
    if (result.error || result.status !== 0) return fail('Docker does not answer: start Docker Desktop, or the Docker service.');
    const version = result.stdout.trim();
    if (!(Number.parseInt(version, 10) >= MIN_ENGINE)) {
        return fail(`Docker Engine ${version}: a build mounts its tool images, which takes Engine ${MIN_ENGINE} or later. Update Docker.`);
    }
    return ok(`Docker Engine ${version}`);
}

function runnerLines({ exec, system, env, platforms, extensions }) {
    const config = { system, extensions };
    const name = runnerName(config, env);
    if (name === 'local') return [ok("toolchain steps run with this machine's own tools (RUNNER=local), which doctor does not check")];
    try {
        const extension = runnerOfProject(config, env);
        if (extension === runners.get('remote') || extension === runners.get('cloud')) {
            const settings = readSettings(extension, system, env);
            if (extension === runners.get('cloud')) return [ok('steps run on ' + cloudRunner(settings).url)];
            return addresses(settings.REMOTE_URL, settings.REMOTE_TOKEN).map(({ url }) => ok('build server at ' + url));
        }
        if (extension !== runners.get('docker') && extension !== runners.get('docker-exec')) return [ok('steps run with ' + name)];
    } catch (error) {
        return [fail(error.message)];
    }
    if (platforms?.every((platform) => HOST_BUILT_PLATFORMS.includes(platform))) return [];
    return [dockerLine(exec)];
}

function cmakeLine(exec, isNeeded) {
    const version = outputOf(exec, 'cmake', ['--version'])?.split('\n')[0];
    const [major, minor] = version?.match(/(\d+)\.(\d+)/)?.slice(1).map(Number) ?? [];
    const [neededMajor, neededMinor] = NEEDED_CMAKE;
    if (major > neededMajor || (major === neededMajor && minor >= neededMinor)) return ok(version);
    return (isNeeded ? fail : warn)(`${version ?? 'no cmake on the PATH'}: iOS and macOS build with CMake ${NEEDED_CMAKE.join('.')} or later on this Mac. Install it with brew install cmake.`);
}

// A Mac reads the headers of every bridge but Android's with Apple's clang, and builds iOS and macOS with Xcode and its
// own cmake. xcode-select -p asks which is there without the dialog that /usr/bin/clang opens on a Mac with neither.
function appleLines({ exec, platforms }) {
    const lines = [];
    const isXcodeNeeded = platforms?.some((platform) => HOST_BUILT_PLATFORMS.includes(platform));
    const developer = outputOf(exec, 'xcode-select', ['-p']);
    if (!developer) {
        lines.push(fail("no Xcode nor its Command Line Tools: a Mac reads the headers of bridges with Apple's clang, and builds iOS and macOS with Xcode. Install Xcode, or run xcode-select --install."));
    } else if (!developer.includes('.app/')) {
        lines.push(ok(`Command Line Tools at ${developer}`));
        lines.push((isXcodeNeeded ? fail : warn)('no Xcode: iOS and macOS build with it. Install it, then run sudo xcode-select -s /Applications/Xcode.app.'));
    } else {
        const version = outputOf(exec, 'xcodebuild', ['-version'])?.split('\n')[0];
        lines.push(version
            ? ok(`${version} at ${developer}`)
            : fail(`xcodebuild at ${developer} does not run: open Xcode once to finish its setup, or run sudo xcodebuild -license accept.`));
    }
    lines.push(cmakeLine(exec, isXcodeNeeded));
    return lines;
}

// `platforms` are those the project builds where its config names them, else null; `system` is
// ~/.crossbind/config.json's settings.
export default function machineLines({
    host = process.platform, node = process.versions.node, env = process.env, system = {}, platforms = null,
    exec = runProgram, extensions,
} = {}) {
    return [
        nodeLine(node),
        ...runnerLines({
            exec, system, env, platforms, extensions,
        }),
        ...(host === 'darwin' ? appleLines({ exec, platforms }) : []),
    ];
}
