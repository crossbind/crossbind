import fs from 'node:fs';
import { join, resolve } from 'node:path';
import { webExtension } from '../chrome/extension.mjs';

export function safariExtension({ root, name, id, icon, source, files, bindings = false, project, buildAdder }) {
    if (typeof name !== 'string' || !/^[a-z0-9][a-z0-9 _-]*$/i.test(name) || name.endsWith(' ')) throw new Error('Invalid Safari app name.');
    if (typeof id !== 'string' || !/^[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(id)) throw new Error('Invalid Safari bundle identifier.');
    const image = resolve(root, icon);
    const extension = webExtension({
        name: 'safari', root, source, files, bindings, project, buildAdder,
        adapt: manifest => ({ ...manifest, icons: { ...manifest.icons, 1024: 'icon.png' } }),
        bundle(directory, { work, run }) {
            if (process.platform !== 'darwin') throw new Error('Safari packaging requires Xcode on macOS.');
            if (!fs.lstatSync(image, { throwIfNoEntry: false })?.isFile()) throw new Error('Missing or unsafe Safari icon.');
            fs.copyFileSync(image, join(directory, 'icon.png'), fs.constants.COPYFILE_EXCL);
            // The packager never opens Xcode or overwrites a project. Remove its SDK caches after both builds.
            using scratch = fs.mkdtempDisposableSync(join(work, 'xcode-'));
            const project = join(scratch.path, name, name + '.xcodeproj');
            const derived = join(scratch.path, 'DerivedData');
            const local = { in: scratch.path, image: null };
            run(['xcrun', 'safari-web-extension-packager', '--project-location', scratch.path, '--app-name', name,
                '--bundle-identifier', id, '--swift', '--copy-resources', '--no-open', '--no-prompt', directory], local);
            const outputs = {};
            for (const [os, sdk, folder] of [['macOS', 'macosx', 'Release'], ['iOS', 'iphoneos', 'Release-iphoneos']]) {
                run(['xcodebuild', '-quiet', '-project', project, '-scheme', name + ' (' + os + ')',
                    '-configuration', 'Release', '-destination', 'generic/platform=' + os, '-sdk', sdk,
                    '-derivedDataPath', derived, 'CODE_SIGNING_ALLOWED=NO', 'CODE_SIGNING_REQUIRED=NO', 'build'], local);
                const product = name + '-' + os + '.app';
                const target = join(work, product);
                fs.rmSync(target, { recursive: true, force: true });
                fs.renameSync(join(derived, 'Build/Products', folder, name + '.app'), target);
                outputs[product] = { name: product, form: 'safari-' + os.toLowerCase() };
            }
            return outputs;
        },
    });
    extension.outputs.safari.forms.wasm.push('safari-macos', 'safari-ios');
    return extension;
}
