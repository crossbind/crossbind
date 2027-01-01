import { initNative, GeoParquet } from './native/geoparquet.h';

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
const response = await fetch('/countries.parquet');
const bytes = await response.arrayBuffer();
// The file says where its columns are at its end, so without one it is no Parquet file.
const [countries, cut] = await m.autoMountFiles([
    new File([bytes], 'countries.parquet'),
    new File([bytes.slice(0, bytes.byteLength / 2)], 'cut.parquet'),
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
