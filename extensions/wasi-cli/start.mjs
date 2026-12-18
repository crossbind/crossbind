// Copied beside a package's commands. No config, package graph or build tools are needed at run time.
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

export function environment(defaults, passEnv, host) {
    const matches = key => passEnv.some(pattern => pattern.endsWith('*') ? key.startsWith(pattern.slice(0, -1)) : key === pattern);
    const guest = Object.fromEntries(Object.entries(host).filter(([key]) => matches(key)));
    for (const [key, value] of Object.entries(defaults)) {
        if (!Object.hasOwn(guest, key) || value.includes('_CROSSBIND_DATA_PATH_')) {
            guest[key] = value.replaceAll('_CROSSBIND_DATA_PATH_', '/data');
        }
    }
    return guest;
}

export function start({ name, command, data, env, passEnv }) {
    const guest = environment(env, passEnv, process.env);
    const file = path => fileURLToPath(new URL('../' + path, import.meta.url));
    const args = [
        'run', '-S', 'inherit-network=y', '-S', 'allow-ip-name-lookup=y', '-S', 'tcp=y', '--dir=.',
        ...data.map(dir => `--dir=${file('data/' + dir)}::/data/${dir}`),
        ...Object.keys(guest).flatMap(key => ['--env', key]),
        '--argv0', command, file(name + '.wasm'), ...process.argv.slice(2),
    ];
    const { error, status } = spawnSync('wasmtime', args, { stdio: 'inherit', env: { ...process.env, ...guest } });
    if (error?.code === 'ENOENT') {
        console.error(`${command}: install wasmtime first (https://wasmtime.dev or brew install wasmtime).`);
        process.exitCode = 127;
    } else if (error) throw error;
    else process.exitCode = status ?? 1;
}
