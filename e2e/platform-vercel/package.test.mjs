import assert from 'node:assert/strict';
import fs from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import { pathToFileURL } from 'node:url';
import { addon, fixture, loader } from '../platform-lambda/fixture.mjs';
import { packageVercel } from './package.mjs';

const api = output => join(output, 'functions', 'api', 'native.func');
const json = path => JSON.parse(fs.readFileSync(path, 'utf8'));

async function call(serve, url, method = 'GET') {
    const response = {
        status: 200,
        headers: {},
        setHeader(key, value) { this.headers[key] = value; },
        writeHead(status, headers) { this.status = status; Object.assign(this.headers, headers); },
        end(body) { this.body = JSON.parse(body); },
    };
    await serve({ method, url }, response);
    return response;
}

test('both Vercel Node functions relocate with just their own machine and isolate concurrent requests', async t => {
    const { source, out, root } = fixture(t);
    const builds = ['x64', 'arm64'].map(arch => [arch, packageVercel(arch, source, out)]);
    fs.renameSync(source, join(root, 'unavailable'));
    for (const [arch, build] of builds) {
        assert.equal(build, join(out, arch, '.vercel', 'output'));
        const copy = join(root, arch);
        fs.renameSync(build, copy);
        assert.deepEqual(json(join(copy, 'config.json')), { version: 3 });
        const config = json(join(api(copy), '.vc-config.json'));
        assert.deepEqual(config, {
            runtime: 'nodejs24.x', launcherType: 'Nodejs', architecture: arch === 'x64' ? 'x86_64' : 'arm64', handler: 'serve.mjs',
        });
        assert.deepEqual(fs.readdirSync(api(copy)).sort(), ['.vc-config.json', config.handler, 'index.mjs', loader, addon(arch), 'data'].sort());
        const { default: serve } = await import(pathToFileURL(join(api(copy), config.handler)));
        const replies = await Promise.all(Array.from({ length: 16 }, (_, i) => call(serve, '/api/native?message=çağrı+' + i + '&value=' + i)));
        for (const [i, reply] of replies.entries()) {
            assert.equal(reply.status, 200);
            assert.deepEqual(reply.body, { echo: 'prefix:çağrı ' + i, doubled: 2 * i });
        }
        for (const query of ['message=ok', 'value=9', 'message=ok&value=', 'message=a&value=3.14', 'message=a&value=1073741824']) {
            assert.equal((await call(serve, '/api/native?' + query)).status, 400);
        }
        const method = await call(serve, '/api/native', 'POST');
        assert.equal(method.status, 405);
        assert.equal(method.headers.Allow, 'GET');
    }
});

test('Vercel reuses identical builds and preserves unrelated Edge or edited output', t => {
    const { source, out } = fixture(t);
    const build = () => packageVercel('x64', source, out);
    const target = build();
    assert.equal(build(), target);
    const config = join(api(target), '.vc-config.json');
    const edge = { runtime: 'edge', entrypoint: 'worker.js' };
    fs.writeFileSync(config, JSON.stringify(edge));
    assert.throws(build, /Refusing to merge/);
    assert.deepEqual(json(config), edge);
});

test('Vercel refuses wrong machines, missing artifacts and output symlinks', t => {
    const { root, source, out } = fixture(t);
    const build = () => packageVercel('arm64', source, out);
    assert.throws(() => packageVercel('edge', source, out), /x64 or arm64/);
    fs.copyFileSync(join(source, addon('x64')), join(source, addon('arm64')));
    assert.throws(build, /ELF64.*arm64/);
    fs.mkdirSync(join(out, 'x64'));
    fs.symlinkSync(root, join(out, 'x64', '.vercel'));
    assert.throws(() => packageVercel('x64', source, out), /Expected a directory/);
    assert.equal(fs.existsSync(join(root, 'output')), false);
    fs.unlinkSync(join(source, loader));
    assert.throws(() => packageVercel('x64', source, out), /native\.cjs/);
});
