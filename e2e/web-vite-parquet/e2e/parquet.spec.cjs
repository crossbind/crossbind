// @ts-check
const { test, expect } = require('@playwright/test');

// public/countries.parquet is GeoParquet's own example, written by another Arrow: github.com/opengeospatial/geoparquet,
// examples/example.parquet. The values are those of the CSV beside it there; its system, OGC:CRS84, GDAL calls EPSG:4326.
const COUNTRIES = '4326; Fiji 889953 1.640; Tanzania 58005463 76.302; W. Sahara 603253 8.604; Canada 37589262 1712.995; United States of America 328239523 1122.282';

test.beforeEach(({ page }) => page.goto('/'));

test('GDAL reads a GeoParquet file in the browser', async ({ page }) => {
    await expect(page.locator('#read')).toHaveText(COUNTRIES);
});

test('GDAL writes what it read with every compression, and reads the same back', async ({ page }) => {
    await expect(page.locator('#written')).toHaveText('NONE same, SNAPPY same, GZIP same, ZSTD same, BROTLI same, LZ4_RAW same');
});

test('half a file is an error', async ({ page }) => {
    await expect(page.locator('#broken')).toHaveText(/^ERROR /);
});
