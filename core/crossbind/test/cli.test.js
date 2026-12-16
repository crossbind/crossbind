import { describe, test, expect, beforeEach, afterEach } from 'vitest';
import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import upath from 'upath';
import { fileURLToPath } from 'node:url';
import { HOST_IMPORT, writeAppHost } from './appHostPackage.js';

const CLI = fileURLToPath(new URL('../src/cli.js', import.meta.url));
const { version, crossbind: { companions } } = JSON.parse(fs.readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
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
    });

    test('builds no app of a project that is none', () => {
        const { status, stderr } = crossbind('app', 'build', '-p', 'linux');

        expect(status).toBe(1);
        expect(stderr).toContain("crossbind app builds an app, which the extension that hosts apps does, and crossbind.config.js lists none: crossbind add @crossbind/extension-app adds crossbind's own.");
    });

    test('lists the commands that need no project in its help', () => {
        const { status, stdout } = crossbind('--help');

        expect(status).toBe(0);
        ['login', 'logout', 'usage', 'account', 'doctor', 'config'].forEach((name) => expect(stdout).toMatch(new RegExp(`^  ${name} `, 'm')));
    });
});

// RUNNER=LOCAL leaves the machine's Docker out of what is checked; a Mac's Xcode and bridge-tools are this machine's.
describe('crossbind doctor', () => {
    const doctor = () => crossbindWith({ CROSSBIND_RUNNER: 'LOCAL', NO_COLOR: '1' }, 'doctor');
    const projectWith = (config) => {
        fs.writeFileSync(upath.join(dir, 'package.json'), JSON.stringify({ name: 'demo', type: 'module' }));
        fs.writeFileSync(upath.join(dir, 'crossbind.config.mjs'), `export default ${config};\n`);
    };
    const root = () => JSON.stringify(fs.realpathSync(dir));

    test('checks the machine alone in a folder of no project, and says so', () => {
        const { stdout } = doctor();
        expect(stdout).toMatch(/^This machine\n {2}✓ Node \d+/);
        expect(stdout).toContain("✓ toolchain steps run with this machine's own tools (RUNNER=LOCAL), which doctor does not check");
        expect(stdout).toContain(`No project in ${fs.realpathSync(dir)}: crossbind doctor checks the one in the folder it runs in.`);
    });

    test('names a config that does not load as a problem, and exits 1', () => {
        projectWith(`{ extensions: [{ name: 'acme', contract: 8, root: ${root()}, doctor: () => [] }] }`);
        const { status, stdout } = doctor();
        expect(stdout).toContain("✗ the project's config does not load: extensions[0] is written for crossbind's extension contract 8, older than this crossbind's 11 to 13: update it to a version written for this crossbind.");
        expect(status).toBe(1);
    });

    test("shows each extension's own lines under its name, a fail among them a problem", () => {
        projectWith(`{ extensions: [{ name: 'acme', contract: 11, root: ${root()}, doctor: (api) => [{ ok: 'ready for ' + api.project.name + ' on ' + api.runner }, { fail: 'no acme-tool on the PATH' }] }] }`);
        const { status, stdout } = doctor();
        expect(stdout).toContain('This project (demo)\n  ✓ crossbind.config.mjs loads\n  ✓ extensions: acme\n');
        expect(stdout).toContain('  ✓ acme: ready for demo on LOCAL\n  ✗ acme: no acme-tool on the PATH\n');
        expect(stdout).toMatch(/\n\d+ problems?(, \d+ warnings?)?: a build stops on a problem\.\n$/);
        expect(status).toBe(1);
    });
});

// An app whose Vite prints what crossbind started it with, then exits with 3, or waits for SIGTERM and marks it. It
// listens before it prints, as the test signals once it has printed.
describe('crossbind app', () => {
    const VITE = `const fs = require('node:fs');
process.on('SIGTERM', () => { fs.writeFileSync(process.env.FAKE_VITE_MARK, 'SIGTERM'); process.exit(143); });
console.log(JSON.stringify({ args: process.argv.slice(2), platform: process.env.CROSSBIND_APP_PLATFORM, device: process.env.CROSSBIND_APP_DEVICE || undefined }));
if (!process.env.FAKE_VITE_MARK) process.exit(3);
setInterval(() => {}, 1000);
`;
    const UNSET = {
        CROSSBIND_APP_PLATFORM: '', CROSSBIND_APP_DEVICE: '', CROSSBIND_ANDROID_KEYSTORE: '', CROSSBIND_ANDROID_KEY_ALIAS: '', CROSSBIND_ANDROID_KEYSTORE_PASSWORD: '', FAKE_VITE_MARK: '',
    };
    const started = (stdout) => JSON.parse(stdout.trim().split('\n').at(-1));

    beforeEach(() => {
        fs.writeFileSync(upath.join(dir, 'package.json'), JSON.stringify({ name: 'sample-app' }));
        writeAppHost(dir);
        fs.writeFileSync(upath.join(dir, 'crossbind.config.mjs'), `${HOST_IMPORT}export default { target: { runtimeEnv: 'app' }, extensions: [app()] };\n`);
        const vite = upath.join(dir, 'node_modules', 'vite');
        fs.mkdirSync(vite, { recursive: true });
        fs.writeFileSync(upath.join(vite, 'package.json'), JSON.stringify({ name: 'vite', bin: { vite: 'vite.js' } }));
        fs.writeFileSync(upath.join(vite, 'vite.js'), VITE);
        // crossbind app runs Vite for a project with a Vite config.
        fs.writeFileSync(upath.join(dir, 'vite.config.mjs'), 'export default {};\n');
    });

    test('names the integrations that run a tool when the project has the config of none', () => {
        fs.rmSync(upath.join(dir, 'vite.config.mjs'));

        const { status, stdout, stderr } = crossbindWith(UNSET, 'app', 'build', '-p', 'linux');

        expect(status).toBe(1);
        expect(stderr).toContain("crossbind: crossbind app builds the page with the project's own tool, and none of the integrations that run one (next, rollup, rsbuild, vite and webpack) finds its tool in");
        expect(stdout).not.toContain('"args"');
    });

    test('previews on no tool whose integration takes no preview', () => {
        fs.rmSync(upath.join(dir, 'vite.config.mjs'));
        fs.writeFileSync(upath.join(dir, 'crossbind.config.mjs'), `${HOST_IMPORT}export default {
    target: { runtimeEnv: 'app' },
    extensions: [app(), {
        name: 'alpha', contract: 11, root: import.meta.dirname,
        integration: { calls: ['apply'], claims: () => false, plugin: () => ({}), tool: { owns: () => true, command: () => ({ script: 'alpha.js', args: [] }) } },
    }],
};
`);

        const { status, stderr } = crossbindWith(UNSET, 'app', 'preview');

        expect(status).toBe(1);
        expect(stderr).toContain("crossbind: crossbind app preview serves the page on the dev server of a tool whose integration takes a preview, and alpha's does not.");
    });

    test("runs the project's Vite for the platform named, with Vite's own options, and ends as it does", () => {
        const { status, stdout } = crossbindWith(UNSET, 'app', 'build', '-p', 'linux', '--mode', 'staging');

        expect(started(stdout)).toEqual({ args: ['build', '--mode', 'staging'], platform: 'linux' });
        expect(status).toBe(3);
    });

    // A workspace can map vite to a package of Vite's API alone, as vite-plus maps it to vite-plus-core.
    test("names what the project's vite resolves to when that has no vite command", () => {
        fs.writeFileSync(upath.join(dir, 'node_modules', 'vite', 'package.json'), JSON.stringify({ name: '@voidzero-dev/vite-plus-core', version: '0.1.24' }));

        const { status, stderr } = crossbindWith(UNSET, 'app', 'build', '-p', 'linux');

        expect(status).toBe(1);
        expect(stderr).toContain("its vite resolves to @voidzero-dev/vite-plus-core 0.1.24, which has neither a vite command nor Vite's cli.js beside its entry");
    });

    // vite-plus-core keeps Vite's CLI beside its entry, where vite-plus's own vp runs it, and Vite keeps it there too.
    test('runs the Vite CLI beside the entry of a vite that has no vite command', () => {
        const vite = upath.join(dir, 'node_modules', 'vite');
        const node = upath.join(vite, 'dist', 'vite', 'node');
        fs.mkdirSync(node, { recursive: true });
        fs.writeFileSync(upath.join(vite, 'package.json'), JSON.stringify({ name: '@voidzero-dev/vite-plus-core', version: '0.1.24', main: './dist/vite/node/index.js' }));
        fs.writeFileSync(upath.join(node, 'index.js'), '');
        fs.writeFileSync(upath.join(node, 'cli.js'), VITE);

        const { status, stdout } = crossbindWith(UNSET, 'app', 'build', '-p', 'linux', '--mode', 'staging');

        expect(started(stdout)).toEqual({ args: ['build', '--mode', 'staging'], platform: 'linux' });
        expect(status).toBe(3);
    });

    test('takes the platform from CROSSBIND_APP_PLATFORM without -p', () => {
        const { stdout } = crossbindWith({ ...UNSET, CROSSBIND_APP_PLATFORM: 'ios' }, 'app', 'dev', '--port', '3000');

        expect(started(stdout)).toEqual({ args: ['--port', '3000'], platform: 'ios' });
    });

    test('opens an iOS app on the iPhone --device names, which Vite takes as CROSSBIND_APP_DEVICE', () => {
        const { stdout } = crossbindWith(UNSET, 'app', 'dev', '-p', 'ios', '--device', "Ada's iPhone", '--port', '3000');

        expect(started(stdout)).toEqual({ args: ['--port', '3000'], platform: 'ios', device: "Ada's iPhone" });
    });

    test('opens no app of another platform on an iPhone', () => {
        const { status, stdout, stderr } = crossbindWith(UNSET, 'app', 'dev', '-p', 'android', '--device');

        expect(status).toBe(1);
        expect(stderr).toContain('--device opens an iOS app on an iPhone or iPad: add -p ios');
        expect(stdout).not.toContain('"args"');
    });

    test("checks an Android build's upload key before the build", () => {
        const { status, stdout, stderr } = crossbindWith({ ...UNSET, CROSSBIND_ANDROID_KEY_ALIAS: 'upload' }, 'app', 'build', '-p', 'android');

        expect(status).toBe(1);
        expect(stderr).toContain('CROSSBIND_ANDROID_KEY_ALIAS is set without CROSSBIND_ANDROID_KEYSTORE');
        expect(stdout).not.toContain('"args"');
    });

    test.skipIf(process.platform === 'win32')('passes a signal sent to crossbind alone on to Vite, and ends with it', async () => {
        const mark = upath.join(dir, 'signal');
        const cli = spawn(process.execPath, [CLI, 'app', 'dev'], { cwd: dir, env: environment({ ...UNSET, FAKE_VITE_MARK: mark }) });
        await new Promise((resolve) => { cli.stdout.once('data', resolve); });

        cli.kill('SIGTERM');
        const status = await new Promise((resolve) => { cli.once('exit', resolve); });

        expect(fs.readFileSync(mark, 'utf8')).toBe('SIGTERM');
        expect(status).toBe(143);
    });
});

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

describe("crossbind app's commands of extensions", () => {
    const appWith = (extensions, imports = '') => {
        fs.writeFileSync(upath.join(dir, 'package.json'), JSON.stringify({ name: 'demo', version: '1.2.3', type: 'module' }));
        writeAppHost(dir);
        fs.writeFileSync(upath.join(dir, 'crossbind.config.mjs'), `${HOST_IMPORT}${imports}export default { target: { runtimeEnv: 'app' }, extensions: [app(), ${extensions}] };\n`);
    };
    // An app that lists the updater, installed in it, and these extensions after it.
    const appWithUpdater = (extensions = '') => {
        fs.cpSync(fileURLToPath(new URL('../../../extensions/updater', import.meta.url)), upath.join(dir, 'node_modules', '@crossbind', 'extension-updater'), {
            recursive: true, filter: (source) => upath.basename(source) !== 'node_modules',
        });
        appWith(`updater()${extensions}`, "import updater from '@crossbind/extension-updater/crossbind.extension.js';\n");
    };
    const root = () => JSON.stringify(fs.realpathSync(dir));
    const hello = (name) => `{ name: 'acme', contract: 11, root: ${root()}, commands: { '${name}': { help: 'says hello', options: { to: { help: 'whom', value: '<name>', default: 'you' }, loud: { help: 'louder' } }, run: (api) => api.log(\`hello \${api.options.to} \${api.options.loud === true} \${api.project.name}\`) } } }`;

    test("gives the updater's key updater where the app lists it, which prints a key pair", () => {
        appWithUpdater();
        const { status, stdout } = crossbind('app', 'key', 'updater');
        expect(status).toBe(0);
        expect(stdout).toMatch(/updater's publicKey in crossbind\.config\.js: \S{44}\n/);
        expect(stdout).toMatch(/CROSSBIND_UPDATER_PRIVATE_KEY, kept secret where the app is built: \S{44}\n/);
    });

    test('says which keys the app has and where each is kept, and names those it makes', () => {
        appWith('');
        expect(crossbind('app', 'key', 'signing').stderr).toContain('crossbind: crossbind app key makes upload, not signing.');
        appWithUpdater();
        const { status, stdout } = crossbind('app', 'key');
        expect(status).toBe(0);
        expect(stdout).toContain('upload: none on this machine; crossbind app key upload makes one, or takes yours with --use');
        expect(stdout).toContain("updater: none, as updater's publicKey is not set; crossbind app key updater makes the pair");
        expect(crossbind('app', 'key', 'signing').stderr).toContain('crossbind: crossbind app key makes upload or updater, not signing.');
    });

    test("runs a listed extension's with its options, and lists it in the help", () => {
        appWith(hello('hello'));
        expect(crossbind('app', 'hello', '--to', 'ada', '--loud').stdout).toContain('hello ada true demo');
        expect(crossbind('app', 'hello').stdout).toContain('hello you false demo');
        expect(crossbind('app', '--help').stdout).toMatch(/hello \[options\]\s+says hello/);
    });

    test('stops at a name crossbind or another extension has, naming the extension and the owner', () => {
        const key = (name) => hello(name).replace('commands:', 'keys:');
        appWith(hello('upload'));
        expect(crossbind('app', 'dev').stderr).toContain('crossbind: acme adds the command crossbind app upload, which crossbind has.');
        appWith(key('upload'));
        expect(crossbind('app', 'dev').stderr).toContain('crossbind: acme adds the key crossbind app key upload, which crossbind has.');
        appWithUpdater(`, ${key('updater')}`);
        expect(crossbind('app', 'dev').stderr).toContain('crossbind: acme adds the key crossbind app key updater, which updater has.');
    });

    test('names the extension where a command fails', () => {
        appWith(`{ name: 'acme', contract: 11, root: ${root()}, commands: { boom: { help: 'fails', run() { throw new Error('no key'); } } } }`);
        const { status, stderr } = crossbind('app', 'boom');
        expect(status).toBe(1);
        expect(stderr).toContain("crossbind: acme's boom failed: no key");
    });

    test('reads the extensions of the host for crossbind app alone, so that one that cannot be read stops no other command', () => {
        appWith('');
        writeAppHost(dir, { dependencies: { '@crossbind/extension-gone': '1.0.0' } });
        expect(crossbind('app', 'key').stderr).toContain("crossbind: cannot read @crossbind/extension-gone's crossbind.extension.js");
        expect(crossbind('--version').status).toBe(0);
        const { status, stderr } = crossbind('licenses');
        expect(stderr).not.toContain('extension-gone');
        expect(stderr).toContain('old config format');
        expect(status).toBe(1);
    });

    test('stops at a host of a release that does not go with this crossbind, rather than leaving its commands out', () => {
        appWith('');
        writeAppHost(dir, { version: '2.0.0-beta.1', peerDependencies: { crossbind: '^2.0.0-beta.1' } });

        const { status, stderr } = crossbind('app', 'key');

        expect(stderr).toContain(`crossbind: crossbind ${version} needs @crossbind/extension-app ${companions['@crossbind/extension-app']}, and `);
        expect(stderr).toContain('extension-app holds 2.0.0-beta.1: update @crossbind/extension-app.');
        expect(status).not.toBe(0);
        expect(crossbind('--version').status).toBe(0);
    });

    test('has none outside an app project', () => {
        fs.writeFileSync(upath.join(dir, 'package.json'), JSON.stringify({ name: 'demo' }));
        expect(crossbind('app', 'key', 'updater').stderr).toContain("crossbind: crossbind app builds an app, which the extension that hosts apps does, and crossbind.config.js lists none: crossbind add @crossbind/extension-app adds crossbind's own.");
    });
});

describe('crossbind app upload', () => {
    // An app whose one store, an extension's, names what the command line gave it as all it lacks, so nothing builds. Its
    // root is the folder's real path, which the process's own is too.
    const appWithStore = (options, others = '') => {
        fs.writeFileSync(upath.join(dir, 'package.json'), JSON.stringify({ name: 'demo', version: '1.2.3', type: 'module' }));
        writeAppHost(dir);
        fs.writeFileSync(upath.join(dir, 'crossbind.config.mjs'), `${HOST_IMPORT}export default {
    target: { runtimeEnv: 'app' },
    extensions: [app(), {
        name: 'demo-store',
        contract: 11,
        root: ${JSON.stringify(fs.realpathSync(dir))},
        publisher: {
            platform: 'desktop',
            options: ${options},
            check: (api) => ({ missing: [\`GIVEN \${api.platform} \${JSON.stringify(api.options)}\`] }),
            upload: async () => {},
        },
    }${others}],
};
`);
        fs.writeFileSync(upath.join(dir, 'vite.config.mjs'), 'export default {};\n');
    };

    test("gives a store's options on the command line to its publisher, with the platform -p names", () => {
        appWithStore("{ channel: { help: 'the channel', value: '<channel>' }, draft: { help: 'a draft' } }");
        const { status, stderr } = crossbind('app', 'upload', 'demo-store', '--channel', 'stable', '--draft', '-p', 'linux', '--mode', 'staging');
        expect(status).toBe(1);
        expect(stderr).toContain('GIVEN linux {"channel":"stable","draft":true}');
    });

    test("refuses another store's option, a store named after the options, and an option named as crossbind's own", () => {
        const fruit = `{ name: 'fruit-store', contract: 11, root: ${JSON.stringify(fs.realpathSync(dir))}, publisher: { platform: 'android', options: { track: { help: 'the track', value: '<track>' } }, upload: async () => {} } }`;
        appWithStore('{}', `, ${fruit}`);
        expect(crossbind('app', 'upload', 'demo-store', '--track', 'beta').stderr).toContain("crossbind: --track is fruit-store's, which demo-store takes none of.");
        expect(crossbind('app', 'upload', '-p', 'linux', '--draft', 'demo-store').stderr).toContain('crossbind: crossbind app upload takes the store first, before the options');
        appWithStore("{ version: { help: 'the version', value: '<version>' } }");
        const named = crossbind('app', 'upload', 'demo-store', '--version', '1');
        expect(named.status).toBe(1);
        expect(named.stderr).toContain('names version, which is no option of its own');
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
