import fs from 'node:fs';
import { isAbsolute, join, relative, resolve, sep } from 'node:path';
import app from '@crossbind/extension-app';
import deb, { debianName } from '@crossbind/extension-deb';
import { checkFiles, checkProgram, localPage } from 'crossbind/kit';
import { autostart } from './src/labwc.js';

export { autostart };

export function checkHost(elf) {
    checkProgram(elf, {
        target: 'Linux AArch64', machine: 183, loader: '/lib/ld-linux-aarch64.so.1',
        libraries: ['libc.so.6', 'libwebkit2gtk-4.1.so.0', 'libgtk-3.so.0'],
    });
}

// Reuse the Debian installer. A labwc snippet is a separate opt-in file, never a package script.
export function piDeb({ labwc = false } = {}) {
    if (typeof labwc !== 'boolean') throw new Error('labwc must be true or false.');
    const installer = deb();
    return {
        name: 'raspberry-pi', contract: 13, root: import.meta.dirname, options: { labwc },
        packager: {
            ...installer.packager,
            inputs: () => [import.meta.filename, join(installer.root, 'index.js'),
                ...(labwc ? [join(import.meta.dirname, 'src/labwc.js')] : [])],
            make(context) {
                const { platform, arch, file, product, project, work, name } = context;
                if (platform !== 'linux' || arch !== 'arm64') throw new Error('Pi needs one Linux arm64 app.');
                if (typeof project.name !== 'string' || product.executable !== project.name || !/^[a-zA-Z0-9_+.-]+$/.test(project.name)) {
                    throw new Error('Expected the Linux app executable in the app root.');
                }
                const command = debianName(project.name);
                if (typeof name !== 'string' || !/^[a-z0-9_+][a-z0-9_+.-]*$/i.test(name)) throw new Error('Invalid Pi package name.');
                if (!fs.lstatSync(file, { throwIfNoEntry: false })?.isDirectory()) throw new Error('Expected a Linux app directory.');
                const executable = join(file, product.executable);
                if (!fs.lstatSync(executable, { throwIfNoEntry: false })?.isFile()) throw new Error('Expected a regular Linux app executable.');
                checkHost(executable);
                const files = installer.packager.make(context);
                if (labwc) {
                    const snippet = join(work, name + '.labwc');
                    fs.rmSync(snippet, { force: true });
                    fs.writeFileSync(snippet, autostart('', '--enable', command), { flag: 'wx' });
                    files.push(snippet);
                }
                return files;
            },
        },
    };
}

// Supply the static page tool, but let the app own the output and its native host.
function kioskPage(source, files, prepare) {
    const { name, root, contract, integration } = localPage({ name: 'pi-page', root: import.meta.dirname, source, files });
    if (prepare) {
        const wrap = integration.wrap;
        integration.wrap = ({ page }) => wrap({ page: {
            into: folder => page.into(folder),
            written(directory) {
                if (prepare(directory)?.then) throw new Error('The kiosk prepare callback must finish synchronously.');
                checkFiles(directory, files);
                const selected = new Set(files);
                for (const member of fs.readdirSync(directory, { recursive: true, withFileTypes: true })) {
                    if (member.isDirectory()) continue;
                    const file = relative(directory, join(member.parentPath, member.name)).split(sep).join('/');
                    if (!selected.has(file)) throw new Error('Unexpected kiosk file: ' + file);
                }
                page.written(directory);
            },
        } });
    }
    return { name, root, contract, integration };
}

export function piKiosk({
    root = process.cwd(), source = '.', files = ['index.html'], prepare, labwc, ...options
} = {}) {
    if (typeof root !== 'string' || !isAbsolute(root)) throw new Error('Supply an absolute kiosk project root.');
    if (typeof source !== 'string' || !source) throw new Error('Supply the kiosk source directory.');
    if (!Array.isArray(files) || !files.includes('index.html')) throw new Error('The kiosk page needs index.html.');
    if (prepare !== undefined && typeof prepare !== 'function') throw new Error('Supply a kiosk prepare callback.');
    const page = kioskPage(resolve(root, source), [...files], prepare);
    return {
        platforms: ['linux'], arch: 'arm64', output: 'app',
        page: page.name, without: ['deb', 'tar-gz'],
        extensions: [
            app({ ...options, window: { ...options.window, fullscreen: true } }),
            page, piDeb({ labwc }),
        ],
    };
}

export default piDeb;
