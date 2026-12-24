import { execFile, execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { promisify } from 'node:util';
import { remoteRaster, startCurlProbeServer } from '../../../../e2e/config/curl-probe-server.mjs';

// Run the shipped upstream-built gdal under wasmtime; proj.db mounts straight from the dep package.
const pkgDir = resolve(import.meta.dirname, '..');
const own = join(pkgDir, 'dist');
const WASM = join(own, 'gdal.wasm');
const projShare = join(own, 'data/proj');

// Derived, not hardcoded: a nativeVersion bump must not need an edit here.
const expectedVersion = `GDAL ${JSON.parse(readFileSync(join(pkgDir, 'package.json'), 'utf8')).nativeVersion}`;

try {
    execFileSync('wasmtime', ['--version'], { stdio: 'ignore' });
} catch {
    console.log('SKIP: wasmtime not installed (brew install wasmtime).');
    process.exit(0);
}
if (!existsSync(WASM)) {
    console.log('SKIP: prebuilt gdal missing - run `pnpm build` first.');
    process.exit(0);
}

const gdalArgs = (work, ...args) => [
    'run',
    `--dir=${work}::/work`,
    `--dir=${join(own, 'data/gdal')}::/gdal`,
    `--dir=${projShare}::/proj`,
    '--env', 'GDAL_DATA=/gdal', '--env', 'PROJ_DATA=/proj',
    '--env', 'GDAL_CACHEMAX=64',
    WASM, ...args,
];

const work = mkdtempSync(join(tmpdir(), 'gdal-standalone-wasi-e2e-'));
try {
    const version = execFileSync(
        'wasmtime', gdalArgs(work, '--version'),
        { encoding: 'utf8', timeout: 60000 },
    );
    process.stdout.write(version);
    if (!version.includes(expectedVersion)) {
        console.error('FAIL: unexpected --version output');
        process.exit(1);
    }

    // Multicall: the same binary answers as any mapped tool via argv[1] dispatch.
    const viaDispatch = execFileSync(
        'wasmtime', gdalArgs(work, 'gdalinfo', '--version'),
        { encoding: 'utf8', timeout: 60000 },
    );
    if (!viaDispatch.includes(expectedVersion)) {
        console.error('FAIL: multicall gdalinfo --version mismatch');
        process.exit(1);
    }
    console.log('multicall: gdalinfo dispatch ok');

    const geojson = {
        type: 'FeatureCollection',
        features: [{
            type: 'Feature',
            properties: { name: 'ankara' },
            geometry: { type: 'Point', coordinates: [32.85, 39.93] },
        }],
    };
    writeFileSync(join(work, 'in.geojson'), JSON.stringify(geojson));

    execFileSync(
        'wasmtime', gdalArgs(work, 'vector', 'convert', '/work/in.geojson', '/work/out.gpkg'),
        { encoding: 'utf8', timeout: 120000 },
    );
    const gpkg = readFileSync(join(work, 'out.gpkg'));
    if (!gpkg.subarray(0, 15).equals(Buffer.from('SQLite format 3'))) {
        console.error('FAIL: out.gpkg is not a SQLite database');
        process.exit(1);
    }

    // The libraries every platform links, each by what it adds to GDAL.
    const gdal = (...args) => execFileSync('wasmtime', gdalArgs(work, ...args), { encoding: 'utf8', timeout: 120000 });
    const offers = [
        ['webp', ['gdalinfo', '--formats'], 'WEBP -raster-'],
        ['expat', ['ogrinfo', '--formats'], 'GPX -vector-'],
        ['zstd', ['gdalinfo', '--format', 'GTiff'], '<Value>ZSTD</Value>'],
        ['lerc', ['gdalinfo', '--format', 'GTiff'], '<Value>LERC</Value>'],
        ['spatialite', ['ogrinfo', '--format', 'SQLite'], '<Option name="SPATIALITE"'],
        ['geos', ['gdalinfo', '--build'], 'GEOS_ENABLED=YES'],
    ];
    for (const [library, args, sign] of offers) {
        if (!gdal(...args).includes(sign)) {
            console.error(`FAIL: no ${library}: ${args.join(' ')} shows no ${sign}`);
            process.exit(1);
        }
    }
    // iconv: a shapefile written in CP1251 reads back as the same text.
    writeFileSync(join(work, 'cyrillic.geojson'), JSON.stringify({
        ...geojson, features: [{ ...geojson.features[0], properties: { name: 'Анкара' } }],
    }));
    gdal('ogr2ogr', '-lco', 'ENCODING=CP1251', '/work/cp1251.shp', '/work/cyrillic.geojson');
    if (!gdal('ogrinfo', '-al', '-q', '/work/cp1251.shp').includes('name (String) = Анкара')) {
        console.error('FAIL: no iconv: a CP1251 shapefile does not read back');
        process.exit(1);
    }
    // The SQLite dialect runs SQL on any layer through SQLite's virtual tables; printf is SQLite's alone.
    const dialect = gdal('ogrinfo', '-q', '/work/in.geojson', '-dialect', 'SQLite', '-sql', 'SELECT printf(\'%s-%d\', name, 42) AS tag FROM "in"');
    if (!dialect.includes('tag (String) = ankara-42')) {
        console.error('FAIL: the SQLite dialect does not run:', dialect);
        process.exit(1);
    }

    // Command stub: the generated shim resolves target, mounts and env from the config graph.
    const stub = execFileSync('node', [join(pkgDir, 'dist/bin/gdalinfo.mjs'), '--version'], {
        cwd: work, encoding: 'utf8', timeout: 60000,
    });
    if (!stub.includes(expectedVersion)) {
        console.error('FAIL: gdalinfo-wasi command stub mismatch');
        process.exit(1);
    }

    // WASI starts no thread: what GDAL hands to one elsewhere, the calling one has to do.
    const points = Array.from({ length: 5000 }, (_, n) => ({
        type: 'Feature', properties: { n }, geometry: { type: 'Point', coordinates: [n % 100, Math.floor(n / 100)] },
    }));
    writeFileSync(join(work, 'points.geojson'), JSON.stringify({ type: 'FeatureCollection', features: points }));
    gdal('ogr2ogr', '/work/points.gpkg', '/work/points.geojson');
    // The limit ends a batch of rows early, and the next batch goes on after it.
    const [some, limit] = [['-where', 'n % 7 <> 3'], ['--config', 'OGR_ARROW_MEM_LIMIT', '20000']];
    for (const [index, args] of [some, limit, [...limit, ...some]].entries()) {
        gdal('ogr2ogr', ...args, `/work/rows${index}.geojson`, '/work/points.gpkg');
        const rows = JSON.parse(readFileSync(join(work, `rows${index}.geojson`), 'utf8')).features.map(({ properties }) => properties.n);
        const expected = points.map((_, n) => n).filter((n) => args === limit || n % 7 !== 3);
        if (rows.join() !== expected.join()) {
            console.error(`FAIL: ogr2ogr ${args.join(' ')} copies ${rows.length} rows of a GeoPackage, not the ${expected.length} it should`);
            process.exit(1);
        }
    }

    const side = 64;
    const cells = (height) => Array.from({ length: side }, (_, y) => Array.from({ length: side }, (_, x) => height(x, y)).join(' ')).join('\n');
    const grid = (height) => `ncols ${side}\nnrows ${side}\nxllcorner 500000\nyllcorner 4400000\ncellsize 30\n${cells(height)}\n`;
    writeFileSync(join(work, 'hills.asc'), grid((x, y) => (x * 7 + y * 13) % 101));
    writeFileSync(join(work, 'plain.asc'), grid(() => 100));
    const sum = (file) => /Checksum=\d+/.exec(gdal('gdalinfo', '-checksum', `/work/${file}`))?.[0];
    const threads = ['--config', 'GDAL_NUM_THREADS', '4'];
    const warp = ['gdalwarp', '-s_srs', 'EPSG:32636', '-t_srs', 'EPSG:4326'];
    gdal(...warp, '/work/hills.asc', '/work/warped.tif');
    gdal(...warp, '-multi', '-wo', 'NUM_THREADS=4', '/work/hills.asc', '/work/warped4.tif');
    gdal('gdal_translate', ...threads, '-co', 'TILED=YES', '-co', 'BLOCKXSIZE=16', '-co', 'BLOCKYSIZE=16', '-co', 'COMPRESS=DEFLATE', '/work/hills.asc', '/work/tiled4.tif');
    if (sum('warped4.tif') !== sum('warped.tif') || sum('tiled4.tif') !== sum('hills.asc')) {
        console.error('FAIL: a raster comes out different when several threads are asked for');
        process.exit(1);
    }
    // On a plain every cell is seen, from one place and from every place of a grid.
    for (const mode of [['--position', '500960,4400960'], ['--mode', 'cumulative', '--observer-spacing', '20']]) {
        gdal('raster', 'viewshed', '--config', 'CPL_TMPDIR=/work', '--overwrite', ...mode, '/work/plain.asc', '/work/seen.tif');
        const seen = gdal('gdalinfo', '-stats', '/work/seen.tif');
        if (!seen.includes('Minimum=255.000, Maximum=255.000')) {
            console.error(`FAIL: gdal raster viewshed ${mode.join(' ')} does not see the whole plain:`, seen);
            process.exit(1);
        }
    }

    // The stub grants the network.
    const server = await startCurlProbeServer();
    try {
        const mean = (remoteRaster.sum / remoteRaster.side ** 2).toFixed(3);
        for (const [way, parts] of [['/vsicurl_streaming/', 0], ['/vsicurl/', 2]]) {
            const { stdout } = await promisify(execFile)('node', [
                join(pkgDir, 'dist/bin/gdalinfo.mjs'), '-stats', '--config', 'GDAL_PAM_ENABLED', 'NO', `${way}${server.url}/raster.tif`,
            ], { cwd: work, encoding: 'utf8', timeout: 60000 });
            if (!stdout.includes(`Mean=${mean}`) || server.rasterRanges() < parts) {
                console.error(`FAIL: ${way} read ${server.rasterRanges()} parts, and gdalinfo shows no Mean=${mean}:`, stdout);
                process.exit(1);
            }
        }
    } finally {
        await server.close();
    }
    console.log(`gdal-standalone-wasi: PASS (upstream-built CLI, GeoJSON -> GPKG, ${gpkg.length} B sqlite db; webp, expat, zstd, lerc, spatialite, geos, iconv; SQLite dialect; several threads asked for; command stub; /vsicurl_streaming/, /vsicurl/)`);
} finally {
    rmSync(work, { recursive: true, force: true });
}
