import { execFileSync } from 'node:child_process';

// On Linux the runtime and the Node process launching it can use different
// libcs. Ask the runtime's own loader before staging a file or granting FFI.
export default function hostPlatform(runtime) {
    if (process.platform !== 'linux') return process.platform;
    const flags = runtime === 'deno'
        ? ['--no-config', '--cached-only', '--no-lock', '--no-prompt', '--no-remote', '--deny-ffi', '--allow-sys=cpus,networkInterfaces,hostname']
        : ['--no-install'];
    const platform = execFileSync(runtime, ['run', ...flags, import.meta.filename], { encoding: 'utf8', timeout: 30000 }).trim();
    if (!['linux', 'linuxmusl'].includes(platform)) throw new Error(`Unexpected ${runtime} addon platform: ${platform}`);
    return platform;
}

if (import.meta.main) {
    const { default: addonPlatform } = await import('../../../core/embind-napi/js/addonPlatform.js');
    console.log(addonPlatform());
}
