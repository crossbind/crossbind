import { describe, test, expect, vi, afterEach } from 'vitest';
import fs from 'node:fs';
import upath from 'upath';

const load = async () => {
    vi.resetModules();
    return import('../../../extensions/rust/src/resolveEmbindRust.js');
};

afterEach(() => {
    vi.restoreAllMocks();
});

describe('resolveEmbindRustRoot', () => {
    test("finds embind-rs in the rust extension's own folder, which ships its crate", async () => {
        const { default: resolveEmbindRustRoot } = await load();

        const root = upath.toUnix(resolveEmbindRustRoot());

        expect(root.endsWith('extensions/rust')).toBe(true);
        expect(fs.existsSync(`${root}/crate/Cargo.toml`)).toBe(true);
    });
});

describe('embindRustVersion', () => {
    test("reads the version off the rust extension's package", async () => {
        const { embindRustVersion } = await load();

        expect(embindRustVersion()).toMatch(/^\d+\.\d+\.\d+/);
    });

    test('reports unknown instead of throwing when the package cannot be read', async () => {
        const { embindRustVersion } = await load();
        vi.spyOn(fs, 'readFileSync').mockImplementation(() => { throw new Error('gone'); });

        expect(embindRustVersion()).toBe('unknown');
    });
});
