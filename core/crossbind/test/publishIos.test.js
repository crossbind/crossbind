import fs from 'node:fs';
import os from 'node:os';
import upath from 'upath';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import appStore from '../../../extensions/app-store/index.js';
import { appStoreState, releaseVersion } from '../../store-kit/index.js';
import { archivedTargets, assertArchiveIdentity, uploadArchive } from '../../../extensions/app-store/src/archive.js';
import { unreasonedApis } from '../../../extensions/app-store/src/kit.js';

vi.mock('../../store-kit/index.js', async original => ({
    ...await original(), appStoreState: vi.fn(), releaseVersion: vi.fn(), untilDone: (_, action) => action(),
}));
vi.mock('../../../extensions/app-store/src/archive.js', () => ({
    assertArchiveIdentity: vi.fn(), archivedBinary: () => 'app', archivedPrivacy: () => ({}), archivedTargets: vi.fn(), uploadArchive: vi.fn(),
}));
vi.mock('../../../extensions/app-store/src/kit.js', () => ({ unreasonedApis: vi.fn(), appStoreKey: () => null }));

const { publisher } = appStore();
const context = {
    product: { id: 'dev.example.app', version: '1.2.3-beta.1', team: 'ABCDE12345', encryption: false },
    platform: 'ios', log: vi.fn(), files: [{ file: 'demo.xcarchive', form: 'xcarchive' }],
    session: { key: null, call: vi.fn(), appStoreId: '123', platform: { api: 'IOS', name: 'iOS' }, listings: [] },
};
const found = [{ category: 'fileTimestamp', symbols: ['stat'] }];

beforeEach(() => {
    vi.clearAllMocks();
    context.work = upath.normalize(fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-store-')));
    unreasonedApis.mockReturnValue([]);
    archivedTargets.mockReturnValue([]);
});
afterEach(() => fs.rmSync(context.work, { recursive: true, force: true }));

test('the project can supply missing privacy reasons before anything is uploaded', async () => {
    unreasonedApis.mockReturnValue(found);
    expect(await publisher.upload(context)).toMatchObject({ needs: { privacy: { found } } });
    expect(uploadArchive).not.toHaveBeenCalled();
});

test('a target must supply its own privacy manifest', async () => {
    archivedTargets.mockReturnValue([{ name: 'Widget', binary: 'widget', privacy: {} }]);
    unreasonedApis.mockReturnValue(found);
    await expect(publisher.upload(context)).rejects.toThrow(/Widget.*stat/);
    expect(uploadArchive).not.toHaveBeenCalled();
});

test.each([null, 15])('the requested build number controls Xcode numbering (%s)', async number => {
    await publisher.upload({ ...context, number });
    expect(uploadArchive).toHaveBeenCalledWith(expect.any(Object), 'demo.xcarchive', expect.objectContaining({
        team: context.product.team, platform: 'iOS', isBuildManaged: number === null,
    }));
});

test.each([null, 12.5])('App Review gets the numeric version and the phased choice (%s)', async rollout => {
    releaseVersion.mockResolvedValue({ build: 15, listed: [], settled: [] });
    await publisher.release({ ...context, rollout });
    expect(releaseVersion).toHaveBeenCalledWith(context.session.call, expect.objectContaining({
        appId: '123', platform: 'IOS', isPhased: rollout !== null, usesEncryption: false, versionString: '1.2.3',
    }));
});

test('a staged upload checks the archived app itself before Xcode can send it', async () => {
    const staged = { ...context, packageNumber: 42, number: 42 };
    assertArchiveIdentity.mockImplementationOnce(() => { throw new Error('wrong build'); });
    await expect(publisher.upload(staged)).rejects.toThrow('wrong build');
    expect(assertArchiveIdentity).toHaveBeenCalledWith('demo.xcarchive', context.product.id, '1.2.3', 42);
    expect(uploadArchive).not.toHaveBeenCalled();
    await expect(publisher.upload(staged)).resolves.toEqual({ published: { appId: context.product.id, version: '1.2.3', build: 42 } });
    expect(uploadArchive).toHaveBeenCalledWith(expect.any(Object), 'demo.xcarchive', expect.objectContaining({ isBuildManaged: false }));
});

test('review and state use the selected iOS build and numeric version', async () => {
    releaseVersion.mockResolvedValue({ build: 42, listed: [], settled: [] });
    await publisher.release({ ...context, rollout: null, expectedBuild: 42 });
    expect(releaseVersion).toHaveBeenCalledWith(context.session.call, expect.objectContaining({ expectedBuild: 42, versionString: '1.2.3' }));
    appStoreState.mockResolvedValue(['IN_REVIEW']);
    expect(await publisher.state({ ...context, statusBuild: 42 })).toEqual(['IN_REVIEW']);
    expect(appStoreState).toHaveBeenCalledWith(context.session.call, '123', { number: 42, version: '1.2.3' });
});
