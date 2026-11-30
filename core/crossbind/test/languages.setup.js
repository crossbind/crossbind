import { vi } from 'vitest';

// The core loads its own extensions with require, past vitest, so a test that imports Rust's code or mocks a module of
// it would hold another copy than the core's. The languages a test's core asks are the copy the test imports.
vi.mock('../src/utils/crossbindExtensions.js', async (importOriginal) => {
    const original = await importOriginal();
    const { default: rust } = await import('../../../extensions/rust/src/language.js');
    return { ...original, languagesOfCrossbind: () => [rust] };
});
