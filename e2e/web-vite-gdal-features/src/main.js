import { initNative, GeoParquet } from './native/geoparquet.h';
import { Grid } from './native/grid.h';
import { H5Fopen, H5Fclose, H5F_ACC_RDONLY } from '@crossbind/extension-hdf5/H5Fpublic.h';
import { H5LTread_dataset_int } from '@crossbind/extension-hdf5/H5LTpublic.h';

const CODECS = ['NONE', 'SNAPPY', 'GZIP', 'ZSTD', 'BROTLI', 'LZ4_RAW'];

async function show(id, answer) {
    const element = document.getElementById(id);
    try {
        element.textContent = await answer();
    } catch (e) {
        element.textContent = `ERROR ${e?.message ?? e}`;
    }
}

const m = await initNative();
const fetchBytes = async (url) => (await fetch(url)).arrayBuffer();
const firstHalf = (bytes) => bytes.slice(0, bytes.byteLength / 2);
const parquet = await fetchBytes('/countries.parquet');
const h5 = await fetchBytes('/grid.h5');
// Parquet says where its columns are at the file's end, and HDF5 says at its start how long the file is.
const [countries, cut, grid, cutGrid] = await m.autoMountFiles([
    new File([parquet], 'countries.parquet'),
    new File([firstHalf(parquet)], 'cut.parquet'),
    new File([h5], 'grid.h5'),
    new File([firstHalf(h5)], 'cut.h5'),
]);

await show('read', () => GeoParquet.read(countries));
await show('written', async () => {
    const original = await GeoParquet.read(countries);
    const lines = [];
    for (const codec of CODECS) {
        const copy = await GeoParquet.copy(countries, `/vsimem/${codec}.parquet`, codec);
        lines.push(`${codec} ${copy === original ? 'same' : copy}`);
    }
    return lines.join(', ');
});
await show('broken', () => GeoParquet.read(cut));

await show('grid', () => Grid.read(grid));
await show('direct', async () => {
    const count = 64 * 96;
    const values = await m.allocBuffer(count * 4);
    const file = await H5Fopen(grid, await H5F_ACC_RDONLY, 0);
    const result = await H5LTread_dataset_int(file, 'grid', values);
    await H5Fclose(file);
    const read = new Int32Array(Uint8Array.from(await m.readBuffer(values, count * 4)).buffer);
    return `${result}: ${read.filter((value, at) => value !== (Math.floor(at / 96) * 7 + (at % 96) * 3) % 251).length} wrong of ${read.length}`;
});
await show('brokenGrid', () => Grid.read(cutGrid));
