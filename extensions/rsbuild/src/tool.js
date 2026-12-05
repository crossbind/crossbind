import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';

// The config names Rsbuild looks for, one of which a project whose page Rsbuild builds with crossbind() has.
const CONFIGS = ['mjs', 'ts', 'js', 'cjs', 'mts', 'cts'].map((ext) => `rsbuild.config.${ext}`);
// The options `rsbuild build` takes, which an upload hands Rsbuild with the command line's others: a publisher takes none.
const BUILD_OPTIONS = ['base', 'config', 'configLoader', 'distPath', 'env', 'envDir', 'envMode', 'environment', 'logLevel', 'mode', 'root', 'sourceMap', 'watch'];

// What crossbind app runs: `rsbuild dev` for dev, on the port and host crossbind's own session opens the app on, which
// the server holds rather than moving on, and `rsbuild build` for a build, each with the command line's other options.
export default Object.freeze({
    owns: ({ project }) => CONFIGS.some((name) => fs.existsSync(path.join(project, name))),
    command(action, args, { binOf }) {
        const script = binOf('@rsbuild/core', 'rsbuild');
        if (!script) throw new Error("crossbind: crossbind app runs the project's Rsbuild, which the project does not have: add @rsbuild/core to it.");
        return { script, args: [action === 'build' ? 'build' : 'dev', ...args] };
    },
    options: BUILD_OPTIONS,
    devArgs: ({ port, host }) => ['--port', String(port), '--strict-port', ...(host ? ['--host', host] : [])],
    // The tool a preview names, and the folder its build writes the page into for --cloud.
    previews({ project }) {
        let version;
        try {
            ({ version } = createRequire(path.join(project, 'package.json'))('@rsbuild/core/package.json'));
        } catch {
            throw new Error("crossbind: crossbind app preview runs the project's Rsbuild, which the project does not have: add @rsbuild/core to it.");
        }
        return { name: `Rsbuild ${version}`, buildArgs: (dir) => ['--dist-path', dir] };
    },
});
