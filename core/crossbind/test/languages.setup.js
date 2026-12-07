import { vi } from 'vitest';

// Every test's project lists cpp and rust, as the copies the test imports: a test that imports their code or mocks a
// module of it holds those copies. A test that chooses its project's languages, as its state does, replaces them.
vi.mock('../src/utils/languages.js', async (importOriginal) => {
    const original = await importOriginal();
    const { default: cpp } = await import('../../../extensions/cpp/crossbind.extension.js');
    const { default: rust } = await import('../../../extensions/rust/src/language.js');
    const { default: checkedLanguage } = await import('../src/utils/checkedLanguage.js');
    const extensions = [{ name: 'cpp', language: cpp().language }, { name: 'rust', language: rust }]
        .map(({ name, language }, i) => ({ name, language: checkedLanguage(language, `extensions[${i}]`, name) }));
    original.useLanguages({ ext: { source: ['c', 'cpp', 'cxx', 'cc'] }, extensions, packageSources: [] });
    return { ...original };
});
