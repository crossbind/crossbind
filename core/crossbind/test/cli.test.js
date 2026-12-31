import { describe, test, expect, beforeEach, afterEach } from 'vitest';
import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import upath from 'upath';
import { fileURLToPath } from 'node:url';
import { linkApp } from './appHostPackage.js';

const CLI = fileURLToPath(new URL('../src/cli.js', import.meta.url));
const { version } = JSON.parse(fs.readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
const CLOUD = 'http://127.0.0.1:9';

let dir;
let home;
beforeEach(() => {
    dir = upath.normalize(fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-cli-')));
    home = upath.join(dir, 'home');
    fs.mkdirSync(home);
});
afterEach(() => fs.rmSync(dir, { recursive: true, force: true }));

const environment = (env) => ({
    ...process.env, HOME: home, USERPROFILE: home, CROSSBIND_CLOUD_URL: CLOUD, ...env,
});
const crossbindWith = (env, ...args) => spawnSync(process.execPath, [CLI, ...args], { cwd: dir, encoding: 'utf8', env: environment(env) });
const crossbind = (...args) => crossbindWith({}, ...args);

describe('crossbind outside a project', () => {
    test('prints its version', () => {
        expect(crossbind('--version')).toMatchObject({ status: 0, stdout: `${version}\n` });
        expect(crossbind('-V')).toMatchObject({ status: 0, stdout: `${version}\n` });
    });

    test('asks for a sign-in rather than a package.json on usage and logout', () => {
        const usage = crossbind('usage');
        const logout = crossbind('logout');

        expect(usage.status).toBe(1);
        expect(usage.stderr).toContain(`not signed in to ${CLOUD}; run crossbind login.`);
        expect(logout).toMatchObject({ status: 0, stdout: `crossbind: not signed in to ${CLOUD}.\n` });
    });

    test('sets, shows and deletes a machine setting with no project or existing config', () => {
        const file = upath.join(home, '.crossbind', 'config.json');
        expect(crossbind('config', 'set', 'RUNNER', 'local').status).toBe(0);
        expect(JSON.parse(fs.readFileSync(file, 'utf8')).RUNNER).toBe('local');
        expect(crossbindWith({ CROSSBIND_RUNNER: undefined }, 'config').stdout).toMatch(/RUNNER .*?\n +local/);
        expect(crossbind('config', 'delete', 'RUNNER').status).toBe(0);
        expect(JSON.parse(fs.readFileSync(file, 'utf8'))).not.toHaveProperty('RUNNER');
    }, 20000);

    test('config shows the effective runner without rewriting settings from an earlier release', () => {
        const file = upath.join(home, '.crossbind/config.json');
        fs.mkdirSync(upath.dirname(file));
        const saved = JSON.stringify({ RUNNER: 'DOCKER_RUN', APPLE_API_ISSUER: 'sample' });
        fs.writeFileSync(file, saved);
        expect(crossbindWith({ CROSSBIND_RUNNER: undefined }, 'config').stdout).toMatch(/RUNNER .*?\n +docker\b/);
        expect(fs.readFileSync(file, 'utf8')).toBe(saved);
        expect(crossbind('config', 'set', 'APPLE_API_ISSUER', 'new').status).toBe(0);
        expect(JSON.parse(fs.readFileSync(file, 'utf8'))).toEqual({ RUNNER: 'DOCKER_RUN', APPLE_API_ISSUER: 'new' });
    });

    test.each(['list', 'keys', 'get'])('config rejects the removed %s action without reading arbitrary saved settings', action => {
        fs.mkdirSync(upath.join(home, '.crossbind'));
        fs.writeFileSync(upath.join(home, '.crossbind/config.json'), JSON.stringify({ UNKNOWN: 'private-value' }));
        const { status, stderr, stdout } = crossbind('config', action);
        expect(status).toBe(1);
        expect(stderr).toContain('config takes set or delete');
        expect(stderr + stdout).not.toContain('private-value');
    });

    test('build needs a project', () => {
        const { status, stderr } = crossbind('build');
        expect(status).toBe(1);
        expect(stderr).toContain('no package.json found');
        expect(stderr).toContain('scaffold a project with `npm create crossbind@beta`');
    });
});

describe('crossbind inside a project', () => {
    beforeEach(() => fs.writeFileSync(upath.join(dir, 'package.json'), JSON.stringify({ name: 'sample-app' })));

    function declareSettings() {
        fs.writeFileSync(upath.join(dir, 'crossbind.config.mjs'), `export default { extensions: [{
            root: import.meta.dirname, name: 'demo', contract: 13, settings: {
                APPLE_API_KEY: { help: 'File for the store', isFile: true },
                DEMO_REGION: { help: 'Store region' },
                DEMO_PASSWORD: { help: 'Password', isSecret: true },
            },
        }] };`);
    }

    test('keeps the full path of a key file and refuses raw keys or missing files', () => {
        declareSettings();
        const file = upath.join(home, '.crossbind', 'config.json');
        const key = upath.join(home, 'AuthKey_7K2M9P4Q1Z.p8');
        fs.writeFileSync(key, 'key');
        const kept = () => JSON.parse(fs.readFileSync(file, 'utf8')).APPLE_API_KEY;

        expect(crossbind('config', 'set', 'APPLE_API_KEY', 'home/AuthKey_7K2M9P4Q1Z.p8').status).toBe(0);
        expect(upath.isAbsolute(kept())).toBe(true);
        expect(fs.realpathSync(kept())).toBe(fs.realpathSync(key));
        const text = crossbind('config', 'set', 'APPLE_API_KEY', '-----BEGIN PRIVATE KEY-----MIGTAgEAMBMGByqGSM49-----END PRIVATE KEY-----');
        expect(text).toMatchObject({
            status: 1,
            stderr: expect.stringContaining('APPLE_API_KEY takes the path of a file'),
        });
        expect(text.stderr).not.toContain('MIGTAgEAMBMGByqGSM49');
        expect(crossbind('config', 'set', 'APPLE_API_KEY', 'home/missing.p8')).toMatchObject({ status: 1, stderr: expect.stringContaining('missing.p8, which is no file.') });
        expect(fs.realpathSync(kept())).toBe(fs.realpathSync(key));
    });

    test('config shows only declared settings and redacts secret values', () => {
        declareSettings();
        const file = upath.join(home, '.crossbind/config.json');
        expect(crossbind('config', 'set', 'DEMO_REGION', 'eu').status).toBe(0);
        const { status, stdout } = crossbindWith({ CROSSBIND_DEMO_PASSWORD: 'private-value' }, 'config');
        expect(status).toBe(0);
        expect(stdout).toContain('RUNNER (crossbind)');
        expect(stdout).toMatch(/DEMO_REGION \(demo\).*\n +eu/);
        expect(stdout).toContain('DEMO_PASSWORD (demo)');
        expect(stdout).not.toContain('private-value');
        expect(crossbind('config', 'delete', 'DEMO_REGION').status).toBe(0);
        expect(JSON.parse(fs.readFileSync(file, 'utf8'))).not.toHaveProperty('DEMO_REGION');
        expect(crossbind('config', 'delete', 'demo.REGION')).toMatchObject({
            status: 1, stderr: expect.stringContaining('Configuration demo.REGION is not available'),
        });
    }, 20000);

    test('does not register app commands without the app extension', () => {
        expect(crossbind('--help').stdout).not.toMatch(/^ {2}app /m);
        expect(crossbind('app', 'dev').stderr).toContain("unknown command 'app'");
    });

    test('lists the commands that need no project in its help', () => {
        const { status, stdout } = crossbind('--help');

        expect(status).toBe(0);
        ['login', 'logout', 'usage', 'account', 'doctor', 'config'].forEach((name) => expect(stdout).toMatch(new RegExp(`^  ${name} `, 'm')));
    });
});

// RUNNER=local leaves the machine's Docker out of what is checked; a Mac's Xcode and bridge-tools are this machine's.
describe('crossbind doctor', () => {
    const doctor = () => crossbindWith({ CROSSBIND_RUNNER: 'local', NO_COLOR: '1' }, 'doctor');
    const projectWith = (config) => {
        fs.writeFileSync(upath.join(dir, 'package.json'), JSON.stringify({ name: 'demo', type: 'module' }));
        fs.writeFileSync(upath.join(dir, 'crossbind.config.mjs'), `export default ${config};\n`);
    };
    const root = () => JSON.stringify(fs.realpathSync(dir));

    test('checks the machine alone in a folder of no project, and says so', () => {
        const { stdout } = doctor();
        expect(stdout).toMatch(/^This machine\n {2}✓ Node \d+/);
        expect(stdout).toContain("✓ toolchain steps run with this machine's own tools (RUNNER=local), which doctor does not check");
        expect(stdout).toContain(`No project in ${fs.realpathSync(dir)}: crossbind doctor checks the one in the folder it runs in.`);
    });

    test('names a config that does not load as a problem, and exits 1', () => {
        projectWith(`{ extensions: [{ name: 'acme', contract: 8, root: ${root()}, doctor: () => [] }] }`);
        const { status, stdout } = doctor();
        expect(stdout).toContain("✗ the project's config does not load: extensions[0] is written for crossbind's extension contract 8, older than this crossbind's 13 to 15: update it to a version written for this crossbind.");
        expect(status).toBe(1);
    });

    test("shows each extension's own lines under its name, a fail among them a problem", () => {
        projectWith(`{ extensions: [{ name: 'acme', contract: 13, root: ${root()}, doctor: (api) => [{ ok: 'ready for ' + api.project.name + ' on ' + api.runner }, { fail: 'no acme-tool on the PATH' }] }] }`);
        const { status, stdout } = doctor();
        expect(stdout).toContain('This project (demo)\n  ✓ crossbind.config.mjs loads\n  ✓ extensions: acme\n');
        expect(stdout).toContain('  ✓ acme: ready for demo on LOCAL\n  ✗ acme: no acme-tool on the PATH\n');
        expect(stdout).toMatch(/\n\d+ problems?(, \d+ warnings?)?: a build stops on a problem\.\n$/);
        expect(status).toBe(1);
    });
});

// An app whose Vite prints what crossbind started it with, then exits with 3, or waits for SIGTERM and marks it. It
// listens before it prints, as the test signals once it has printed.
describe('a fatal error', () => {
    // A failed build prints its whole output right before crossbind exits, and a pipe holds about 64 KiB.
    test('exits only once a pipe nobody reads yet has taken everything written before it', async () => {
        const program = new URL('../src/program.js', import.meta.url).href;
        const script = `import { handleFatal } from ${JSON.stringify(program)};
process.stderr.write('x'.repeat(1 << 20));
handleFatal(new Error('boom'));`;
        const cli = spawn(process.execPath, ['--input-type=module', '-e', script], {
            cwd: dir, env: environment({ DEBUG: '' }), stdio: ['ignore', 'ignore', 'pipe'],
        });
        const closed = new Promise((resolve) => { cli.once('close', resolve); });
        cli.stderr.pause();
        await new Promise((resolve) => { setTimeout(resolve, 300); });
        let stderr = '';
        cli.stderr.setEncoding('utf8').on('data', (chunk) => { stderr += chunk; }).resume();
        const status = await closed;

        expect(status).toBe(1);
        expect({ length: stderr.length, end: stderr.slice(-6) }).toEqual({ length: (1 << 20) + 5, end: 'xboom\n' });
    });
});

describe('commands provided by the installed app extension', () => {
    beforeEach(() => {
        linkApp(dir);
        fs.writeFileSync(upath.join(dir, 'package.json'), JSON.stringify({ name: 'demo', version: '1.0.0' }));
        fs.writeFileSync(upath.join(dir, 'crossbind.config.mjs'), `import app from '@crossbind/extension-app';
export default { output: 'app', outDir: 'release', extensions: [app()] };
`);
    });

    test('lists dev and preview under app and keeps building and publishing at the top level', () => {
        const { status, stdout } = crossbind('app', '--help');
        expect(status).toBe(0);
        expect(stdout).toMatch(/^ {2}dev /m);
        expect(stdout).toMatch(/^ {2}preview /m);
        for (const word of ['build', 'upload', 'release', 'store', 'key']) {
            expect(stdout).not.toMatch(new RegExp('^  ' + word + ' ', 'm'));
            expect(crossbind('app', word).status, word).toBe(1);
        }
    }, 20000);

    test('requires one platform, and rejects an iPhone or a fixed ABI on Android before opening a device', () => {
        expect(crossbind('app', 'dev').stderr).toContain('one platform');
        expect(crossbind('app', 'dev', '-p', 'android', '--device', 'Ada').stderr).toContain('goes with -p ios');
        expect(crossbind('app', 'dev', '-p', 'android', '-a', 'arm64').stderr).toContain('leave -a out');
    });

    test('a project written in the old format cannot dispatch a retired app command', () => {
        fs.writeFileSync(upath.join(dir, 'crossbind.config.mjs'), "export default { general: { name: 'demo' } };");
        expect(crossbind('app', 'build').stderr).toMatch(/old config format/);
    });
});

describe('project commands with a flat config', () => {
    function project(fields) {
        fs.writeFileSync(upath.join(dir, 'package.json'), JSON.stringify({ name: 'demo', private: true }));
        fs.writeFileSync(upath.join(dir, 'crossbind.config.mjs'), `export default { ${fields} };`);
    }

    test('names both ways to fill a missing choice and points -o mistakes to outDir', () => {
        project('');
        const help = crossbind('build', '--help').stdout;
        expect(help).toContain('-o, --output');
        expect(help).toContain('-t, --threading');
        expect(help).not.toContain('--runtime-env');
        expect(crossbind('build').stderr).toMatch(/-o.*output.*-p.*platforms/);
        expect(crossbind('build', '-o', 'dist').stderr).toMatch(/dist.*browser.*outDir/);
        expect(crossbind('licenses').stderr).toMatch(/-o.*output.*-p.*platforms/);
        expect(crossbind('build', '-e', 'native').status).toBe(1);
        project("general: { name: 'old' }");
        expect(crossbind('build', '-e', 'native').stderr).toMatch(/old config format/);
    }, 20000);

    test.each([['file', 'REMOTE'], ['environment', 'LOCAL']])('build reports an invalid runner from the %s before looking for tools', (source, name) => {
        project("name: 'probe'");
        fs.mkdirSync(upath.join(home, '.crossbind'));
        fs.writeFileSync(upath.join(home, '.crossbind/config.json'), JSON.stringify({ RUNNER: source === 'file' ? name : 'local' }));
        const env = { CROSSBIND_RUNNER: source === 'environment' ? name : undefined };
        const { status, stderr } = crossbindWith(env, 'build', '-p', 'linux', '-a', 'arm64', '-o', 'executable');
        expect(status).toBe(1);
        expect(stderr).toContain(`the runner ${name} is invalid`);
        expect(upath.toUnix(stderr)).toContain(source === 'file' ? '.crossbind/config.json' : 'CROSSBIND_RUNNER');
        expect(stderr).toContain('cloud, docker, docker-exec, local, remote');
        expect(stderr).not.toContain('ENOENT');
    });

    test('keeps the runner commands and rejects the removed docker and runner groups', () => {
        project('');
        const help = crossbind('--help').stdout;
        expect(help).toMatch(/^ {2}docker-exec /m);
        expect(help).toMatch(/^ {2}remote /m);
        for (const group of ['docker', 'runner']) {
            expect(help).not.toMatch(new RegExp('^  ' + group + ' ', 'm'));
            expect(crossbind(group)).toMatchObject({ status: 1, stderr: expect.stringContaining("unknown command '" + group + "'") });
        }
    });

    test('only loads the platform requested by line, then environment, then config', () => {
        project(`output: ['node','executable'], platforms: ['linux','wasm'],
            extensions: ({ platform }) => { if (platform !== 'wasm') throw Error('unexpected platform'); return []; }`);
        const line = crossbindWith({ CROSSBIND_PLATFORM: 'linux' }, 'licenses', '-p', 'wasm', '-o', 'node');
        expect(line.stderr).not.toContain('unexpected platform');
        expect(line.status).toBe(0);
        expect(line.stdout).toContain('emscripten');
        expect(crossbindWith({ CROSSBIND_PLATFORM: 'wasm' }, 'licenses').status).toBe(0);
    });
});
