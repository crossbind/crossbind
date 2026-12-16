import { MIN_ENGINE } from './tools.js';

export function describe(settings, { exec, hasImage }) {
    if (!hasImage) return [];
    const result = exec('docker', ['version', '--format', '{{.Server.Version}}']);
    if (result.error?.code === 'ENOENT') {
        throw new Error('docker is not on the PATH: wasm, WASI, Android, Linux and Windows builds run in Docker. Install Docker Desktop, or Docker Engine on Linux.');
    }
    if (result.error || result.status !== 0) throw new Error('Docker does not answer: start Docker Desktop, or the Docker service.');
    const version = result.stdout.trim();
    if (!(Number.parseInt(version, 10) >= MIN_ENGINE)) {
        throw new Error(`Docker Engine ${version}: a build mounts its tool images, which takes Engine ${MIN_ENGINE} or later. Update Docker.`);
    }
    return [`Docker Engine ${version}`];
}
