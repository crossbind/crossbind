import fs from 'node:fs';
import upath from 'upath';
import { describe, expect, test } from 'vitest';

const DIR = upath.join(import.meta.dirname, '..', '..', '..', 'extensions', 'cpp', 'src');
// cpp's version and Node floor, which the hint to install the bridge tools names.
const PACKAGE = '../package.json';
const RELATIVE = /(?:from |import\(|require\()'(\.[^']*)'/g;

describe("C and C++'s front end", () => {
    test('reaches the core through its services alone', () => {
        const outside = fs.readdirSync(DIR).flatMap((file) => [...fs.readFileSync(upath.join(DIR, file), 'utf8').matchAll(RELATIVE)]
            .map(([, specifier]) => specifier)
            .filter((specifier) => !specifier.startsWith('./') && specifier !== PACKAGE)
            .map((specifier) => `${file}: ${specifier}`));

        expect(outside).toEqual([]);
    });
});
