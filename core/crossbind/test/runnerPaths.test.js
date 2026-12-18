import fs from 'node:fs';
import { afterEach, expect, test, vi } from 'vitest';
import { parameters } from '../src/run/step.js';

vi.mock('../src/config/packages.js', () => ({ packagesOf: () => new Map() }));
afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
});

test('the runner sees container paths for Windows assets and packages outside the workspace', () => {
    vi.stubEnv('CROSSBIND_RUNNER', 'probe');
    const cli = 'D:\\Program Files\\crossbind';
    const root = 'C:\\work\\app-kit';
    vi.spyOn(fs, 'existsSync').mockImplementation(file => file === root || file.startsWith(cli));
    const runner = vi.fn(() => ['probe']);
    const config = {
        paths: { base: 'C:/work/app', cli, native: [] },
        extensions: [{ name: 'probe', runner }, { name: 'kit', root }],
    };
    parameters(config, null, {
        cwd: 'C:\\work\\app\\build',
        argv: ['cc', '-Id:/Program Files/crossbind/assets/include', '-IC:/work/app-kit\\cpp\\src'],
        env: { SOURCES: 'D:\\Program Files\\crossbind\\assets\\some folder\\file;c:\\work\\APP-kit\\lib' },
    });
    const [step] = runner.mock.calls[0];
    const assets = step.mounts.find(mount => mount.host.startsWith(cli)).container;
    const kit = step.mounts.find(mount => mount.host === root).container;
    expect(step.cwd).toBe('/tmp/crossbind/live/build');
    expect(step.argv).toEqual(['cc', '-I' + assets + '/include', '-I' + kit + '/cpp/src']);
    expect(step.env.SOURCES).toBe(assets + '/some folder/file;' + kit + '/lib');
});

test('a container path starting with the workspace name is mapped only once', () => {
    vi.stubEnv('CROSSBIND_RUNNER', 'probe');
    const root = '/opt/external-package';
    vi.spyOn(fs, 'existsSync').mockImplementation(file => file === root);
    const runner = vi.fn(() => ['probe']);
    const config = {
        paths: { base: '/tmp', native: [] },
        extensions: [{ name: 'probe', runner }, { name: 'kit', root }],
    };
    parameters(config, null, { cwd: '/tmp/project', argv: ['cc', '-I' + root + '/lib'], env: {} });
    const [step] = runner.mock.calls[0];
    expect(step.argv[1]).toBe('-I' + step.mounts[1].container + '/lib');
});

test('a library built for a consumer mounts its own external sources read-only', () => {
    vi.stubEnv('CROSSBIND_RUNNER', 'probe');
    const root = '/work/lib-source';
    vi.spyOn(fs, 'existsSync').mockImplementation(file => file === root);
    const runner = vi.fn(() => ['probe']);
    const config = {
        paths: { base: '/work/app', project: root, native: [root + '/src'] },
        library: { root },
        extensions: [{ name: 'probe', runner }],
    };
    parameters(config, null, { cwd: '/work/app/build', argv: ['cmake', '-DHEADER_DIR=' + root + '/src'], env: {} });
    const [step] = runner.mock.calls[0];
    expect(step.mounts).toHaveLength(2);
    expect(step.mounts[1]).toMatchObject({ host: root, isReadOnly: true, outputRoots: [] });
    expect(step.argv[1]).toBe('-DHEADER_DIR=' + step.mounts[1].container + '/src');
});
