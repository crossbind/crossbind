import fs from 'node:fs';
import path from 'node:path';

// The config names `rollup -c` looks for, one of which a project whose page Rollup builds with crossbind() has.
const CONFIGS = ['mjs', 'cjs', 'js', 'ts', 'mts', 'cts'].map((ext) => `rollup.config.${ext}`);
// The options `rollup -c` takes, which an upload hands Rollup with the command line's others: a publisher takes none.
const BUILD_OPTIONS = [
    'assetFileNames', 'banner', 'chunkFileNames', 'compact', 'config', 'context', 'dir', 'dynamicImportInCjs', 'entryFileNames', 'environment',
    'esModule', 'exports', 'extend', 'external', 'externalImportAttributes', 'externalLiveBindings', 'failAfterWarnings', 'file', 'filterLogs',
    'footer', 'forceExit', 'format', 'freeze', 'generatedCode', 'globals', 'hashCharacters', 'hoistTransitiveImports', 'importAttributesKey',
    'indent', 'inlineDynamicImports', 'input', 'interop', 'intro', 'logLevel', 'makeAbsoluteExternalsRelative', 'maxParallelFileOps',
    'minifyInternalExports', 'name', 'noConflict', 'outro', 'perf', 'plugin', 'preserveEntrySignatures', 'preserveModules', 'preserveModulesRoot',
    'preserveSymlinks', 'reexportProtoFromExternal', 'sanitizeFileName', 'shimMissingExports', 'silent', 'sourcemap', 'sourcemapBaseUrl',
    'sourcemapDebugIds', 'sourcemapExcludeSources', 'sourcemapFile', 'sourcemapFileNames', 'stdin', 'strict', 'strictDeprecations',
    'systemNullSetters', 'treeshake', 'validate', 'waitForBundleInput', 'watch',
];

const configOf = (project) => CONFIGS.map((name) => path.join(project, name)).find((file) => fs.existsSync(file));

// What crossbind app runs: `rollup -c` for a build, with the command line's other options. Rollup has no dev server, so
// crossbind app dev serves the page itself, which Rollup's own watch rebuilds (watch.js).
export default Object.freeze({
    owns: ({ project }) => Boolean(configOf(project)),
    command(action, args, { binOf }) {
        if (action !== 'build') throw new Error('crossbind: Rollup has no dev server to open the app on: build the app with crossbind app build.');
        const script = binOf('rollup', 'rollup');
        if (!script) throw new Error("crossbind: crossbind app runs the project's Rollup, which the project does not have: add rollup to it.");
        return { script, args: ['-c', ...args] };
    },
    options: BUILD_OPTIONS,
    watch: ({ project }) => ({ script: path.join(import.meta.dirname, 'watch.js'), args: [configOf(project)] }),
});
