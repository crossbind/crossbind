import fs from 'node:fs';
import { join } from 'node:path';
import { copyPage } from 'crossbind/kit';
import { buildNative, checkNative, nativeInputs } from './src/native.js';
import { configure, readPlugin, stageAssets } from './src/plugin.js';

function output(options, node) {
    const form = node ? 'uxp-node' : 'uxp-plugin';
    return {
        native: false,
        runsOn: ({ platform, arch, buildType }) => platform === 'macos' && buildType === 'release'
            && process.platform === 'darwin' && ['arm64', 'x64'].includes(arch) && arch === process.arch,
        forms: { macos: [form] },
        product: { facts: () => ({}) },
        inputs(context) {
            const { assets, native } = readPlugin(options, node);
            return [...assets.map(file => join(options.root, file)), ...nativeInputs(native, context)];
        },
        build(context) {
            const { work, arch = process.arch } = context;
            const { paths } = readPlugin(options, node);
            using stage = fs.mkdtempDisposableSync(join(work, 'uxp-'));
            const root = join(stage.path, 'sources');
            copyPage(options.root, root, paths);
            const { id, native } = readPlugin({ ...options, root }, node);
            if (node) {
                const name = native.addon.replace(/\.uxpaddon$/, '.node');
                buildNative({ ...native, output: join(work, name) }, context);
                return { [name]: { name, form, arch } };
            }

            const folder = join(stage.path, 'plugin');
            stageAssets(native, folder);
            buildNative({ ...native, output: join(folder, 'mac', arch, native.addon) }, context);
            // Only replace the staged plugin once all assets and the native library are ready.
            const previous = join(work, 'plugin');
            fs.rmSync(previous, { recursive: true, force: true });
            fs.renameSync(folder, previous);
            return { plugin: { name: id, form, arch } };
        },
    };
}

export default function uxp(settings) {
    const options = settings === undefined ? undefined : configure(settings);
    const outputs = { uxp: output(options, false), 'uxp-node': output(options, true) };
    return {
        name: 'uxp', contract: 13, root: import.meta.dirname, options, outputs,
        doctor({ config }) {
            const requested = [config.output ?? 'uxp'].flat();
            return Object.keys(outputs).filter(name => requested.includes(name)).map(name => {
                try {
                    const { native } = readPlugin(options, name === 'uxp-node');
                    checkNative(native);
                    return { ok: name + ' manifest, files and native tools found.' };
                } catch (error) {
                    return { fail: name + ' ' + error.message };
                }
            });
        },
    };
}
