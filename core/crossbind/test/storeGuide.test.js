import fs from 'node:fs';
import os from 'node:os';
import { spawnSync } from 'node:child_process';
import upath from 'upath';
import { afterEach, beforeEach, expect, test } from 'vitest';

let cwd;
beforeEach(() => {
    cwd = upath.normalize(fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-store-')));
    fs.writeFileSync(cwd + '/package.json', JSON.stringify({ name: 'demo', version: '1.2.3', type: 'module' }));
    fs.writeFileSync(cwd + '/crossbind.config.mjs', `
const root = import.meta.dirname;
const output = {
    forms: { any: ['app'] }, runsOn: () => true,
    product: { facts: () => ({ version: '1.2.3' }) },
    assemble() { throw new Error('unexpected build'); },
};
const store = name => ({ name, root, contract: 13, publisher: {
    takes: { linux: { form: 'app' }, windows: { form: 'app' } },
    guide: ({ platform }) => ({ uploads: ['an archive ' + platform], sends: ['the listing'], releases: ['the draft'],
        problems: ['missing listing'], where: 'the account', steps: [{ text: 'create a page', url: 'https://example.test/' }] }),
    state: ({ platform }) => ['draft on ' + platform],
    upload() { throw new Error('unexpected upload'); },
    send: ({ platform }) => console.log('send ' + name + ' ' + platform),
    canStage: name === 'alpha',
    release: ({ platform, rollout }) => console.log('put out ' + name + ' ' + platform + ' ' + rollout),
} });
export default {
    name: 'demo', output: 'shell', platforms: ['linux', 'windows'], stores: ['beta', 'alpha'],
    extensions: [{ name: 'shell', contract: 13, root, outputs: { shell: output } }, store('alpha'), store('beta')],
};
`);
});
afterEach(() => fs.rmSync(cwd, { recursive: true, force: true }));

function cli(...args) {
    return spawnSync(process.execPath, [upath.resolve(import.meta.dirname, '../src/cli.js'), ...args], {
        cwd, encoding: 'utf8', env: { ...process.env, HOME: cwd, USERPROFILE: cwd, CROSSBIND_PLATFORM: '', NO_COLOR: '1' },
    });
}

test('the guide describes every configured store, its manual steps and its state in config order', () => {
    const { stdout, stderr, status } = cli('store', '-p', 'linux');
    expect(status, stderr).toBe(0);
    expect(stdout).toMatch(/upload beta[\s\S]+upload alpha/);
    for (const text of ['an archive linux', 'the listing', 'the draft', 'missing listing', 'create a page', 'https://example.test/', 'draft on linux']) {
        expect(stdout).toContain(text);
    }
    expect(stdout).not.toContain('draft on windows');
});

test('sending a listing uses only the named store and never builds', () => {
    const { stdout, stderr, status } = cli('store', 'alpha', '--send');
    expect(status, stderr).toBe(0);
    expect(stdout).toContain('send alpha linux');
    expect(stdout).toContain('send alpha windows');
    expect(stdout).not.toContain('send beta');
});

test('the whole release stops before the first store if any selected store cannot stage', () => {
    const { stdout, stderr, status } = cli('release', 'alpha,beta', '--rollout', '10');
    expect(status).toBe(1);
    expect(stderr).toContain('beta cannot stage');
    expect(stdout).not.toContain('put out');
});

test.each([['12.5%', '12.5'], ['100', 'null']])('release handles a rollout of %s without building', (value, expected) => {
    const { stdout, stderr, status } = cli('release', 'alpha', '-p', 'linux', '--rollout', value);
    expect(status, stderr).toBe(0);
    expect(stdout).toContain('put out alpha linux ' + expected);
    expect(stdout).not.toContain('put out alpha windows');
});

test('a misspelled rollout cannot become an immediate release', () => {
    const { stdout, stderr, status } = cli('release', 'alpha', '--rolout', '10');
    expect(status).toBe(1);
    expect(stderr).toContain('rolout');
    expect(stdout).not.toContain('put out');
});
