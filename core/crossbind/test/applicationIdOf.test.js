import fs from 'node:fs';
import os from 'node:os';
import upath from 'upath';
import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import applicationIdOf from '../../../extensions/app/src/utils/applicationIdOf.js';

// aapt2 made it of a manifest whose package is com.example.demo.
const demo = upath.join(import.meta.dirname, 'demo.apk');

let dir;
beforeEach(() => {
    dir = upath.normalize(fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-apk-')));
});
afterEach(() => fs.rmSync(dir, { recursive: true, force: true }));

describe("an APK's app id", () => {
    test('is the one the APK itself holds, wherever the file lies', () => {
        const apk = upath.join(dir, 'moved.apk');
        fs.copyFileSync(demo, apk);

        expect(applicationIdOf(apk)).toBe('com.example.demo');
    });

    test("is not the one of another build's metadata beside it", () => {
        const apk = upath.join(dir, 'moved.apk');
        fs.copyFileSync(demo, apk);
        fs.writeFileSync(upath.join(dir, 'output-metadata.json'), JSON.stringify({ applicationId: 'com.example.other' }));

        expect(applicationIdOf(apk)).toBe('com.example.demo');
    });

    test.each([
        ['an empty file', () => Buffer.alloc(0)],
        ['a file of another kind', () => Buffer.from('no zip at all')],
        ['a zip without a manifest', (apk) => Buffer.from(apk.toString('latin1').replaceAll('AndroidManifest.xml', 'AndroidManifest.txt'), 'latin1')],
        ['a download that broke off', (apk) => apk.subarray(0, 400)],
        ['one whose start was lost', (apk) => apk.subarray(300)],
    ])('is refused of %s, by the name of the file', (_, broken) => {
        const apk = upath.join(dir, 'broken.apk');
        fs.writeFileSync(apk, broken(fs.readFileSync(demo)));

        expect(() => applicationIdOf(apk)).toThrow(`crossbind: ${apk} gives no app id`);
    });
});
