import { vi } from 'vitest';

// Every test's project lists rust, as the copy the test imports: a test that imports Rust's code or mocks a module of it
// holds that copy. A test that chooses its project's languages, as its state does, replaces them.
vi.mock('../src/utils/languages.js', async (importOriginal) => {
    const original = await importOriginal();
    const { default: rust } = await import('../../../extensions/rust/src/language.js');
    original.useLanguages({ ext: { header: [], source: [], module: [] }, extensions: [{ name: 'rust', language: rust }], packageSources: [] });
    return { ...original };
});
