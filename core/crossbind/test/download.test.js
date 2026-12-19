import {
    describe, test, expect, beforeEach, afterEach, vi,
} from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import upath from 'upath';
import http from 'node:http';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { download } from 'crossbind/kit';
import { assertHttps, sourcesOf } from '../src/kit/download.js';

const sha256Of = (content) => crypto.createHash('sha256').update(content).digest('hex');

// Real archives, packed by the same tar the implementation extracts with: the upstream
// releases this code consumes are tarballs (gzip, and bzip2 for geos).
function packArchive(dest, { compression = 'z', root = 'pkg-1.0' } = {}) {
    const staging = fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-fixture-'));
    fs.mkdirSync(upath.join(staging, root), { recursive: true });
    fs.writeFileSync(upath.join(staging, root, 'lib.c'), 'int answer(void) { return 42; }\n');
    execFileSync('tar', [`-c${compression}f`, dest, '-C', staging, root]);
    fs.rmSync(staging, { recursive: true, force: true });
    return fs.readFileSync(dest);
}

// A real server: release downloads are redirected (github, the osgeo mirrors), and following
// them is exactly what the download path has to get right on its own.
function startServer(archive) {
    const server = http.createServer((req, res) => {
        if (req.url.startsWith('/redirect/')) {
            res.writeHead(302, { Location: '/downloads/pkg-1.0.tar.gz' });
            res.end();
        } else if (req.url === '/downloads/pkg-1.0.tar.gz') {
            res.writeHead(200, { 'Content-Type': 'application/gzip' });
            res.end(archive);
        } else {
            res.writeHead(404);
            res.end('nope');
        }
    });
    return new Promise((resolve) => {
        server.listen(0, '127.0.0.1', () => resolve({ server, port: server.address().port }));
    });
}

// Answers 503 to the first `failures` requests for the archive, then serves it; anything else is a 404.
function startFlakyServer(archive, failures) {
    let count = 0;
    const server = http.createServer((req, res) => {
        count += 1;
        if (req.url !== '/downloads/pkg-1.0.tar.gz') {
            res.writeHead(404);
            res.end('nope');
        } else if (count <= failures) {
            res.writeHead(503);
            res.end('busy');
        } else {
            res.writeHead(200, { 'Content-Type': 'application/gzip' });
            res.end(archive);
        }
    });
    return new Promise((resolve) => {
        server.listen(0, '127.0.0.1', () => resolve({ server, port: server.address().port, requests: () => count }));
    });
}

const NO_WAIT = { retryDelaysMs: [0, 0, 0] };

describe('download', () => {
    let output;
    const unpack = async (urls, sha256 = sha256Of(''), options) => {
        const result = await download(urls, { to: output, sha256, unpack: true, ...options });
        expect(result.path).toBe(`${output}/source`);
        return result.isNew;
    };

    beforeEach(() => {
        output = fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-download-'));
    });

    afterEach(() => {
        fs.rmSync(output, { recursive: true, force: true });
    });

    test('requires a destination before touching any files', async () => {
        await expect(download('https://example.org/pkg.tar.gz', { sha256: sha256Of('') })).rejects.toThrow(/destination/);
    });

    test('keeps a Windows drive and the first file name on a cache hit', async () => {
        const to = 'C:\\work folder\\build';
        const exists = vi.spyOn(fs, 'existsSync').mockImplementation((file) => file === `${to}/source` || file === `${to}/pkg.tar.gz`);
        try {
            await expect(download('https://example.org/pkg.tar.gz?mirror=1', { to, sha256: sha256Of(''), unpack: true }))
                .resolves.toEqual({ path: `${to}/source`, isNew: false });
        } finally {
            exists.mockRestore();
        }
    });

    test('checks a new pin even if the archive name has stayed the same', async () => {
        const archive = packArchive(upath.join(output, 'pkg-1.0.tar.gz'));
        const changed = packArchive(upath.join(output, 'next.tar.gz'), { root: 'pkg-2.0' });
        const { server, port, requests } = await startFlakyServer(changed, 0);
        const url = `http://127.0.0.1:${port}/downloads/pkg-1.0.tar.gz`;
        try {
            await expect(unpack(url, sha256Of(archive))).resolves.toBe(true);
            await expect(unpack(url, sha256Of(archive).toUpperCase())).resolves.toBe(false);
            expect(requests()).toBe(0);
            await expect(unpack(url, sha256Of(changed))).resolves.toBe(true);
            expect(fs.readFileSync(upath.join(output, 'pkg-1.0.tar.gz'))).toEqual(changed);
            await expect(unpack(url, sha256Of(changed))).resolves.toBe(false);
            expect(requests()).toBe(1);
        } finally {
            server.close();
        }
    });

    test('refuses an absent or invalid pin even on a cache hit', async () => {
        const url = 'https://example.org/pkg.tar.gz';
        fs.mkdirSync(upath.join(output, 'source'));
        fs.writeFileSync(upath.join(output, 'source.archive'), 'pkg.tar.gz');
        for (const sha256 of [undefined, '', 'invalid']) {
            await expect(download([url, 'https://mirror.example.org/pkg.tar.gz'], { to: output, sha256, unpack: true }))
                .rejects.toThrow(`${url} needs a sha256`);
        }
        expect(fs.existsSync(upath.join(output, 'source'))).toBe(true);
    });

    test('keeps a packed file and verifies it again on every cache hit', async () => {
        const { server, port } = await startServer(Buffer.from('deb'));
        const urls = [`http://127.0.0.1:${port}/pkg.deb`, `http://127.0.0.1:${port}/downloads/pkg-1.0.tar.gz`];
        const options = { to: output, sha256: sha256Of('deb') };
        const file = `${output}/pkg.deb`;
        try {
            await expect(download(urls, options)).resolves.toEqual({ path: file, isNew: true });
        } finally {
            server.close();
        }
        await expect(download(urls[0], options)).resolves.toEqual({ path: file, isNew: false });
    });

    test('replaces a partial file from the first source in one request', async () => {
        const { server, port, requests } = await startFlakyServer(Buffer.from('complete'), 0);
        const url = `http://127.0.0.1:${port}/downloads/pkg-1.0.tar.gz`;
        const file = `${output}/pkg-1.0.tar.gz`;
        const options = { to: output, sha256: sha256Of('complete') };
        fs.writeFileSync(file, 'part');
        try {
            await expect(download(url, options)).resolves.toEqual({ path: file, isNew: true });
            expect(fs.readFileSync(file, 'utf8')).toBe('complete');
            await expect(download(url, options)).resolves.toEqual({ path: file, isNew: false });
            expect(requests()).toBe(1);
        } finally {
            server.close();
        }
    });

    test('keeps a cached source that came from the requested archive', async () => {
        fs.mkdirSync(upath.join(output, 'source'));
        fs.writeFileSync(upath.join(output, 'source.archive'), 'pkg-1.0.tar.gz');

        await expect(unpack('http://127.0.0.1:1/downloads/pkg-1.0.tar.gz')).resolves.toBe(false);
    });

    test('keeps a cached source from before the marker when its archive sits next to it', async () => {
        fs.mkdirSync(upath.join(output, 'source'));
        packArchive(upath.join(output, 'pkg-1.0.tar.gz'));

        await expect(unpack('http://127.0.0.1:1/downloads/pkg-1.0.tar.gz')).resolves.toBe(false);
    });

    test('replaces a cached source when the recipe names another archive', async () => {
        fs.mkdirSync(upath.join(output, 'source'));
        fs.writeFileSync(upath.join(output, 'source/lib.c'), 'stale');
        fs.writeFileSync(upath.join(output, 'source.archive'), 'pkg-0.9.tar.gz');
        const staged = upath.join(output, 'staged.tar.gz');
        const archive = packArchive(staged);
        fs.rmSync(staged);
        const { server, port } = await startServer(archive);
        try {
            const url = `http://127.0.0.1:${port}/downloads/pkg-1.0.tar.gz`;
            await expect(unpack(url, sha256Of(archive))).resolves.toBe(true);
            expect(fs.readFileSync(upath.join(output, 'source/lib.c'), 'utf8')).toContain('answer');
            expect(fs.readFileSync(upath.join(output, 'source.archive'), 'utf8')).toBe(`pkg-1.0.tar.gz\n${sha256Of(archive)}`);
        } finally {
            server.close();
        }
    });

    test('reuses an already-downloaded archive instead of re-fetching it', async () => {
        const archive = packArchive(upath.join(output, 'pkg-1.0.tar.gz'));

        await expect(unpack('http://127.0.0.1:1/downloads/pkg-1.0.tar.gz', sha256Of(archive)))
            .resolves.toBe(true);
        expect(fs.readFileSync(upath.join(output, 'source/lib.c'), 'utf8')).toContain('answer');
    });

    // Windows runs no Android build, and has no zip to pack the fixture with.
    test.skipIf(process.platform === 'win32')('extracts a zip archive, as an Android AAR is, which GNU tar cannot read', async () => {
        const staging = fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-fixture-'));
        fs.mkdirSync(upath.join(staging, 'jni/x86_64'), { recursive: true });
        fs.writeFileSync(upath.join(staging, 'AndroidManifest.xml'), '<manifest />\n');
        fs.writeFileSync(upath.join(staging, 'jni/x86_64/libanswer.so'), 'not really a library');
        execFileSync('zip', ['-q', '-r', upath.join(output, 'pkg-1.0.aar'), '.'], { cwd: staging });
        fs.rmSync(staging, { recursive: true, force: true });
        const archive = fs.readFileSync(upath.join(output, 'pkg-1.0.aar'));

        await expect(unpack('http://127.0.0.1:1/downloads/pkg-1.0.aar', sha256Of(archive))).resolves.toBe(true);
        expect(fs.readFileSync(upath.join(output, 'source/jni/x86_64/libanswer.so'), 'utf8')).toBe('not really a library');
        expect(fs.existsSync(upath.join(output, 'source/AndroidManifest.xml'))).toBe(true);
    });

    test('downloads, verifies the pin, and extracts to source', async () => {
        const staged = upath.join(output, 'staged.tar.gz');
        const archive = packArchive(staged);
        fs.rmSync(staged);
        const { server, port } = await startServer(archive);
        try {
            const url = `http://127.0.0.1:${port}/downloads/pkg-1.0.tar.gz`;
            await expect(unpack(url, sha256Of(archive))).resolves.toBe(true);
            expect(fs.readFileSync(upath.join(output, 'pkg-1.0.tar.gz'))).toEqual(archive);
            expect(fs.existsSync(upath.join(output, 'source/lib.c'))).toBe(true);
        } finally {
            server.close();
        }
    });

    test('follows redirects', async () => {
        const staged = upath.join(output, 'staged.tar.gz');
        const archive = packArchive(staged);
        fs.rmSync(staged);
        const { server, port } = await startServer(archive);
        try {
            const url = `http://127.0.0.1:${port}/redirect/pkg-1.0.tar.gz`;
            await expect(unpack(url, sha256Of(archive))).resolves.toBe(true);
            expect(fs.existsSync(upath.join(output, 'source/lib.c'))).toBe(true);
        } finally {
            server.close();
        }
    });

    test('refuses an archive whose hash does not match the recipe pin', async () => {
        const staged = upath.join(output, 'staged.tar.gz');
        const archive = packArchive(staged);
        fs.rmSync(staged);
        const { server, port } = await startServer(archive);
        try {
            const url = `http://127.0.0.1:${port}/downloads/pkg-1.0.tar.gz`;
            await expect(unpack(url, sha256Of('something else')))
                .rejects.toThrow(/source integrity check failed/);
            expect(fs.existsSync(upath.join(output, 'source'))).toBe(false);
        } finally {
            server.close();
        }
    });

    test('extracts bzip2 tarballs too', async () => {
        const dest = upath.join(output, 'pkg-1.0.tar.bz2');
        const archive = packArchive(dest, { compression: 'j' });

        await expect(unpack('http://127.0.0.1:1/downloads/pkg-1.0.tar.bz2', sha256Of(archive)))
            .resolves.toBe(true);
        expect(fs.existsSync(upath.join(output, 'source/lib.c'))).toBe(true);
    });

    test('renames the archive root to source rather than trusting the archive paths', async () => {
        const archive = packArchive(upath.join(output, 'pkg-1.0.tar.gz'), { root: 'some-other-name-2.3' });

        await expect(unpack('http://127.0.0.1:1/downloads/pkg-1.0.tar.gz', sha256Of(archive)))
            .resolves.toBe(true);
        expect(fs.existsSync(upath.join(output, 'source/lib.c'))).toBe(true);
        expect(fs.existsSync(upath.join(output, 'some-other-name-2.3'))).toBe(false);
        expect(fs.existsSync(upath.join(output, '.extract'))).toBe(false);
    });

    test('throws when the downloaded file is not an archive', async () => {
        fs.writeFileSync(upath.join(output, 'pkg-1.0.tar.gz'), 'not an archive');

        await expect(unpack('http://127.0.0.1:1/downloads/pkg-1.0.tar.gz', sha256Of('not an archive')))
            .rejects.toThrow(/extracting .* failed/);
        expect(fs.existsSync(upath.join(output, 'source'))).toBe(false);
    });

    test('rejects with the HTTP status on a non-2xx response', async () => {
        const { server, port } = await startServer(Buffer.alloc(0));
        try {
            await expect(unpack(`http://127.0.0.1:${port}/missing.tar.gz`))
                .rejects.toThrow(/HTTP 404/);
        } finally {
            server.close();
        }
    });

    test('rejects when the host cannot be reached', async () => {
        await expect(unpack('http://127.0.0.1:1/pkg-1.0.tar.gz', undefined, NO_WAIT))
            .rejects.toThrow(/cannot reach .* \(after 4 attempts\)/);
    });

    test('tries a request the server failed again, and downloads on a later attempt', async () => {
        const archive = packArchive(upath.join(output, 'fixture.tar.gz'));
        const { server, port, requests } = await startFlakyServer(archive, 2);
        try {
            await expect(unpack(`http://127.0.0.1:${port}/downloads/pkg-1.0.tar.gz`, sha256Of(archive), NO_WAIT))
                .resolves.toBe(true);
            expect(requests()).toBe(3);
            expect(fs.existsSync(upath.join(output, 'source', 'lib.c'))).toBe(true);
        } finally {
            server.close();
        }
    });

    test('takes a 404 as the final answer', async () => {
        const { server, port, requests } = await startFlakyServer(Buffer.alloc(0), 0);
        try {
            await expect(unpack(`http://127.0.0.1:${port}/missing.tar.gz`, undefined, NO_WAIT))
                .rejects.toThrow(/HTTP 404/);
            expect(requests()).toBe(1);
        } finally {
            server.close();
        }
    });

    test('refuses a remote source served over plain http, before any request goes out', async () => {
        await expect(unpack('http://mirror.example.invalid/pkg-1.0.tar.gz'))
            .rejects.toThrow(/must come over https/);
        expect(fs.existsSync(upath.join(output, 'pkg-1.0.tar.gz'))).toBe(false);
    });

    describe('with mirrors', () => {
        const unreachable = 'http://127.0.0.1:1/downloads/pkg-1.0.tar.gz';
        let archive;

        beforeEach(() => {
            const staged = upath.join(output, 'staged.tar.gz');
            archive = packArchive(staged);
            fs.rmSync(staged);
        });

        test('downloads from the next source when the first cannot be reached', async () => {
            const { server, port } = await startServer(archive);
            try {
                const sources = [unreachable, `http://127.0.0.1:${port}/downloads/pkg-1.0.tar.gz`];
                await expect(unpack(sources, sha256Of(archive), NO_WAIT)).resolves.toBe(true);
                expect(fs.existsSync(upath.join(output, 'source/lib.c'))).toBe(true);
            } finally {
                server.close();
            }
        });

        test('downloads from the next source when the first answers 404', async () => {
            const { server, port } = await startServer(archive);
            try {
                const sources = [`http://127.0.0.1:${port}/missing/pkg-1.0.tar.gz`, `http://127.0.0.1:${port}/downloads/pkg-1.0.tar.gz`];
                await expect(unpack(sources, sha256Of(archive), NO_WAIT)).resolves.toBe(true);
            } finally {
                server.close();
            }
        });

        test('downloads from the next source when the first serves another archive', async () => {
            const other = packArchive(upath.join(output, 'other.tar.gz'), { root: 'other-1.0' });
            fs.rmSync(upath.join(output, 'other.tar.gz'));
            const wrong = await startServer(other);
            const right = await startServer(archive);
            try {
                const sources = [`http://127.0.0.1:${wrong.port}/downloads/pkg-1.0.tar.gz`, `http://127.0.0.1:${right.port}/downloads/pkg-1.0.tar.gz`];
                await expect(unpack(sources, sha256Of(archive), NO_WAIT)).resolves.toBe(true);
                expect(fs.readFileSync(upath.join(output, 'pkg-1.0.tar.gz'))).toEqual(archive);
            } finally {
                wrong.server.close();
                right.server.close();
            }
        });

        test('names every source when none can be used', async () => {
            const { server, port } = await startServer(archive);
            try {
                const missing = `http://127.0.0.1:${port}/missing/pkg-1.0.tar.gz`;
                const error = await unpack([unreachable, missing], sha256Of(archive), NO_WAIT).catch((e) => e);
                expect(error.message).toMatch(/no source of pkg-1\.0\.tar\.gz could be used/);
                expect(error.message).toContain(`cannot reach ${unreachable}`);
                expect(error.message).toContain(`${missing} — HTTP 404`);
            } finally {
                server.close();
            }
        });

        test('keeps the archive under the name the first source gives it', async () => {
            const { server, port } = await startServer(archive);
            try {
                await unpack([unreachable, `http://127.0.0.1:${port}/redirect/latest`], sha256Of(archive), NO_WAIT);
                expect(fs.existsSync(upath.join(output, 'pkg-1.0.tar.gz'))).toBe(true);
                expect(fs.readFileSync(upath.join(output, 'source.archive'), 'utf8')).toBe(`pkg-1.0.tar.gz\n${sha256Of(archive)}`);
            } finally {
                server.close();
            }
        });

        test('refuses a mirror served over plain http, before any request goes out', async () => {
            await expect(unpack([unreachable, 'http://mirror.example.invalid/pkg-1.0.tar.gz'], undefined, NO_WAIT))
                .rejects.toThrow(/must come over https/);
        });
    });
});

describe('assertHttps', () => {
    test('accepts https', () => {
        expect(() => assertHttps('https://download.osgeo.org/proj/proj-9.8.1.tar.gz')).not.toThrow();
    });

    test('returns the URL it checked, which the request then takes', () => {
        expect(assertHttps('https://download.osgeo.org/proj/proj-9.8.1.tar.gz').href).toBe('https://download.osgeo.org/proj/proj-9.8.1.tar.gz');
    });

    test('accepts loopback, which is how fixtures are served', () => {
        expect(() => assertHttps('http://127.0.0.1:8080/pkg.tar.gz')).not.toThrow();
        expect(() => assertHttps('http://localhost:8080/pkg.tar.gz')).not.toThrow();
    });

    test('refuses a redirect that downgrades the transport', () => {
        expect(() => assertHttps('http://mirror.example.invalid/pkg.tar.gz', 'https://upstream.example (redirected)'))
            .toThrow(/https:\/\/upstream.example \(redirected\) over http:\/\//);
    });
});

describe('sourcesOf', () => {
    test('lists the recipe URL first, then its mirrors', () => {
        const recipe = { getURL: (v) => `https://upstream.example/pkg-${v}.tar.gz`, getMirrors: (v) => [`https://mirror.example/pkg-${v}.tar.gz`] };
        expect(sourcesOf(recipe, '1.0')).toEqual(['https://upstream.example/pkg-1.0.tar.gz', 'https://mirror.example/pkg-1.0.tar.gz']);
    });

    test('lists the recipe URL alone when it names no mirrors', () => {
        expect(sourcesOf({ getURL: (v) => `https://upstream.example/pkg-${v}.tar.gz` }, '1.0')).toEqual(['https://upstream.example/pkg-1.0.tar.gz']);
    });
});
