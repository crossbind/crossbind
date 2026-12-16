import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { state } from './crossbind.js';
import { moduleFile } from '../src/modules.js';

// Select one machine even when the app normally builds more than one. In particular, never recurse into the app.
export default function buildModule(platform, arch, configuration) {
    if (!arch) throw new Error(`crossbind: unsupported ${platform} architecture.`);
    const buildType = configuration.toLowerCase() === 'release' ? 'release' : 'debug';
    const { paths } = state.config;
    execFileSync(process.execPath, [path.join(paths.cli, 'cli.js'), 'build', '-o', 'react-native-module',
        '-p', platform, '-a', arch, '-b', buildType], { cwd: paths.project, stdio: 'inherit' });
    return path.join(paths.output, moduleFile({ platform, arch, buildType }));
}
