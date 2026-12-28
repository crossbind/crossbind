import { existsSync, mkdtempDisposableSync, renameSync, rmSync } from 'node:fs';
import { basename, join, resolve } from 'node:path';
import watchos, { swiftui } from '@crossbind/extension-watchos';
import tvos from '@crossbind/extension-tvos';
import visionos from '@crossbind/extension-visionos';
import { buildApps } from './app.mjs';
import { run } from './probe.mjs';

// Exercise the same platforms, source checks and tool stamps as a regular SwiftUI app.
// Only the probe-specific WebKit and QuickJS hosts need a custom Xcode project.
export default function swiftUI(root, { cpp, rust, headers = [] }) {
    const options = { root, id: 'dev.crossbind.Probe', name: 'Probe', cpp, rust, headers, header: 'probe.h' };
    const engine = ['Probe.swift', 'Engine.swift'];
    const page = ['VisionProbe.swift'];
    const provider = files => swiftui({ ...options, swift: [...files, 'SimulatorReport.swift'] });
    const common = provider([...engine, ...page]);
    const inputs = {
        engine: provider(engine).outputs.swiftui.inputs,
        page: provider(page).outputs.swiftui.inputs,
    };
    const output = {
        ...common.outputs.swiftui,
        inputs(context) {
            const vision = context.platform === 'visionos';
            const extra = vision ? ['web'] : ['engine.c', 'quickjs.mjs', '../platform-quickjs/source.mjs'];
            const files = ['provider.mjs', 'app.mjs', 'probe.mjs', 'project.yml', ...extra];
            return [...inputs[vision ? 'page' : 'engine'](context), ...files.map(file => resolve(import.meta.dirname, file))];
        },
        build({ work, machine, platform, arch }) {
            using scratch = mkdtempDisposableSync(join(work, 'probe-'));
            const [app] = buildApps([machine.sdk], undefined, { work: scratch.path, cpp: resolve(root, cpp), rust: resolve(root, rust) });
            // Keep the cached app and library, not the fixture's Cargo and DerivedData trees.
            for (const file of [app.bundle, app.archive]) {
                const dest = join(work, basename(file));
                rmSync(dest, { recursive: true, force: true });
                renameSync(file, dest);
            }
            const product = (file, form) => ({ name: [platform, arch, basename(file)].join('/'), arch, form });
            return {
                [basename(app.bundle)]: product(app.bundle, arch === 'simulator' ? 'apple-simulator-app' : 'unsigned-apple-app'),
                [basename(app.archive)]: product(app.archive, 'apple-archive'),
            };
        },
    };
    async function doctor(api) {
        const lines = await common.doctor(api);
        if (process.platform !== 'darwin') return lines;
        const platforms = [api.config.platforms].flat();
        if (platforms.includes('watchos') || platforms.includes('tvos')) {
            try {
                run('--find', 'llvm-objdump');
            } catch {
                lines.push({ fail: 'The QuickJS probe needs llvm-objdump in the selected Xcode toolchain.' });
            }
        }
        if (platforms.includes('visionos')) {
            for (const [variant, { sdk }] of Object.entries(visionos().platform.machines)) {
                if (api.config.arch && !api.config.arch.includes(variant)) continue;
                let path;
                try {
                    path = run('--sdk', sdk, '--show-sdk-path');
                } catch {
                    continue; // The platform descriptor reports unavailable SDKs.
                }
                if (!existsSync(join(path, 'System/Library/Frameworks/WebKit.framework'))) {
                    lines.push({ fail: 'Missing WebKit.framework in the ' + sdk + ' SDK.' });
                }
            }
        }
        return lines;
    }
    return [watchos(), tvos(), visionos(), { ...common, doctor, outputs: { swiftui: output } }];
}
