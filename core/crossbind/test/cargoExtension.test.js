import { describe, test, expect } from 'vitest';
import cargo from '../../../extensions/cargo/crossbind.extension.js';

describe('cargo({ … })', () => {
    test('declares the crates its call names to cargo, each a version or one with its features', () => {
        const crates = { uuid: { version: '1', features: ['v4'] }, geo: { version: '0.29', defaultFeatures: false }, wkt: '0.11' };

        expect(cargo(crates)).toMatchObject({ name: 'cargo', contract: 10, packages: crates });
        expect(cargo().packages).toBeUndefined();
    });

    test('refuses what is no object of crates', () => {
        for (const crates of [['uuid'], 'uuid', null, 1]) {
            expect(() => cargo(crates), JSON.stringify(crates)).toThrow("crossbind: cargo({ … }) takes an object of crates, as cargo({ uuid: '1' }) does.");
        }
        expect(() => cargo({ 'u uid': '1' })).toThrow("crossbind: cargo({ … }): 'u uid' is no crate name, of letters, digits, _ and -.");
    });

    // A number would lose a trailing zero, 0.10 becoming 0.1; a quote would end the version Cargo.toml holds it in.
    test('refuses a version that is no requirement as text', () => {
        for (const spec of [1, 0.10, null, ['1'], { features: ['v4'] }, '', '1"\n[patch]']) {
            expect(() => cargo({ uuid: spec }), JSON.stringify(spec))
                .toThrow("crossbind: cargo({ … }): uuid needs a version as text, such as '1' or '0.10', or { version: '1', features: ['v4'] }.");
        }
    });

    test('refuses a key, feature or default-features Cargo.toml would not take here', () => {
        expect(() => cargo({ uuid: { version: '1', feature: ['v4'] } })).toThrow("crossbind: cargo({ … }): uuid takes version, features and defaultFeatures, not 'feature'.");
        for (const features of ['v4', ['v4', 4], ['v 4']]) {
            expect(() => cargo({ uuid: { version: '1', features } }), JSON.stringify(features))
                .toThrow("crossbind: cargo({ … }): uuid's features must be a list of feature names, such as ['v4'].");
        }
        expect(() => cargo({ uuid: { version: '1', defaultFeatures: 'no' } })).toThrow("crossbind: cargo({ … }): uuid's defaultFeatures must be true or false.");
    });
});

describe('one crate the graph declares more than once', () => {
    const { combine } = cargo();
    const declared = (...specs) => specs.map((spec, i) => ({ spec, via: `d${i}`, isRoot: false }));

    test('is the highest of versions one caret meets, with every feature asked for', () => {
        expect(combine('uuid', declared('1', { version: '1.10', features: ['v4'] }, { version: '1.2', features: ['serde', 'v4'] })))
            .toEqual({ version: '1.10', features: ['v4', 'serde'] });
        expect(combine('geo', declared('0.29.1', '0.29'))).toBe('0.29.1');
    });

    test('keeps default features where any declarer keeps them, as Cargo does', () => {
        expect(combine('geo', declared({ version: '0.29', defaultFeatures: false }, '0.29.2'))).toBe('0.29.2');
        expect(combine('geo', declared({ version: '0.29', defaultFeatures: false }, { version: '0.29.2', defaultFeatures: false })))
            .toEqual({ version: '0.29.2', defaultFeatures: false });
    });

    test("is the root's version, with every feature asked for", () => {
        const declarations = [...declared({ version: '1', features: ['v4'] }), { spec: '2', via: 'crossbind.config.js', isRoot: true }];

        expect(combine('uuid', declarations)).toEqual({ version: '2', features: ['v4'] });
    });

    test('is refused where no version meets every declaration, or one is no plain version', () => {
        expect(() => combine('uuid', declared('1', '2'))).toThrow('1 and 2 meet no common version');
        expect(() => combine('geo', declared('0.10', '0.11'))).toThrow('0.10 and 0.11 meet no common version');
        expect(() => combine('semver', declared('0.0.3', '0.0.4'))).toThrow('0.0.3 and 0.0.4 meet no common version');
        expect(() => combine('geo', declared('>=0.10', '0.11'))).toThrow('>=0.10 is no version to take the highest of, as 0.29 is');
    });
});
