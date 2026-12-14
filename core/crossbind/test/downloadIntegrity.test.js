import {
    describe, test, expect, beforeEach, afterEach, vi,
} from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import upath from 'upath';
import crypto from 'node:crypto';
import { download } from 'crossbind/kit';

const URL = 'https://download.osgeo.org/libtiff/tiff-4.7.1.tar.gz';

describe('download integrity', () => {
    let tmpDir;
    let file;
    let hash;
    const cached = (sha256) => download(URL, { to: tmpDir, sha256 });

    beforeEach(() => {
        tmpDir = fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-integrity-'));
        file = upath.join(tmpDir, 'tiff-4.7.1.tar.gz');
        fs.writeFileSync(file, 'the downloaded source archive bytes');
        hash = crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
    });

    afterEach(() => {
        vi.restoreAllMocks();
        fs.rmSync(tmpDir, { recursive: true, force: true });
    });

    test('passes and keeps the file when it matches the pinned sha256', async () => {
        await expect(cached(hash)).resolves.toEqual({ path: file, isNew: false });
        expect(fs.existsSync(file)).toBe(true);
    });

    test('accepts an upper-case pinned hash', async () => {
        await expect(cached(hash.toUpperCase())).resolves.toEqual({ path: file, isNew: false });
    });

    test('rejects and removes an invalid replacement after a stale cache hit', async () => {
        const fetch = vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response('also wrong'));
        const wrong = 'deadbeef'.repeat(8); // 64 hex chars, not the real hash
        await expect(cached(wrong)).rejects.toThrow(/integrity check failed/);
        expect(fetch).toHaveBeenCalledTimes(1);
        expect(fs.existsSync(file)).toBe(false);
    });

    test('names the source without credentials or signed query parameters when the pin is missing', async () => {
        const url = 'https://user:secret@example.org/pkg.tar.gz?token=private#fragment';
        await expect(download(url, { to: tmpDir })).rejects.toThrow(
            'crossbind: https://example.org/pkg.tar.gz needs a sha256 of 64 hexadecimal digits.',
        );
    });

    test('rejects a missing pin without deleting the file', async () => {
        await expect(cached(undefined)).rejects.toThrow(/sha256/);
        expect(fs.existsSync(file)).toBe(true);
    });
});
