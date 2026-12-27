import fs from 'node:fs';
import os from 'node:os';
import upath from 'upath';
import { afterEach, describe, expect, test, vi } from 'vitest';
import snap, { snapName, snapYaml } from '../../../extensions/snap/index.js';

const product = {
    name: 'My Demo', executable: 'Demo_App', version: '1.2.0', description: 'A demo\nof crossbind', license: 'MIT',
    urlSchemes: ['myapp'], fileTypes: [{ name: 'Map', extensions: ['geojson'], mimeTypes: ['application/geo+json'] }, { name: 'Track', extensions: ['trk'], mimeTypes: [] }],
    category: 'Development', depends: ['libsecret-1-0 (>= 0.20.5)', 'libcairo2'],
};
const project = { name: 'Demo_App' };

const roots = [];
function fixture(changes = {}) {
    const work = upath.normalize(fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-snap-')));
    roots.push(work);
    const file = work + '/in/demo.app';
    fs.mkdirSync(file, { recursive: true });
    fs.writeFileSync(file + '/Demo_App', 'binary');
    return {
        work, file, project, arch: 'x64', name: 'Demo_App-linux-x64', run: vi.fn(), warn: vi.fn(), settings: {}, ...changes, product: { ...product, ...changes.product },
    };
}
afterEach(() => { for (const root of roots.splice(0)) fs.rmSync(root, { recursive: true, force: true }); });

describe("a snap's name", () => {
    test("is the project's, in lower case, with a hyphen for each run of hyphens, underscores and dots", () => {
        expect(snapName('crossbind-lab')).toBe('crossbind-lab');
        expect(snapName('My_App.two')).toBe('my-app-two');
        expect(snapName('_My__App_')).toBe('my-app');
        expect(snapName('--my-_-app--')).toBe('my-app');
    });

    test.each(['x', '2048', 'Şarkı', 'a'.repeat(41)])('stops a build whose name %s snapd takes none of', (name) => {
        expect(() => snapName(name)).toThrow('Change name in crossbind.config.js.');
    });
});

describe('meta/snap.yaml', () => {
    const yaml = (changes = {}, plugs = []) => snapYaml({ name: 'demo-app', arch: 'arm64', product: { ...product, ...changes }, plugs });

    test('describes the app, strictly confined, on the GNOME runtime of core24', () => {
        const made = yaml();
        expect(made).toMatchObject({
            name: 'demo-app', title: 'My Demo', version: '1.2.0', summary: 'A demo of crossbind', description: 'A demo of crossbind', license: 'MIT',
            base: 'core24', architectures: ['arm64'], confinement: 'strict', grade: 'stable',
        });
        expect(made.apps['demo-app']).toMatchObject({ command: 'app/Demo_App', 'command-chain': ['launch'] });
        expect(made.plugs['gnome-46-2404']).toEqual({ interface: 'content', target: '$SNAP/gnome-platform', 'default-provider': 'gnome-46-2404' });
        expect(made.layout['/usr/lib/aarch64-linux-gnu/webkit2gtk-4.1']).toEqual({ bind: '$SNAP/gnome-platform/usr/lib/aarch64-linux-gnu/webkit2gtk-4.1' });
    });

    test('asks for network-status beside network, without which GLib resolves no proxy and native requests fail', () => {
        expect(yaml().apps['demo-app'].plugs).toEqual(expect.arrayContaining(['network', 'network-status', 'network-bind']));
    });

    test("adds the project's own plugs, each once", () => {
        const { plugs } = yaml({}, ['camera', 'network']).apps['demo-app'];
        expect(plugs.filter((plug) => plug === 'network')).toHaveLength(1);
        expect(plugs).toContain('camera');
        expect(yaml().apps['demo-app'].plugs).not.toContain('camera');
    });

    test('grades a prerelease devel, which the Snap Store keeps out of its stable channel', () => {
        expect(yaml({ version: '1.2.0-beta.3' }).grade).toBe('devel');
        expect(yaml({ version: '1.2.0+build-5' }).grade).toBe('stable');
    });

    test("stands the app's name for a missing description, and leaves out a license that is no SPDX expression", () => {
        expect(yaml({ description: undefined }).summary).toBe('My Demo');
        for (const license of [undefined, 'UNLICENSED', 'SEE LICENSE IN LICENSE.txt']) expect(yaml({ license })).not.toHaveProperty('license');
    });
});

describe('the snap installer', () => {
    test('takes a Linux app alone', () => {
        expect(snap().packager).toMatchObject({ from: { linux: 'app' }, makes: 'snap' });
    });

    test('refuses plugs that are no list of snapd interface names', () => {
        expect(() => snap({ plugs: 'camera' })).toThrow("snap({ plugs })");
        expect(() => snap({ plugs: ['Camera!'] })).toThrow('Camera!');
        expect(() => snap({ plug: ['camera'] })).toThrow('plug');
    });

    test('checks before a build what snapd would refuse of the finished snap', () => {
        const { check } = snap().packager;
        expect(() => check(fixture({ project: { name: 'x' } }))).toThrow('Change name in crossbind.config.js');
        expect(() => check(fixture({ product: { version: `1.0.0-${'a'.repeat(40)}` } }))).toThrow('32');
        expect(() => check(fixture({ product: { description: 'a'.repeat(129) } }))).toThrow('128');
        expect(() => check(fixture())).not.toThrow();
    });

    test('says which Linux packages of the extensions it cannot tell the runtime to have', () => {
        const known = fixture();
        snap().packager.check(known);
        expect(known.warn).not.toHaveBeenCalled();
        const unknown = fixture({ product: { depends: ['libsecret-1-0', 'libfoo2 (>= 1.0)'] } });
        snap().packager.check(unknown);
        expect(unknown.warn).toHaveBeenCalledOnce();
        expect(unknown.warn.mock.calls[0][0]).toContain('libfoo2');
        expect(unknown.warn.mock.calls[0][0]).not.toContain('libsecret');
    });

    test.skipIf(process.platform === 'win32')('packs the app as the Snap Store packs it again to compare, and leaves no folder', () => {
        const context = fixture();
        const root = context.work + '/' + context.name;
        context.run.mockImplementation((command) => {
            expect(command).toEqual(['mksquashfs', root, root + '.snap', '-noappend', '-comp', 'xz', '-no-fragments', '-no-progress', '-all-root', '-no-xattrs']);
            expect(fs.readFileSync(root + '/app/Demo_App', 'utf8')).toBe('binary');
            expect(JSON.parse(fs.readFileSync(root + '/meta/snap.yaml', 'utf8'))).toEqual(snapYaml({ name: 'demo-app', arch: 'x64', product: context.product, plugs: ['camera'] }));
            const desktop = fs.readFileSync(root + '/meta/gui/demo-app.desktop', 'utf8');
            expect(desktop).toContain('Exec=demo-app %U\n');
            // snapd registers no file type of the app's own, so the entry names the ones the system knows.
            expect(desktop).toContain('MimeType=x-scheme-handler/myapp;application/geo+json;\n');
            expect(desktop).toContain('Categories=Development;\n');
            expect(desktop).not.toContain('Icon=');
            for (const script of ['launch', 'meta/hooks/configure']) expect(fs.statSync(`${root}/${script}`).mode & 0o777).toBe(0o755);
        });
        expect(snap({ plugs: ['camera'] }).packager.make(context)).toEqual([root + '.snap']);
        expect(context.run).toHaveBeenCalledOnce();
        expect(fs.existsSync(root)).toBe(false);
    });
});
