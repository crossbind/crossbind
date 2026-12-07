import {
    afterEach, beforeEach, describe, expect, test, vi,
} from 'vitest';
import logger from '../src/utils/logger.js';
import combineDeclarations, { declaredOptions } from '../src/utils/sourceDeclarations.js';

beforeEach(() => {
    vi.spyOn(logger, 'info').mockImplementation(() => {});
});
afterEach(() => {
    vi.restoreAllMocks();
});

const said = () => logger.info.mock.calls.map(([line]) => line);
const node = (name, packages, { isRoot = false, via = 'crossbind.config.js', combine } = {}) => ({
    descriptor: {
        name, contract: 11, ...(packages ? { packages } : {}), ...(combine ? { combine } : {}),
    },
    isRoot,
    via,
});
const resolvedOf = (nodes) => [...new Map(nodes.map(({ descriptor }) => [descriptor.name, descriptor])).values()];
const combined = (nodes) => combineDeclarations(nodes, resolvedOf(nodes));
const WAY = "Declare zlib in crossbind.config.js's conan({ … }) with what to build.";

describe('combineDeclarations', () => {
    test('gives each extension the packages its declarers declare, in the order the graph reaches them', () => {
        const nodes = [
            node('conan', { zlib: '1.3.2' }, { isRoot: true }),
            node('cargo', { uuid: { version: '1', features: ['v4'] } }, { isRoot: true }),
            node('vite'),
            node('conan', { sqlite3: { version: '3.53.4', options: { enable_fts5: true } } }, { via: 'ziplib' }),
        ];
        expect(combined(nodes)).toEqual({
            conan: { zlib: '1.3.2', sqlite3: { version: '3.53.4', options: { enable_fts5: true } } },
            cargo: { uuid: { version: '1', features: ['v4'] } },
        });
        expect(said()).toEqual([]);
    });

    test('takes one of equal declarations without a word', () => {
        const nodes = [node('conan', { zlib: '1.3.2' }, { via: 'a' }), node('conan', { zlib: '1.3.2' }, { via: 'b' })];
        expect(combined(nodes)).toEqual({ conan: { zlib: '1.3.2' } });
        expect(said()).toEqual([]);
    });

    test("takes the root's declaration where the extension combines none, saying what the others declared", () => {
        const nodes = [node('conan', { zlib: '1.3.1' }, { via: 'ziplib' }), node('conan', { zlib: '1.3.2' }, { isRoot: true })];
        expect(combined(nodes)).toEqual({ conan: { zlib: '1.3.2' } });
        expect(said()).toEqual(['crossbind: conan: zlib: 1.3.1 (ziplib) and 1.3.2 (crossbind.config.js); 1.3.2 used.']);
    });

    test('stops on brought declarations that differ where the extension combines none, naming them and the way out', () => {
        const nodes = [node('conan', { zlib: '1.3.1' }, { via: 'a' }), node('conan', { zlib: '1.3.2' }, { via: 'b' })];
        expect(() => combined(nodes)).toThrow(`crossbind: conan: zlib: 1.3.1 (a) and 1.3.2 (b), which conan does not combine. ${WAY}`);
    });

    test("lets the extension combine what its declarers declare, as its descriptor's combine does, saying what it chose", () => {
        const combine = vi.fn((pkg, declarations) => declarations.map(({ spec }) => spec).sort().at(-1));
        const nodes = [
            node('conan', { zlib: '1.3.1' }, { via: 'a', combine }),
            node('conan', { zlib: '1.3.2' }, { via: 'b', combine }),
            node('conan', { zlib: '1.3.2' }, { via: 'c', combine }),
        ];
        expect(combined(nodes)).toEqual({ conan: { zlib: '1.3.2' } });
        expect(combine).toHaveBeenCalledWith('zlib', [
            { spec: '1.3.1', via: 'a', isRoot: false },
            { spec: '1.3.2', via: 'b', isRoot: false },
            { spec: '1.3.2', via: 'c', isRoot: false },
        ]);
        expect(said()).toEqual(['crossbind: conan: zlib: 1.3.1 (a), 1.3.2 (b) and 1.3.2 (c); 1.3.2 used.']);
    });

    test("names the extension, the package and its declarers where the extension's combine refuses", () => {
        const combine = () => {
            throw new Error('their options differ');
        };
        const nodes = [
            node('conan', { zlib: '1.3.1' }, { via: 'a', combine }),
            node('conan', { zlib: { version: '1.3.1', options: { shared: true } } }, { via: 'b', combine }),
        ];
        expect(() => combined(nodes)).toThrow(`crossbind: conan: zlib: 1.3.1 (a) and {"version":"1.3.1","options":{"shared":true}} (b): their options differ. ${WAY}`);
    });
});

describe('declaredOptions', () => {
    test("gives each declarer's folder with forward slashes, as a Windows path's comes", () => {
        const nodes = [{ descriptor: { name: 'acme', contract: 12, options: { level: 2 } }, via: 'crossbind.config.js', isRoot: true, fromDir: 'C:\\Users\\app' }];
        expect(declaredOptions(nodes)).toEqual({ acme: [{ via: 'crossbind.config.js', isRoot: true, dir: 'C:/Users/app', options: { level: 2 } }] });
    });
});
