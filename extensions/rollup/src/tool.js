import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';

// The config names `rollup -c` and `rolldown -c` look for, each in the order it looks, one of which a project whose page
// Rollup or Rolldown builds with crossbind() has.
const configs = (name, exts) => exts.map((ext) => `${name}.config.${ext}`);
const ROLLUP_CONFIGS = configs('rollup', ['mjs', 'cjs', 'js', 'ts', 'mts', 'cts']);
const ROLLDOWN_CONFIGS = configs('rolldown', ['js', 'mjs', 'cjs', 'ts', 'mts', 'cts']);
// The options `rollup -c` and `rolldown -c` take, which an upload hands the tool with the command line's others: a
// publisher takes none.
const BUILD_OPTIONS = [
    'advancedChunks', 'assetFileNames', 'banner', 'charset', 'checks', 'chunkFileNames', 'cleanDir', 'codeSplitting', 'comments', 'compact', 'config',
    'configLoader', 'context', 'cwd', 'devtools', 'dir', 'dynamicImportInCjs', 'entryFileNames', 'environment', 'esModule', 'exports', 'extend',
    'external', 'externalImportAttributes', 'externalLiveBindings', 'failAfterWarnings', 'file', 'filterLogs', 'footer', 'forceExit', 'format',
    'freeze', 'generatedCode', 'globals', 'hashCharacters', 'hoistTransitiveImports', 'importAttributesKey', 'indent', 'inlineDynamicImports',
    'input', 'interop', 'intro', 'keepNames', 'legalComments', 'logLevel', 'makeAbsoluteExternalsRelative', 'maxParallelFileOps', 'minify',
    'minifyInternalExports', 'moduleTypes', 'name', 'noConflict', 'optimization', 'outro', 'paths', 'perf', 'platform', 'plugin', 'polyfillRequire',
    'postBanner', 'postFooter', 'preserveEntrySignatures', 'preserveModules', 'preserveModulesRoot', 'preserveSymlinks', 'reexportProtoFromExternal',
    'sanitizeFileName', 'shimMissingExports', 'silent', 'sourcemap', 'sourcemapBaseUrl', 'sourcemapDebugIds', 'sourcemapExcludeSources',
    'sourcemapFile', 'sourcemapFileNames', 'stdin', 'strict', 'strictDeprecations', 'strictExecutionOrder', 'systemNullSetters', 'topLevelVar',
    'transform', 'treeshake', 'tsconfig', 'validate', 'virtualDirname', 'waitForBundleInput', 'watch',
];

const firstOf = (project, names) => names.map((name) => path.join(project, name)).find((file) => fs.existsSync(file));

// The project's tool and its config: Rolldown for a rolldown.config, else Rollup.
function toolOf(project) {
    const config = firstOf(project, ROLLDOWN_CONFIGS);
    return config ? { name: 'Rolldown', packageName: 'rolldown', config } : { name: 'Rollup', packageName: 'rollup', config: firstOf(project, ROLLUP_CONFIGS) };
}

// What crossbind app runs: `rollup -c` or `rolldown -c` for a build, with the command line's other options. Neither has
// a dev server, so crossbind app dev serves the page itself, which the tool's own watch rebuilds (watch.js).
export default Object.freeze({
    owns: ({ project }) => Boolean(toolOf(project).config),
    command(action, args, { project, binOf }) {
        const { name, packageName } = toolOf(project);
        if (action !== 'build') throw new Error(`crossbind: ${name} has no dev server to open the app on: build the app with crossbind app build.`);
        const script = binOf(packageName, packageName);
        if (!script) throw new Error(`crossbind: crossbind app runs the project's ${name}, which the project does not have: add ${packageName} to it.`);
        return { script, args: ['-c', ...args] };
    },
    options: BUILD_OPTIONS,
    watch: ({ project }) => ({ script: path.join(import.meta.dirname, 'watch.js'), args: [toolOf(project).config] }),
    // The tool a preview names.
    previews({ project }) {
        const { name, packageName } = toolOf(project);
        let version;
        try {
            ({ version } = createRequire(path.join(project, 'package.json'))(`${packageName}/package.json`));
        } catch {
            throw new Error(`crossbind: crossbind app preview runs the project's ${name}, which the project does not have: add ${packageName} to it.`);
        }
        return { name: `${name} ${version}` };
    },
});
