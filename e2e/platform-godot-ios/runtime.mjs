import { execFileSync } from 'node:child_process';
import { join } from 'node:path';

// A booted arm64 simulator can run x86_64 apps on some runtimes. Check the runtime, not the host.
export function checkRuntime(app, runtime, read = execFileSync) {
    if (!runtime?.isAvailable) throw new Error('The selected iOS Simulator runtime is unavailable.');
    const cpus = read('xcrun', ['lipo', '-archs', join(app, 'Probe')], { encoding: 'utf8' }).trim().split(/\s+/);
    const supported = runtime.supportedArchitectures;
    if (!supported?.length) throw new Error(runtime.name + ' did not report its supported architectures.');
    if (!cpus.some(cpu => supported.includes(cpu))) {
        throw new Error(`Godot simulator app contains ${cpus.join(', ')}. ${runtime.name} supports only ${supported.join(', ')}. ` +
            'Choose an iOS runtime supporting the app or rebuild with a compatible Godot simulator template.');
    }
}
