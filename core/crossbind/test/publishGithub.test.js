import { afterEach, expect, test, vi } from 'vitest';
import github from '../../../extensions/github/index.js';
import * as api from '../../../extensions/github/src/githubReleases.js';

vi.mock('../../../extensions/github/src/githubReleases.js', async original => ({
    ...await original(),
    githubCaller: vi.fn(() => vi.fn(async () => ({ private: false }))),
    releaseOf: vi.fn(), newRelease: vi.fn(), uploadAsset: vi.fn(), publishRelease: vi.fn(),
}));

const { publisher } = github();
const settings = { GITHUB_REPOSITORY: 'demo/app', GITHUB_TOKEN: 'sample' };
const product = { name: 'Demo', version: '1.2.3' };
const context = { command: 'upload', product, settings, project: {}, log: vi.fn(), warn: vi.fn() };
const draft = { draft: true, id: 7, assets: [] };

afterEach(() => {
    vi.clearAllMocks();
    vi.unstubAllEnvs();
});

test('both missing settings are reported before a request', async () => {
    const { missing } = await publisher.check({ ...context, settings: {} });
    expect(missing).toHaveLength(2);
    expect(api.githubCaller).not.toHaveBeenCalled();
});

test('a public release is protected both before the build and after it', async () => {
    api.releaseOf.mockResolvedValue({ draft: false });
    await expect(publisher.check(context)).rejects.toThrow(/out already/);
    api.releaseOf.mockResolvedValueOnce(null);
    const { session } = await publisher.check(context);
    await expect(publisher.upload({ ...context, session, files: [] })).rejects.toThrow(/out already/);
    expect(api.newRelease).not.toHaveBeenCalled();
    expect(api.uploadAsset).not.toHaveBeenCalled();
});

test.each([['Demo/App', 'abc'], ['someone/else', null]])('a new draft accepts the CI revision only for the right repository (%s)', async (repo, commit) => {
    vi.stubEnv('GITHUB_SHA', 'abc');
    vi.stubEnv('GITHUB_REPOSITORY', repo);
    api.releaseOf.mockResolvedValue(null);
    api.newRelease.mockResolvedValue(draft);
    const version = '1.2.3-beta.1';
    const current = { ...context, product: { ...product, version } };
    const { session } = await publisher.check(current);
    await publisher.upload({ ...current, session, files: [{ file: '/a/file', name: 'linux.zip' }, { file: '/b/file', name: 'windows.zip' }] });
    expect(api.newRelease).toHaveBeenCalledWith(session.call, { tag: 'v' + version, commit, isPrerelease: true });
    expect(api.uploadAsset.mock.calls).toEqual([[session.call, draft, '/a/file', 'linux.zip'], [session.call, draft, '/b/file', 'windows.zip']]);
});

test('a draft created while building receives the files', async () => {
    api.releaseOf.mockResolvedValueOnce(null).mockResolvedValueOnce(draft);
    const { session } = await publisher.check(context);
    await publisher.upload({ ...context, session, files: [{ file: '/in/one', name: 'out' }] });
    expect(api.newRelease).not.toHaveBeenCalled();
    expect(api.uploadAsset).toHaveBeenCalledWith(session.call, draft, '/in/one', 'out');
});

test('release requires a draft and can be repeated', async () => {
    const { session } = await publisher.check({ ...context, command: 'release' });
    const release = () => publisher.release({ ...context, session });
    api.releaseOf.mockResolvedValueOnce(null).mockResolvedValueOnce(draft).mockResolvedValueOnce({ draft: false });
    api.publishRelease.mockResolvedValue({ html_url: 'example' });
    await expect(release()).rejects.toThrow(/no release v1.2.3/);
    await release();
    await release();
    expect(api.publishRelease).toHaveBeenCalledExactlyOnceWith(session.call, draft);
});

test("an app's whole updates look for the newest release's manifest, and those of its page alone for none", async () => {
    api.releaseOf.mockResolvedValue(null);
    const warned = async (update) => {
        context.warn.mockClear();
        await publisher.check({ ...context, project: { name: 'demo' }, product: { ...product, update } });
        return context.warn.mock.calls.flat();
    };
    expect(await warned({ url: 'https://example.com/demo.json' })).toEqual([expect.stringContaining('looks for its updates at https://example.com/demo.json')]);
    expect(await warned({ url: 'https://github.com/demo/app/releases/latest/download/demo-{platform}-{arch}.update.json' })).toEqual([]);
    expect(await warned({ pageUrl: 'https://example.com/{native}.page-update' })).toEqual([]);
});
