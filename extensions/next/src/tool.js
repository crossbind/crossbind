import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';

// The config names Next looks for, one of which a project whose page Next builds with crossbind(config) has.
const CONFIGS = ['js', 'mjs', 'ts', 'mts', 'cjs', 'cts'].map((ext) => `next.config.${ext}`);
// The options `next build` takes, which an upload hands Next with the command line's others: a publisher takes none.
const BUILD_OPTIONS = [
    'analyze', 'debug', 'debugBuildPaths', 'debugPrerender', 'experimentalAppOnly', 'experimentalBuildMode', 'experimentalCpuProf',
    'experimentalDebugMemoryUsage', 'experimentalNextConfigStripTypes', 'experimentalUploadTrace', 'internalTrace', 'mangling', 'profile',
    'turbo', 'turbopack', 'webpack',
];

// What crossbind app runs: `next dev` for dev, on the port and host crossbind's own session opens the app on, and
// `next build` for a build, each with the command line's other options. next build exports the page into out/ after
// its last hook, and empties out/ at every build, so the page goes into the apps once the build has ended, the apps in
// dist/.
export default Object.freeze({
    owns: ({ project }) => CONFIGS.some((name) => fs.existsSync(path.join(project, name))),
    command(action, args, { binOf }) {
        const script = binOf('next', 'next');
        if (!script) throw new Error("crossbind: crossbind app runs the project's Next.js, which the project does not have: add next to it.");
        return { script, args: [action === 'build' ? 'build' : 'dev', ...args] };
    },
    options: BUILD_OPTIONS,
    devArgs: ({ port, host }) => ['--port', String(port), ...(host ? ['--hostname', host] : [])],
    page: () => ({ dir: 'out', apps: 'dist' }),
    // The tool a preview names.
    previews({ project }) {
        let version;
        try {
            ({ version } = createRequire(path.join(project, 'package.json'))('next/package.json'));
        } catch {
            throw new Error("crossbind: crossbind app preview runs the project's Next.js, which the project does not have: add next to it.");
        }
        return { name: `Next.js ${version}` };
    },
});
