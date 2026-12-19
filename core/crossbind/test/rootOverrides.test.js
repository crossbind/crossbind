import fs from 'node:fs';
import {
    afterEach, beforeEach, describe, expect, test, vi,
} from 'vitest';
import logger from '../src/utils/logger.js';
import rootOverrides from '../src/utils/rootOverrides.js';
import { makeRoot, writeFiles } from './libraryTree.js';

let root;
beforeEach(() => {
    root = makeRoot();
    vi.spyOn(logger, 'info').mockImplementation(() => {});
});
afterEach(() => {
    vi.restoreAllMocks();
    fs.rmSync(root, { recursive: true, force: true });
});

const said = () => logger.info.mock.calls.map(([line]) => line);
const params = () => ['-DENABLE_TIFF=OFF'];

describe('rootOverrides', () => {
    test("reads overrides and without from crossbind.config.js as the dependencies' build reads them", () => {
        const overrides = rootOverrides({ overrides: { proj: { getBuildParams: params }, gdal: { prebuilt: false } }, without: ['Lerc'] }, { configDir: root });
        expect(overrides).toEqual({ proj: { getBuildParams: params }, gdal: { prebuilt: false }, Lerc: { exclude: true } });
    });

    test('gives nothing where the config changes no dependency', () => {
        expect(rootOverrides({}, { configDir: root })).toBeNull();
    });

    test('stops on a crossbind.overrides.js left in the project, naming where its entries go', () => {
        writeFiles(root, { 'crossbind.overrides.js': 'export default {};\n' });
        expect(() => rootOverrides({}, { configDir: root })).toThrow(
            'crossbind: crossbind.overrides.js is no longer read: move what it holds into crossbind.config.js, as overrides: { <name>: {...} } and without: [<name>].',
        );
    });

    test('stops on overrides that are no object of objects, and on without that is no list of names', () => {
        expect(() => rootOverrides({ overrides: { proj: true } }, { configDir: root }))
            .toThrow('overrides.proj must be an object. To build from source, use { prebuilt: false }.');
        expect(() => rootOverrides({ overrides: [] }, { configDir: root }))
            .toThrow('overrides must be an object. For example, use overrides: { proj: { prebuilt: false } }.');
        expect(() => rootOverrides({ without: 'Lerc' }, { configDir: root }))
            .toThrow('crossbind: without in crossbind.config.js is no list of the names of libraries and extensions to leave out, as without: [\'Lerc\'] is.');
    });

    test("says in a library's own build that a dependency is built otherwise than its recipe says", () => {
        rootOverrides({ overrides: { z: { prebuilt: false } } }, { configDir: root, isLibrary: true });
        expect(said()).toEqual(["crossbind: z is built otherwise than its recipe says, in crossbind.config.js's overrides; this build is local: publishing stops on it."]);
    });

    test("stops a library's build that npm runs before publishing where it changes a dependency", () => {
        for (const event of ['prepublishOnly', 'prepack']) {
            expect(() => rootOverrides({ without: ['Lerc'] }, { configDir: root, isLibrary: true, event })).toThrow(
                "crossbind: Lerc is built otherwise than its recipe says, in crossbind.config.js's without: a library published so would link a dependency its users do not get. Remove it before publishing, or change the dependency's recipe.",
            );
        }
        expect(rootOverrides({}, { configDir: root, isLibrary: true, event: 'prepublishOnly' })).toBeNull();
    });
});
