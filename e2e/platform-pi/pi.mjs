import fs from 'node:fs';
import { join, resolve } from 'node:path';
import app from '../../extensions/app/index.js';
import deb, { debianName } from '../../extensions/deb/index.js';
import { copyPage } from '../platform-web/page.mjs';
import { autostart } from './labwc.mjs';

export function checkHost(elf) {
    const aarch64 = elf.length >= 64 && elf.toString('latin1', 0, 7) === '\x7fELF\x02\x01\x01'
        && [2, 3].includes(elf.readUInt16LE(16)) && elf.readUInt16LE(18) === 0xb7;
    if (!aarch64) throw new Error('Expected a little-endian AArch64 ELF64 executable');
    for (const library of ['/lib/ld-linux-aarch64.so.1', 'libc.so.6', 'libwebkit2gtk-4.1.so.0', 'libgtk-3.so.0']) {
        if (!elf.includes(library + '\0')) throw new Error('Missing ' + library);
    }
}

// Reuse the Debian installer. A labwc snippet is a separate opt-in file, never a package script.
export function piDeb({ root, labwc = false }) {
    if (typeof labwc !== 'boolean') throw new Error('labwc must be true or false.');
    const installer = deb();
    return {
        name: 'pi-deb', contract: 13, root, options: { labwc },
        packager: {
            ...installer.packager,
            inputs: () => [import.meta.filename, join(installer.root, 'index.js'),
                ...(labwc ? [join(import.meta.dirname, 'labwc.mjs')] : [])],
            make(context) {
                const { platform, arch, file, product, project, work, name } = context;
                if (platform !== 'linux' || arch !== 'arm64') throw new Error('Pi needs one Linux arm64 app.');
                const command = debianName(project.name);
                if (product.executable !== project.name || !/^[a-zA-Z0-9_+.-]+$/.test(project.name)) {
                    throw new Error('Expected the Linux app executable in the app root.');
                }
                const executable = join(file, product.executable);
                if (!fs.lstatSync(executable).isFile()) throw new Error('Expected a regular Linux app executable.');
                checkHost(fs.readFileSync(executable));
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

// A project can also pair piDeb() alone with its own page bundler and Linux app.
export default function piKiosk({ root, source = '.', files, prepare, labwc, ...options }) {
    if (!Array.isArray(files) || !files.includes('index.html')) throw new Error('The kiosk page needs index.html.');
    const page = {
        name: 'pi-page', contract: 13, root,
        integration: {
            wraps: config => config?.localPage === 'pi-page',
            wrap({ page }) {
                const directory = page.into('web-page');
                copyPage(resolve(root, source), directory, files);
                prepare?.(directory);
                page.written(directory);
            },
        },
    };
    return {
        platforms: ['linux'], arch: 'arm64', output: 'app',
        page: [process.execPath, join(import.meta.dirname, '../platform-web/page-build.mjs'), page.name],
        without: ['deb', 'tar-gz'],
        extensions: [
            app({ ...options, window: { ...options.window, fullscreen: true } }),
            page, piDeb({ root, labwc }),
        ],
    };
}
