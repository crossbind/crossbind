import { afterEach, expect, test, vi } from 'vitest';
import { execFileSync } from 'node:child_process';
import { keepToken } from '../src/run/commands.js';
import { runners, runnerCommand, remoteKey } from '../src/run/runner.js';
import { addresses } from '@crossbind/extension-remote';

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
afterEach(() => vi.resetAllMocks());

test('probing two servers gives each its own token once and selects the matching image', () => {
    const first = 'https://first.example', second = 'https://second.example';
    const config = { system: { RUNNER: 'remote', REMOTE_URL: first + ',' + second } };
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

test('docker-exec only removes this workspace’s containers and reports a failed removal', () => {
    const remove = runners.get('docker-exec').commands.delete.run;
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
