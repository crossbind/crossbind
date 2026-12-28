// node e2e/platform-apple/cli.mjs [watchos tvos visionos]
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import config from './project/crossbind.config.mjs';
import { run, sdkTarget, selectSDKs, verifyMachine } from './probe.mjs';

const cwd = join(import.meta.dirname, 'project');
const pkg = new URL(import.meta.resolve('crossbind/package.json'));
const cli = fileURLToPath(new URL(JSON.parse(readFileSync(pkg, 'utf8')).bin.crossbind, pkg));
const platforms = selectSDKs(process.argv.slice(2), config.platforms);
const schemes = { watchos: 'WatchProbe', tvos: 'TVProbe', visionos: 'VisionProbe' };

// Keep Xcode jobs sequential, and check the products copied by the CLI, not DerivedData.
for (const platform of platforms) {
    const args = [cli, 'build', '-o', 'swiftui', '-p', platform];
    execFileSync(process.execPath, args, { cwd, stdio: 'inherit' });
    const repeated = execFileSync(process.execPath, args, { cwd, encoding: 'utf8' });
    assert.doesNotMatch(repeated, /Verified (unsigned|simulator)/, 'Crossbind rebuilt an unchanged Apple app.');
    const { machines } = config.extensions.find(item => item.name === platform).platform;
    for (const [arch, { sdk }] of Object.entries(machines)) {
        const directory = join(cwd, 'dist', platform, arch);
        const target = sdkTarget(sdk, 'arm64');
        const archive = join(directory, 'lib' + sdk + '-arm64.a');
        const binary = join(directory, schemes[platform] + '.app', schemes[platform]);
        verifyMachine(archive, target, 2);
        assert.equal(verifyMachine(binary, target).includes('LC_CODE_SIGNATURE'), arch === 'simulator');
        for (const file of [archive, binary]) {
            const symbols = run('nm', '-U', file);
            assert.match(symbols, /\b[Tt] _crossbind_probe$/m);
            assert.match(symbols, /\b[Tt] _crossbind_rust_probe$/m);
        }
        console.log('Verified CLI output and cache', platform, arch);
    }
}
