// node e2e/platform-harmony/run.mjs [--ohos] [--doctor]
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import config from './crossbind.config.mjs';

const args = process.argv.slice(2);
if (args.some(arg => !['--ohos', '--doctor'].includes(arg)) || new Set(args).size !== args.length) {
    console.error('Usage: node e2e/platform-harmony/run.mjs [--ohos] [--doctor]');
    process.exit(1);
}
const doctor = args.includes('--doctor');
const target = args.includes('--ohos');
const output = target ? 'harmonyos-native' : 'harmonyos-node';
const platform = target ? 'harmonyos' : process.platform === 'darwin' ? 'macos' : process.platform;
const arch = target ? 'arm64' : process.arch;

// Check just the selected toolchain, without writing a project or compiling the other variant.
const selected = { ...config, output, platforms: [platform], arch };
const checks = await config.extensions[0].doctor({ config: selected, platforms: selected.platforms });
if (!checks.length) throw new Error('No HarmonyOS toolchain checks for ' + output);
for (const { fail } of checks) if (fail) console.error(fail);
if (checks.some(({ fail }) => fail)) process.exit(1);
if (doctor) {
    for (const { ok } of checks) if (ok) console.log('PASS', ok);
    process.exit(0);
}

const pkg = new URL(import.meta.resolve('crossbind/package.json'));
const cli = fileURLToPath(new URL(JSON.parse(readFileSync(pkg, 'utf8')).bin.crossbind, pkg));
const run = (...argv) => execFileSync(process.execPath, argv, { cwd: import.meta.dirname, stdio: 'inherit', timeout: 90000 });
run(cli, 'build', '-o', 'harmonyos');
run(cli, 'build', '-o', output, '-p', platform, '-a', arch);
if (!target) {
    for (let i = 0; i < 2; ++i) run('--expose-gc', 'host.mjs');
}
