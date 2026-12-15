import { describe, test, expect } from 'vitest';
import machineLines from '../src/utils/doctorMachine.js';

const XCODE = '/Applications/Xcode.app/Contents/Developer';
const TOOLS = '/Library/Developer/CommandLineTools';

// A machine whose programs answer as `answers` says, by program: a result of spawnSync's shape, or ENOENT for one
// that is not there.
const machine = (answers) => (program) => answers[program] ?? { error: Object.assign(new Error(`spawnSync ${program} ENOENT`), { code: 'ENOENT' }) };
const said = (stdout) => ({ status: 0, stdout });
const DOCKER = { docker: said('29.1.0\n') };
const CMAKE = { cmake: said('cmake version 4.1.2\n\nCMake suite maintained and supported by Kitware (kitware.com/cmake).\n') };
const MAC = { 'xcode-select': said(`${XCODE}\n`), xcodebuild: said('Xcode 27.0\nBuild version 27A100\n'), ...CMAKE };

const linesOf = (options) => machineLines({
    host: 'linux', node: '26.14.0', env: {}, system: {}, exec: machine(DOCKER), ...options,
});
const texts = (lines, level) => lines.filter((line) => line.level === level).map(({ text }) => text);

describe("crossbind doctor's machine", () => {
    test('takes the Node crossbind names in its engines, to its minor, and no older one', () => {
        expect(linesOf()[0]).toEqual({ level: 'ok', text: 'Node 26.14.0' });
        expect(linesOf({ node: '24.20.0' })[0]).toEqual({ level: 'ok', text: 'Node 24.20.0' });
        expect(linesOf({ node: '24.9.0' })[0]).toEqual({ level: 'fail', text: 'Node 24.9.0: crossbind needs Node 24.20.0 or later' });
    });

    test('runs the toolchain in a Docker that answers, of an Engine that mounts tool images', () => {
        expect(texts(linesOf(), 'ok')).toContain('Docker Engine 29.1.0');
        expect(texts(linesOf({ exec: machine({}) }), 'fail')[0]).toMatch(/^docker is not on the PATH: wasm, WASI, Android, Linux and Windows builds run in Docker\./);
        expect(texts(linesOf({ exec: machine({ docker: { status: 1, stdout: '' } }) }), 'fail')).toEqual(['Docker does not answer: start Docker Desktop, or the Docker service.']);
        expect(texts(linesOf({ exec: machine({ docker: said('27.5.1\n') }) }), 'fail')).toEqual(['Docker Engine 27.5.1: a build mounts its tool images, which takes Engine 28 or later. Update Docker.']);
    });

    test('asks no Docker of a project that builds iOS or macOS alone, which build on the Mac itself', () => {
        const lines = linesOf({ host: 'darwin', exec: machine(MAC), platforms: ['ios'] });
        expect(lines.some(({ text }) => text.includes('Docker') || text.includes('docker'))).toBe(false);
        expect(texts(linesOf({ exec: machine({}), platforms: ['ios', 'wasm'] }), 'fail')[0]).toMatch(/^docker is not on the PATH/);
    });

    test('checks nothing of the tools RUNNER=LOCAL runs, and names a runner that is none', () => {
        expect(linesOf({ env: { CROSSBIND_RUNNER: 'LOCAL' }, exec: machine({}) })).toEqual([
            { level: 'ok', text: 'Node 26.14.0' },
            { level: 'ok', text: "toolchain steps run with this machine's own tools (RUNNER=LOCAL), which doctor does not check" },
        ]);
        expect(texts(linesOf({ system: { RUNNER: 'FAST' } }), 'fail')).toEqual(['crossbind: the runner FAST is invalid; RUNNER in ~/.crossbind/config.json is one of DOCKER_RUN, DOCKER_EXEC, LOCAL, REMOTE, docker, docker-exec, local, remote, cloud.']);
    });

    test('remote and cloud have separate settings, with no token in the report', () => {
        const env = { CROSSBIND_RUNNER: 'remote', CROSSBIND_REMOTE_TOKEN: 'alpha,beta', CROSSBIND_REMOTE_URL: 'https://one.example,https://two.example' };
        expect(texts(linesOf({ env }), 'ok').join(' ')).toContain('build server at https://one.example build server at https://two.example');
        expect(texts(linesOf({ env: { ...env, CROSSBIND_REMOTE_URL: '' } }), 'fail').join(' ')).toMatch(/needs REMOTE_URL/);
        expect(texts(linesOf({ env: { CROSSBIND_RUNNER: 'cloud', CROSSBIND_CLOUD_TOKEN: 'secret' } }), 'ok').join(' ')).toContain('steps run on https://');
    });

    test("under RUNNER=REMOTE, names each image's runner, a web runner a build cannot do without", () => {
        const env = {
            CROSSBIND_RUNNER: 'REMOTE', CROSSBIND_REMOTE_URL_WEB: 'https://user:secret@runner.example', CROSSBIND_TOKEN_WEB: 'token', CROSSBIND_REMOTE_URL_LINUX: 'https://linux.example',
        };
        const lines = linesOf({ env, exec: machine({}) });
        expect(lines.slice(1)).toEqual([
            { level: 'ok', text: 'web steps run on https://runner.example ($CROSSBIND_REMOTE_URL_WEB)' },
            { level: 'warn', text: 'android steps have no runner (RUNNER=REMOTE): set REMOTE_URL_ANDROID or REMOTE_URL, or sign in to crossbind cloud with crossbind login.' },
            { level: 'warn', text: 'the linux runner at https://linux.example needs a token: set CROSSBIND_TOKEN_LINUX.' },
            { level: 'warn', text: 'windows steps have no runner (RUNNER=REMOTE): set REMOTE_URL_WINDOWS or REMOTE_URL, or sign in to crossbind cloud with crossbind login.' },
        ]);
        expect(texts(linesOf({ env: { CROSSBIND_RUNNER: 'REMOTE', CROSSBIND_REMOTE_URL_ANDROID: 'https://android.example' } }), 'fail'))
            .toEqual(['web steps have no runner (RUNNER=REMOTE): set REMOTE_URL_WEB or REMOTE_URL, or sign in to crossbind cloud with crossbind login.']);
    });

    test('on a Mac, names the Xcode that builds iOS and macOS', () => {
        expect(linesOf({ host: 'darwin', exec: machine({ ...DOCKER, ...MAC }) }).slice(2)).toEqual([
            { level: 'ok', text: `Xcode 27.0 at ${XCODE}` },
            { level: 'ok', text: 'cmake version 4.1.2' },
        ]);
        expect(linesOf().some(({ text }) => text.includes('Xcode'))).toBe(false);
    });

    test('on a Mac with the Command Line Tools alone, warns that iOS and macOS take Xcode, a problem where the config builds one', () => {
        const tools = machine({ ...DOCKER, ...CMAKE, 'xcode-select': said(`${TOOLS}\n`) });
        const noXcode = 'no Xcode: iOS and macOS build with it. Install it, then run sudo xcode-select -s /Applications/Xcode.app.';
        expect(linesOf({ host: 'darwin', exec: tools }).slice(2, 4)).toEqual([
            { level: 'ok', text: `Command Line Tools at ${TOOLS}` },
            { level: 'warn', text: noXcode },
        ]);
        expect(texts(linesOf({ host: 'darwin', exec: tools, platforms: ['darwin'] }), 'fail')).toEqual([noXcode]);
    });

    test('on a Mac with neither, or an Xcode that does not run, says what to do', () => {
        expect(texts(linesOf({ host: 'darwin', exec: machine(DOCKER) }), 'fail')[0]).toMatch(/^no Xcode nor its Command Line Tools: .* run xcode-select --install\.$/);
        const unset = machine({
            ...DOCKER, ...CMAKE, 'xcode-select': said(`${XCODE}\n`), xcodebuild: { status: 69, stdout: '' },
        });
        expect(texts(linesOf({ host: 'darwin', exec: unset }), 'fail')).toEqual([`xcodebuild at ${XCODE} does not run: open Xcode once to finish its setup, or run sudo xcodebuild -license accept.`]);
    });

    test('on a Mac, takes the CMake that CMakeLists.txt asks for, a problem where the config builds iOS or macOS', () => {
        const needs = (version) => `${version}: iOS and macOS build with CMake 3.28 or later on this Mac. Install it with brew install cmake.`;
        const old = machine({ ...DOCKER, ...MAC, cmake: said('cmake version 3.27.9\n') });
        expect(texts(linesOf({ host: 'darwin', exec: old }), 'warn')).toEqual([needs('cmake version 3.27.9')]);
        expect(texts(linesOf({ host: 'darwin', exec: machine({ ...DOCKER, ...MAC, cmake: undefined }), platforms: ['ios'] }), 'fail'))
            .toEqual([needs('no cmake on the PATH')]);
        expect(texts(linesOf({ host: 'darwin', exec: machine({ ...DOCKER, ...MAC, cmake: said('cmake version 3.28.0\n') }) }), 'ok')).toContain('cmake version 3.28.0');
    });
});
