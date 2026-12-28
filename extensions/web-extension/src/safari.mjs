import fs from 'node:fs';
import { join, resolve } from 'node:path';
import { webExtension } from './extension.mjs';

function checkIcon(file) {
    if (!fs.lstatSync(file, { throwIfNoEntry: false })?.isFile()) throw new Error('Missing or unsafe Safari icon.');
}

export function safari({ root, name, id, icon, source, files, prepare } = {}) {
    if (typeof name !== 'string' || !/^[a-z0-9][a-z0-9 _-]*$/i.test(name) || name.endsWith(' ')) throw new Error('Invalid Safari app name.');
    if (typeof id !== 'string' || !/^[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(id)) throw new Error('Invalid Safari bundle identifier.');
    if (typeof icon !== 'string' || !icon) throw new Error('Supply a Safari icon as a 1024 by 1024 PNG.');
    if (Array.isArray(files) && files.some(file => /^icon\.png(?:\/|$)/i.test(file))) {
        throw new Error('Reserved Safari resource: icon.png. Use the icon option.');
    }
    const extension = webExtension({
        name: 'safari', root, source, files, prepare,
        adapt: manifest => ({ ...manifest, icons: { ...manifest.icons, 1024: 'icon.png' } }),
        bundle(directory, { work, run }, members) {
            if (process.platform !== 'darwin') throw new Error('Safari packaging requires Xcode on macOS.');
            checkIcon(image);
            const png = fs.readFileSync(image);
            if (png.length < 24 || png.toString('hex', 0, 16) !== '89504e470d0a1a0a0000000d49484452'
                || png.readUInt32BE(16) !== 1024 || png.readUInt32BE(20) !== 1024) {
                throw new Error('The Safari icon must be a 1024 by 1024 PNG.');
            }
            fs.writeFileSync(join(directory, 'icon.png'), png, { flag: 'wx' });
            // The packager never opens Xcode or overwrites a project. Remove its SDK caches after both builds.
            using scratch = fs.mkdtempDisposableSync(join(work, 'xcode-'));
            const project = join(scratch.path, name, name + '.xcodeproj');
            const derived = join(scratch.path, 'DerivedData');
            const local = { in: scratch.path, image: null };
            run(['xcrun', 'safari-web-extension-packager', '--project-location', scratch.path, '--app-name', name,
                '--bundle-identifier', id, '--swift', '--copy-resources', '--no-open', '--no-prompt', directory], local);
            const outputs = {};
            for (const [os, sdk, folder] of [['macOS', 'macosx', 'Release'], ['iOS', 'iphoneos', 'Release-iphoneos']]) {
                run(['xcodebuild', '-quiet', '-jobs', '2', '-project', project, '-scheme', name + ' (' + os + ')',
                    '-configuration', 'Release', '-destination', 'generic/platform=' + os, '-sdk', sdk,
                    '-derivedDataPath', derived, 'CODE_SIGNING_ALLOWED=NO', 'CODE_SIGNING_REQUIRED=NO',
                    'OTHER_LDFLAGS=$(inherited) -Xlinker -no_adhoc_codesign', 'build'], local);
                const app = join(derived, 'Build/Products', folder, name + '.app');
                const resources = join(app, os === 'macOS' ? 'Contents' : '', 'PlugIns', name + ' Extension.appex',
                    os === 'macOS' ? 'Contents/Resources' : '');
                for (const file of [...members, 'icon.png']) {
                    if (!fs.lstatSync(join(resources, file), { throwIfNoEntry: false })?.isFile()) {
                        throw new Error(`Missing Safari resource in the ${os} extension: ${file}`);
                    }
                }
                const product = name + '-' + os + '.app';
                const target = join(work, product);
                fs.rmSync(target, { recursive: true, force: true });
                fs.renameSync(app, target);
                outputs[product] = { name: product, form: 'safari-' + os.toLowerCase() };
            }
            return outputs;
        },
    });
    const image = resolve(root, icon);
    checkIcon(image);
    extension.outputs.safari.forms.wasm.push('safari-macos', 'safari-ios');
    return extension;
}
