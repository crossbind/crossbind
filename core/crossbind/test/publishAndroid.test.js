import { beforeEach, expect, test, vi } from 'vitest';
import googlePlay from '../../../extensions/google-play/index.js';
import * as api from '../../../extensions/google-play/src/googlePlay.js';

vi.mock('../../../extensions/google-play/src/googlePlay.js', async original => ({
    ...await original(),
    playCredentials: vi.fn(), highestVersionCode: vi.fn(), promoteRelease: vi.fn(),
    uploadBundle: vi.fn(), playTracks: vi.fn(),
}));

const { publisher } = googlePlay();
const credentials = { token: 'fake' };
const product = { id: 'com.example.demo', version: '1.2.3' };
const context = {
    product, command: 'upload', settings: {}, project: { root: import.meta.dirname },
    options: { track: 'internal' }, log: vi.fn(), session: { credentials },
};

beforeEach(() => {
    vi.clearAllMocks();
    api.playCredentials.mockReturnValue(credentials);
});

test.each(['production', 'wear:production'])('upload refuses the %s track before any request', async track => {
    await expect(publisher.check({ ...context, options: { track } })).rejects.toThrow(/puts the bundle out to everyone/);
    expect(api.highestVersionCode).not.toHaveBeenCalled();
});

test.each([[null, 12], [2, 12], [20, 20]])('uses at least the next version code when the product requests %s', async (number, expected) => {
    api.highestVersionCode.mockResolvedValue(11);
    const result = await publisher.check({ ...context, product: { ...product, number } });
    expect(result.number).toBe(expected);
    expect(api.highestVersionCode).toHaveBeenCalledWith(product.id, credentials);
});

test.each(['completed', 'draft'])('sends the bundle and its symbols by form, then reports %s', async status => {
    api.uploadBundle.mockResolvedValue({ versionCode: 12, status });
    const files = [{ form: 'symbols', file: 'symbols.zip' }, { form: 'aab', file: 'out.aab' }];
    await publisher.upload({ ...context, files });
    expect(api.uploadBundle).toHaveBeenCalledWith(product.id, credentials, expect.objectContaining({
        aab: 'out.aab', symbols: 'symbols.zip', track: 'internal', status: 'completed',
    }));
    expect(context.log).toHaveBeenCalledWith(expect.stringContaining(status === 'draft' ? 'a draft' : 'testers'));
});

test.each([[null, null], [12.5, 0.125], [0.01, 0.0001]])('release converts %s percent to the fraction Play takes', async (rollout, userFraction) => {
    const status = rollout === null ? 'completed' : 'inProgress';
    api.promoteRelease.mockResolvedValue({ status, versionCode: 12, from: 'internal', to: 'production' });
    await publisher.release({ ...context, rollout });
    expect(api.promoteRelease).toHaveBeenCalledWith(product.id, credentials, { status, userFraction });
});

test('numbered uploads never reuse or renumber an existing version code', async () => {
    api.highestVersionCode.mockResolvedValue(42);
    await expect(publisher.check({ ...context, packageNumber: 42 })).rejects.toThrow('higher than 42');
    api.uploadBundle.mockResolvedValue({ versionCode: 43, status: 'completed' });
    await publisher.upload({ ...context, packageNumber: 43, files: [{ form: 'aab', file: 'saved.aab' }] });
    expect(api.uploadBundle).toHaveBeenCalledWith(product.id, credentials, expect.objectContaining({ expectedBuild: 43 }));
});

test('numbered status only includes the matching production release', async () => {
    const release = { versionCodes: ['42'], status: 'completed' };
    api.playTracks.mockResolvedValue([
        { track: 'internal', releases: [release] },
        { track: 'production', releases: [release, { ...release, versionCodes: ['43'] }] },
    ]);
    expect(await publisher.state({ ...context, statusBuild: 42 })).toEqual(['completed']);
    expect(await publisher.state({ ...context, statusBuild: 44 })).toEqual([]);
});

test('a pinned release passes its approval to Play without sending the listing', async () => {
    api.promoteRelease.mockResolvedValue({ status: 'completed', versionCode: 42, from: 'internal', to: 'production' });
    await publisher.release({ ...context, rollout: null, expectedBuild: 42, session: { credentials, page: {} } });
    expect(api.promoteRelease).toHaveBeenCalledWith(product.id, credentials, expect.objectContaining({ expectedBuild: 42 }));
});
