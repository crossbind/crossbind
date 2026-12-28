export default {
    slug: 'config/crossbind-build',
    title: 'Library recipes',
    description: 'Describe how to build a library under library.recipe in the extension descriptor.',
    lede: 'Describe how to build a library under `library.recipe` in the extension descriptor. Its paths start at the package root.',
    blocks: [
        { type: 'h2', id: 'shape', text: 'A local CMake library' },
        { type: 'code', file: 'index.js', code: 'import { cmake } from \'crossbind/kit\'\n\nexport default () => ({\n    name: \'tiny\', contract: 13, root: import.meta.dirname,\n    library: { prebuilt: false, recipe: { source: \'.\', build: cmake } },\n})' },
        { type: 'h2', id: 'source', text: 'Source trees' },
        {
            type: 'entries',
            items: [
                { name: '`source`', text: 'A local directory or a download URL. A function can choose a source for a version or platform.' },
                { name: '`sha256`', text: 'Required for a download. Pin the source version and verify the digest when updating it.' },
            ],
        },
        { type: 'p', text: 'A local copy skips `.git`, `node_modules`, `.crossbind`, a `dist` next to a package.json, build, cache and output folders, the library’s own `outDir` and separate projects inside the package. A nested project has its own package.json and crossbind config. This also applies when the package is a subfolder of the source.' },
        { type: 'h2', id: 'changing-the-source', text: 'Prepare a copy' },
        {
            type: 'entries',
            items: [
                { name: '`patches`', text: 'Patch files applied to the prepared source.' },
                { name: '`edits`', text: 'Text changes, each with `files`, `find` and a string `replace`.' },
                { name: '`copyToSource`', text: 'Map files from the package to paths inside the prepared source.' },
                { name: '`copyToPackage`', text: 'Map files to destinations in the package.' },
            ],
        },
        { type: 'h2', id: 'build-system', text: 'Build the archive' },
        {
            type: 'entries',
            items: [
                { name: '`args`', text: 'Arguments for the build system. A function can inspect the platform and the paths in `deps`.' },
                { name: '`buildEnv`', text: 'Environment for the build tools.' },
                { name: '`build`', text: 'Use `cmake`, `configure` or `make` from `crossbind/kit`, or supply your own build function.' },
            ],
        },
        { type: 'h2', id: 'tools-and-vendored-copies', text: 'Tools' },
        { type: 'p', text: 'The kit also provides `download`, `cacheDir`, `withLock`, `withLockSync`, `findFiles`, `writeIfChanged`, `copySource`, `joinPrograms`, `iconIco` and `iconPng`.' },
        {
            type: 'p',
            text: 'For page outputs, import `localPage` from `crossbind/kit`. Set `name` and `files`. Supply a `source` directory or let the project build the page. Use `prepare(directory, context)` to edit the staged copy.',
        },
        {
            type: 'p',
            text: '`checkFiles(page, files)` rejects duplicate paths and symbolic links. `copyPage(page, directory, files)` checks and copies the listed files into a new or empty directory. `await embedWasm(file, bytes)` replaces one `/* crossbind.wasm */` marker with the validated Wasm bytes as a list of decimal numbers.',
        },
        {
            type: 'p',
            text: '`checkProgram(source, { target, machine, loader })` checks an ELF64 executable from a file path or a `Buffer`. Optional settings include `abi`, `libraries` and `allowStatic`.',
        },
        { type: 'h2', id: 'configure-step', text: 'Configuration' },
        { type: 'p', text: 'Use `args` for project-specific configuration flags. Resolve dependency paths from `deps`, including packages supplied by package sources.' },
        { type: 'h2', id: 'lifecycle', text: 'Reuse' },
        { type: 'p', text: 'Several targets may share one prepared tree. Changes to source or edits create a new tree. Once no target uses the old tree, the build can discard it.' },
        { type: 'h2', id: 'how-the-cli-uses-these-hooks', text: 'Consumer builds' },
        { type: 'p', text: '[Override a recipe](/reference/config/overrides/#dependencies) to try a patch before publishing a new version.' },
    ],
};
