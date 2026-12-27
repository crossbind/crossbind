import { afterEach, expect, test, vi } from 'vitest';
import { execFileSync } from 'node:child_process';
import { Command } from 'commander';
import fs from 'node:fs';
import os from 'node:os';
import upath from 'upath';
import addCommands from '../src/run/extensionCommands.js';
import { machine } from '../src/publish/settings.js';
import { runners, runnerCommand, runnerName, runnerOfProject } from '../src/run/runner.js';
import { parameters } from '../src/run/step.js';
import { platforms } from '../src/config/platforms.js';
import { crossbindExtensions } from '../src/utils/crossbindExtensions.js';
import dockerExec from '@crossbind/extension-docker-exec';
import remote, { addresses, clientCommand, keepToken, remoteKey } from '@crossbind/extension-remote';
import { REMOTE_EXCLUDE_RULES } from '../src/utils/remoteRunner.js';
import connectRust from './connectRust.js';

vi.mock('../../../extensions/docker/pull.js', () => ({ pullImage: vi.fn() }));

test.each([['DOCKER_RUN', 'docker'], ['DOCKER_EXEC', 'docker-exec'], ['LOCAL', 'local']])('only a stored %s is read as %s', (old, name) => {
    const config = { system: { RUNNER: old } };
    expect(runnerName(config, {})).toBe(name);
    expect(runnerName(config, { CROSSBIND_RUNNER: 'mine' })).toBe('mine');
    expect(runnerName(config, { CROSSBIND_RUNNER: old })).toBe(old);
    expect(config.system.RUNNER).toBe(old);
});

test('an invalid runner identifies its source and the choices available to this project', () => {
    const config = { system: { RUNNER: 'REMOTE' }, extensions: [{ name: 'mine', runner: () => [] }] };
    expect(() => runnerOfProject(config, {})).toThrow(/REMOTE.*config\.json.*cloud, docker, docker-exec, local, mine, remote/);
    expect(() => runnerOfProject(config, { CROSSBIND_RUNNER: 'LOCAL' })).toThrow(/LOCAL.*CROSSBIND_RUNNER.*docker-exec/);
});

test('platforms and runners use the very descriptors crossbind brings', () => {
    const own = crossbindExtensions();
    for (const extension of [...platforms.values(), ...runners.values()]) {
        expect(own.find(item => item.name === extension.name)).toBe(extension);
    }
});

test('a runner returns one command and receives only its own crossbind settings', () => {
    const extension = { name: 'mine', settings: { MINE_KEY: {} }, runner: ({ image, argv }) => ['other', image, ...argv] };
    const config = { extensions: [extension], system: { RUNNER: 'mine' } };
    const step = { image: 'abc', argv: ['make'] };
    const { command, env } = runnerCommand(config, step, {
        DOCKER_HOST: 'here', CROSSBIND_MINE_KEY: 'value', CROSSBIND_REMOTE_TOKEN: 'other', CROSSBIND_TOKEN: 'secret',
    });
    expect(command).toEqual(['other', 'abc', 'make']);
    expect(env).toEqual({ DOCKER_HOST: 'here', CROSSBIND_MINE_KEY: 'value' });
    expect(() => runnerCommand({ system: config.system }, step)).toThrow(/mine/);
    extension.runner = async () => [];
    expect(() => runnerCommand(config, step)).toThrow(/command/);
});

test('a replacement runner owns heavy steps and receives tools without invoking Docker', () => {
    const runner = vi.fn(() => ['compile', 'here']);
    const config = { paths: { base: '/repo' }, system: { RUNNER: 'docker' }, extensions: [{ name: 'docker', runner }] };
    const tool = { name: 'my-tool', pin: { local: 'my-image' }, root: '/opt/my-tool', bins: [] };
    const step = { image: 'base', argv: ['make'], cwd: '/repo', env: {}, tools: [tool], isHeavy: true };
    expect(parameters(config, null, step).slice(0, 2)).toEqual(['compile', ['here']]);
    expect(runner.mock.calls[0][0]).toMatchObject({ isHeavy: true, tools: [{ image: 'my-image' }] });
    expect(execFileSync).not.toHaveBeenCalled();
    expect(() => parameters(config, null, { ...step, cache: { keys: ['AWS_SECRET_ACCESS_KEY'] } })).toThrow(/CROSSBIND_SCCACHE/);
    expect(runner).toHaveBeenCalledTimes(1);
});

test('a blank cloud address in the environment keeps the address used by login', () => {
    const config = { system: { RUNNER: 'cloud', CLOUD_URL: 'https://account.example/' } };
    const origin = address => JSON.parse(runnerCommand(config, { role: 'web' }, { CROSSBIND_CLOUD_URL: address }).command[2]).origin;
    expect(origin('')).toBe('https://account.example');
    expect(origin('https://override.example/')).toBe('https://override.example');
});

test('the tokens of two servers are paired by position and checked before contacting either', () => {
    const urls = 'http://localhost:10,http://localhost:11';
    expect(addresses(urls, 'one,two')).toEqual([{ url: 'http://localhost:10', token: 'one' }, { url: 'http://localhost:11', token: 'two' }]);
    for (const bad of ['one', 'one,', 'one,two,three']) expect(() => addresses(urls, bad)).toThrow(/REMOTE_TOKEN/);
    expect(() => addresses('', 'secret')).toThrow(/REMOTE_URL/);
    expect(() => addresses('file:///tmp/x', 'secret')).toThrow(/http/);
});

test('each runner is a package, and no address implicitly opts into cloud', () => {
    expect([...runners.keys()].sort()).toEqual(['cloud', 'docker', 'docker-exec', 'remote']);
    expect(runners.get('docker-exec').commands.delete.help).toMatch(/workspace.*build/);
    expect(runners.get('remote').settings.REMOTE_TOKEN.isSecret).toBe(true);
});

vi.mock('node:child_process', async importOriginal => ({ ...await importOriginal(), execFileSync: vi.fn() }));
vi.mock('../src/utils/keychain.js', async original => ({ ...await original(), hasKeychain: () => false }));
vi.mock('../src/utils/ask.js', async original => ({ ...await original(), hasTerminal: () => false }));
afterEach(() => {
    vi.resetAllMocks();
    vi.unstubAllEnvs();
});

test('remote start requires a client token when it cannot keep a new one', async () => {
    connectRust();
    vi.stubEnv('CROSSBIND_REMOTE_TOKEN', undefined);
    vi.stubEnv('CROSSBIND_RUNNER_TOKEN', 'old-server-token-from-host');
    const program = new Command();
    const build = fs.mkdtempSync(upath.join(os.tmpdir(), 'runner-test-'));
    addCommands(program, { extensions: [], general: {}, paths: { build } }, {});
    try {
        await expect(program.parseAsync(['remote', 'start'], { from: 'user' })).rejects.toThrow(/set CROSSBIND_REMOTE_TOKEN/);
    } finally {
        fs.rmSync(build, { recursive: true, force: true });
    }
    expect(execFileSync).not.toHaveBeenCalled();
});

test('the remote account follows the ordered addresses, even for a single command', async () => {
    const first = 'https://first.example,https://second.example';
    const envVars = { CROSSBIND_REMOTE_URL: first };
    const keychain = new Map();
    const system = machine([remote()], { envVars, keychain, terminal: null });
    await system.saveSettings({ REMOTE_TOKEN: 'a,b' });
    expect([...keychain.keys()]).toEqual([[remoteKey(first), { service: 'crossbind remote' }]]);
    envVars.CROSSBIND_REMOTE_URL = 'https://second.example,https://first.example';
    expect(system.settings.REMOTE_TOKEN).toBeUndefined();
    envVars.CROSSBIND_REMOTE_URL = first;
    expect(system.settings.REMOTE_TOKEN).toBe('a,b');
    system.deleteSetting('REMOTE_TOKEN');
    expect(keychain.size).toBe(0);
});

test('the shared parser passes the selected image and tool exclusions to the server command', async () => {
    const build = fs.mkdtempSync(upath.join(os.tmpdir(), 'runner-cli-'));
    const extension = remote();
    const run = vi.fn();
    extension.commands.init.run = run;
    const program = new Command();
    addCommands(program, { extensions: [extension], general: {}, paths: { build } }, {});
    try {
        await program.parseAsync(['remote', 'init', 'fly', '-p', 'linux', '--without', 'rust', 'cpp'], { from: 'user' });
        expect(run).toHaveBeenCalledWith(expect.objectContaining({
            platform: 'linux', role: 'linux', image: expect.stringContaining('@sha256:'),
            args: { platform: 'fly' }, options: expect.objectContaining({ without: ['rust', 'cpp'] }),
        }));
    } finally {
        fs.rmSync(build, { recursive: true, force: true });
    }
});

test('remote init converts the vCPU option before checking the deployment', async () => {
    const services = {
        assertRunnerInit: vi.fn(), chooseRunnerTools: () => [], initRunner: () => ({ dir: 'local' }),
        toolsNote: () => '', deploySteps: () => [],
    };
    await remote().commands.init.run({
        role: 'web', options: { vcpu: '2' }, args: { platform: 'cloudflare' }, services, log: vi.fn(),
    });
    expect(services.assertRunnerInit).toHaveBeenCalledWith(expect.objectContaining({ vcpu: 2 }));
});

test('remote checks every address before probing any server and limits HTTP to loopback', () => {
    for (const host of ['127.0.0.1', 'localhost', '[::1]']) {
        expect(addresses('http://' + host + ':8080', 'one')[0].url).toBe('http://' + host + ':8080');
    }
    for (const host of ['192.168.1.3', 'build.example', 'localhost.example', '[fd00::1]', '0.0.0.0']) {
        const settings = { REMOTE_URL: 'https://safe.example,http://' + host, REMOTE_TOKEN: 'one,two' };
        expect(() => remote().runner({ settings })).toThrow(/HTTPS/);
    }
    expect(execFileSync).not.toHaveBeenCalled();
});

test('probing two servers gives each its own token once and selects the matching image', () => {
    const first = 'https://first.example', second = 'https://second.example';
    const config = { extensions: [remote()], system: { RUNNER: 'remote', REMOTE_URL: first + ',' + second } };
    const env = { CROSSBIND_REMOTE_TOKEN: 'one-secret,two-secret' };
    const step = { role: 'linux', image: 'registry/linux@sha256:abc', tools: [{ name: 'rust', image: 'rust-pin' }] };
    execFileSync.mockReturnValueOnce(JSON.stringify({ role: 'web', image: 'web' })).mockReturnValueOnce(JSON.stringify(step));
    for (let attempt = 0; attempt < 2; attempt++) {
        const { command } = runnerCommand(config, step, env);
        expect(command.join(' ')).not.toContain('secret');
        expect(JSON.parse(command.at(-1))).toMatchObject({ url: second, tokenIndex: 1, tools: { rust: 'rust-pin' } });
    }
    expect(execFileSync.mock.calls.map(([, args, options]) => [args.at(-1), options.env])).toEqual([
        [first, { CROSSBIND_REMOTE_TOKEN: 'one-secret' }], [second, { CROSSBIND_REMOTE_TOKEN: 'two-secret' }],
    ]);
    expect(() => runnerCommand(config, { ...step, image: 'unknown' }, env)).toThrow(/none of the servers/);
});

test('a remote step names once each folder from outside the workspace that it sends whole, with its files and size, when it first has one', () => {
    const root = upath.normalize(fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-outside-')));
    const files = { 'app/src/main.cpp': 'int main() {}', 'mylib/include/lib.h': 'x'.repeat(3000), 'mylib/src/lib.cpp': 'y'.repeat(72),
        'mylib/index.js': 'export {}', 'mylib/.env': 'TOKEN=1', 'mylib/node_modules/dep/dep.h': 'dep', 'gen/.env': 'TOKEN=1' };
    for (const [file, text] of Object.entries(files)) {
        fs.mkdirSync(upath.dirname(upath.join(root, file)), { recursive: true });
        fs.writeFileSync(upath.join(root, file), text);
    }
    const workspace = upath.join(root, 'app');
    const runner = vi.fn(() => ['run']);
    const config = { paths: { base: workspace }, system: { RUNNER: 'capture' },
        extensions: [{ name: 'capture', runner }, { name: 'mylib', root: upath.join(root, 'mylib') }, { name: 'gen', root: upath.join(root, 'gen') }] };
    parameters(config, null, { image: 'base', argv: ['make', upath.join(workspace, 'src/main.cpp')], cwd: workspace, env: {},
        mounts: [{ host: upath.join(root, 'cargo'), inputs: [], outputs: ['.'] }] });
    const [step] = runner.mock.calls[0];
    expect(step.rules).toBe(REMOTE_EXCLUDE_RULES);
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});

    clientCommand(step, { url: 'https://runner.example' });
    clientCommand(step, { url: 'https://runner.example' });
    fs.writeFileSync(upath.join(root, 'gen/generated.h'), 'int g = 1;');
    clientCommand(step, { url: 'https://runner.example' });
    clientCommand(step, { url: 'https://runner.example' });

    expect(warn.mock.calls).toEqual([
        ['crossbind: ../mylib, outside the workspace, goes to the runner whole: 2 files, 3 kB'],
        ['crossbind: ../gen, outside the workspace, goes to the runner whole: 1 file, 1 kB'],
    ]);
    warn.mockRestore();
    fs.rmSync(root, { recursive: true, force: true });
});

test('a runner that serializes its step sends secrets only in the child environment', () => {
    const extension = { name: 'custom', settings: { KEY: { isSecret: true } }, runner: step => ['tool', JSON.stringify(step)] };
    const config = { extensions: [extension], system: { RUNNER: 'custom' } };
    const { command, env } = runnerCommand(config, { argv: ['make'] }, { CROSSBIND_KEY: 'token' });
    expect(command.join(' ')).not.toContain('token');
    expect(env.CROSSBIND_KEY).toBe('token');
});

test('remote start keeps a token for its address, or shows it once in a terminal', async () => {
    const ask = vi.fn(), store = vi.fn(() => true);
    const url = 'http://localhost:12345';
    await keepToken(url, 'value', { store, ask });
    expect(store).toHaveBeenCalledWith(remoteKey(url), 'value', expect.any(Object));
    expect(remoteKey(url)).not.toBe(remoteKey('http://other.example'));
    expect(ask).not.toHaveBeenCalled();
    store.mockReturnValue(false);
    await expect(keepToken(url, 'value', { store, ask, terminal: () => false })).rejects.toThrow(/terminal/);
    await keepToken(url, 'value', { store, ask, terminal: () => true });
    expect(ask).toHaveBeenCalledTimes(1);
    expect(ask).toHaveBeenCalledWith(expect.stringContaining('CROSSBIND_REMOTE_TOKEN=value'));
});

async function startedAt(host, { store = () => true, terminal = () => true } = {}) {
    vi.stubEnv('CROSSBIND_REMOTE_TOKEN', undefined);
    const lines = [], ask = vi.fn(), kept = vi.fn(store);
    const services = {
        startRunner: vi.fn(({ port }) => ({ name: 'runner', url: `http://${host}:${port}`, token: 'made-token', tools: [] })),
        deleteRunner: vi.fn(), toolsNote: () => '',
    };
    const secrets = { store: kept, ask, terminal, available: () => true };
    await remote().commands.start.run({ role: 'web', options: { host, port: '8787', without: [] }, services, secrets, log: line => lines.push(line) });
    return { text: lines.join('\n'), ask, kept };
}

test('remote start on this machine prints an address its own client takes and keeps the token for it', async () => {
    const { text, ask, kept } = await startedAt('127.0.0.1');
    const [, url] = text.match(/config set REMOTE_URL (\S+)/);
    expect(addresses(url, 'made-token')[0].url).toBe('http://127.0.0.1:8787');
    expect(kept).toHaveBeenCalledWith(remoteKey(url), 'made-token', expect.any(Object));
    expect(ask).not.toHaveBeenCalled();
});

test('remote start for other machines asks for HTTPS in front, and shows the token those machines need', async () => {
    for (const host of ['0.0.0.0', '192.168.1.3']) {
        const { text, ask, kept } = await startedAt(host);
        expect(text).not.toMatch(/REMOTE_URL http:/);
        expect(text).toMatch(/config set REMOTE_URL https:/);
        expect(text).toMatch(/plain HTTP.*TLS/);
        expect(ask).toHaveBeenCalledWith(expect.stringContaining('CROSSBIND_REMOTE_TOKEN=made-token'));
        expect(kept).not.toHaveBeenCalled();
    }
    await expect(startedAt('0.0.0.0', { terminal: () => false })).rejects.toThrow(/set CROSSBIND_REMOTE_TOKEN/);
});

test('docker-exec only removes this workspace’s containers and reports a failed removal', () => {
    const remove = dockerExec().commands.delete.run;
    const log = vi.fn();
    const owner = { project: { workspace: 'first' }, log };
    execFileSync.mockReturnValueOnce('id container running').mockImplementationOnce(() => { throw new Error('rm'); });
    expect(() => remove(owner)).toThrow(/docker rm failed/);
    expect(log).not.toHaveBeenCalled();
    expect(execFileSync.mock.calls[1][1]).toEqual(['rm', '--force', 'id']);
    execFileSync.mockReturnValueOnce('');
    remove({ project: { workspace: 'second' }, log });
    const filters = execFileSync.mock.calls.filter(([, args]) => args[0] === 'ps').map(([, args]) => args[args.indexOf('--filter') + 1]);
    expect(filters[0]).toMatch(/^label=dev\.crossbind\.workspace=/);
    expect(filters[0]).not.toBe(filters[1]);
    expect(execFileSync).toHaveBeenCalledTimes(3);
});

test('a stopped workspace container names the recovery command without trying to replace it', () => {
    const { runner } = dockerExec();
    const step = { image: 'test', mounts: [{ host: 'stopped', container: '/project' }], env: {}, argv: ['make'] };
    let name;
    execFileSync.mockReturnValueOnce('').mockImplementationOnce((file, args) => {
        name = args[args.indexOf('--name') + 1];
        throw new Error('not started');
    });
    expect(() => runner(step)).toThrow(/docker run failed/);
    execFileSync.mockReturnValueOnce('id ' + name + ' exited');
    expect(() => runner(step)).toThrow(/crossbind docker-exec delete/);
    expect(execFileSync).toHaveBeenCalledTimes(3);
});

test('docker-exec waits for another build to finish starting the same container', () => {
    const { runner } = dockerExec();
    const step = { image: 'test', mounts: [{ host: 'race', container: '/project' }], env: {}, argv: ['make'] };
    let name;
    execFileSync.mockReturnValueOnce('').mockImplementationOnce((file, args) => {
        name = args[args.indexOf('--name') + 1];
        throw Object.assign(new Error('conflict'), { stderr: 'already in use' });
    }).mockImplementationOnce(() => 'id ' + name + ' created')
        .mockImplementationOnce(() => 'id ' + name + ' running');
    const wait = vi.spyOn(Atomics, 'wait').mockReturnValue('timed-out');
    try {
        expect(runner(step)).toContain(name);
        expect(execFileSync.mock.calls.map(([, args]) => args[0])).toEqual(['ps', 'run', 'ps', 'ps']);
    } finally {
        wait.mockRestore();
    }
});
