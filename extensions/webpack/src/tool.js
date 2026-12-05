import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';

// The config names Rspack's CLI and webpack's look for, one of which a project whose page either builds with crossbind()
// has.
const configs = (name) => ['js', 'mjs', 'cjs', 'ts', 'mts', 'cts'].map((ext) => `${name}.config.${ext}`);
const RSPACK_CONFIGS = configs('rspack');
const WEBPACK_CONFIGS = configs('webpack');
// The options `rspack build` and `webpack build` take, which an upload hands the CLI with the command line's others: a
// publisher takes none.
const BUILD_OPTIONS = [
    'analyze', 'color', 'config', 'configLoader', 'configName', 'configNodeEnv', 'devtool', 'disableInterpret', 'entry', 'env', 'extends',
    'failOnWarnings', 'json', 'merge', 'mode', 'name', 'nodeEnv', 'outputPath', 'progress', 'stats', 'target', 'watch', 'watchOptionsStdin',
];

const has = (project, names) => names.some((name) => fs.existsSync(path.join(project, name)));

// The CLI of the project's config, Rspack's for an rspack.config, else webpack's.
function cliOf({ project, binOf }) {
    const [tool, packageName, command, devServer] = has(project, RSPACK_CONFIGS)
        ? ['Rspack', '@rspack/cli', 'rspack', '@rspack/dev-server'] : ['webpack', 'webpack-cli', 'webpack-cli', 'webpack-dev-server'];
    const script = binOf(packageName, command);
    if (!script) {
        throw new Error(`crossbind: crossbind app runs the project's ${tool} with ${packageName}, which the project does not have: add it, with ${devServer} for crossbind app dev.`);
    }
    return script;
}

// The tool a preview names, Rspack or webpack by the version of its core the project has, and the folder its build
// writes the page into for --cloud.
function previews({ project }) {
    const [name, packageName] = has(project, RSPACK_CONFIGS) ? ['Rspack', '@rspack/core'] : ['webpack', 'webpack'];
    let version;
    try {
        ({ version } = createRequire(path.join(project, 'package.json'))(`${packageName}/package.json`));
    } catch {
        throw new Error(`crossbind: crossbind app preview runs the project's ${name}, which the project does not have: add ${packageName} to it.`);
    }
    return { name: `${name} ${version}`, buildArgs: (dir) => ['--output-path', dir] };
}

// What crossbind app runs: the CLI's `serve` for dev, on the port and host crossbind's own session opens the app on, and
// its `build` for a build, each with the command line's other options. The dev server builds for development, which
// webpack's serve does only where the config says so, unless the command line names another mode, which comes later.
export default Object.freeze({
    owns: ({ project }) => has(project, RSPACK_CONFIGS) || has(project, WEBPACK_CONFIGS),
    command: (action, args, context) => ({ script: cliOf(context), args: action === 'build' ? ['build', ...args] : ['serve', '--mode', 'development', ...args] }),
    options: BUILD_OPTIONS,
    devArgs: ({ port, host }) => ['--port', String(port), ...(host ? ['--host', host] : [])],
    previews,
});
