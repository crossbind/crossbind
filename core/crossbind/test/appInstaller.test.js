import fs from 'node:fs';
import os from 'node:os';
import upath from 'upath';
import { afterEach, describe, expect, test, vi } from 'vitest';
import app from '../../../extensions/app/index.js';
import { packagersFor } from '../src/publish/packagers.js';
const {
    debianControl, debianName, debianVersion, desktopEntry, linuxFileTypes, maintainer, mimePackage,
} = await import('../../../extensions/deb/index.js');
const { fileTypesMacro, publisherOf } = await import('../../../extensions/nsis/index.js');

describe("a Linux app's Debian package", () => {
    test('is named after the project in lower case, with a hyphen for each underscore and from its first letter or digit', () => {
        expect(debianName('My_App')).toBe('my-app');
        expect(debianName('_My_App')).toBe('my-app');
        expect(debianName('crossbind-e2e-desktop-app')).toBe('crossbind-e2e-desktop-app');
        expect(() => debianName('x')).toThrow('general.name "x" makes no Debian package name');
        expect(() => debianName('Şarkı')).toThrow('Change general.name in crossbind.config.js.');
    });

    test('sorts pre-releases before their release, as semver does', () => {
        expect(debianVersion('1.0.0')).toBe('1.0.0');
        expect(debianVersion('1.0.0-beta.1')).toBe('1.0.0~beta.1');
        expect(debianVersion('2.0.0-rc.1+build.5')).toBe('2.0.0~rc.1+build.5');
    });

    test("names package.json's author as its maintainer, by name and email address", () => {
        expect(maintainer('Ada Lovelace <ada@example.com> (https://example.com)')).toBe('Ada Lovelace <ada@example.com>');
        expect(maintainer({ name: 'Ada Lovelace', email: 'ada@example.com', url: 'https://example.com' })).toBe('Ada Lovelace <ada@example.com>');
        expect(maintainer({ name: 'Ada Lovelace' })).toBe('Ada Lovelace');
        expect(maintainer(undefined)).toBeNull();
    });

    test('reads an author of many unclosed parentheses at once, as a backtracking regular expression would not', () => {
        const author = `Ada ${'('.repeat(100_000)}`;
        const started = performance.now();
        expect(maintainer(author)).toBe(author);
        expect(performance.now() - started).toBeLessThan(1000);
    });

    test("has a control file that depends on WebKitGTK and describes the app by package.json's description", () => {
        const control = {
            name: 'demo', version: '1.0.0-beta.1', arch: 'x64', label: 'Demo', description: 'A demo\nof crossbind',
        };
        expect(debianControl({ ...control, author: 'Ada <ada@example.com>' })).toBe([
            'Package: demo', 'Version: 1.0.0~beta.1', 'Architecture: amd64', 'Maintainer: Ada <ada@example.com>',
            'Depends: libwebkit2gtk-4.1-0 (>= 2.40), libgtk-3-0', 'Description: A demo of crossbind', '',
        ].join('\n'));
        // Without an author or a description, the app's name stands for both.
        expect(debianControl({ ...control, arch: 'arm64', description: undefined })).toBe([
            'Package: demo', 'Version: 1.0.0~beta.1', 'Architecture: arm64', 'Maintainer: Demo', 'Depends: libwebkit2gtk-4.1-0 (>= 2.40), libgtk-3-0',
            'Description: Demo', '',
        ].join('\n'));
        // The packages its extensions' libraries come in, beside WebKitGTK and GTK.
        expect(debianControl({ ...control, depends: ['libzstd1', 'libsecret-1-0 (>= 0.20.5)'] }))
            .toContain('Depends: libwebkit2gtk-4.1-0 (>= 2.40), libgtk-3-0, libzstd1, libsecret-1-0 (>= 0.20.5)\n');
    });

    test('has a desktop entry that starts its command, with its icon when it has one', () => {
        expect(desktopEntry({ label: 'My Demo', command: 'demo', hasIcon: true })).toBe(
            '[Desktop Entry]\nType=Application\nName=My Demo\nExec=demo\nIcon=demo\nTerminal=false\n',
        );
        expect(desktopEntry({ label: 'My Demo', command: 'demo', hasIcon: false })).not.toContain('Icon=');
        // A link of one of its schemes opens it, with the link as its argument.
        expect(desktopEntry({ label: 'My Demo', command: 'demo', hasIcon: false, urlSchemes: ['myapp', 'other'] })).toBe(
            '[Desktop Entry]\nType=Application\nName=My Demo\nExec=demo %u\nMimeType=x-scheme-handler/myapp;x-scheme-handler/other;\nTerminal=false\n',
        );
        // Files of its MIME types open it with their paths or file: URLs, as a link of its schemes does.
        expect(desktopEntry({ label: 'My Demo', command: 'demo', hasIcon: false, urlSchemes: ['myapp'], mimeTypes: ['application/geo+json', 'application/geo+json'] })).toBe(
            '[Desktop Entry]\nType=Application\nName=My Demo\nExec=demo %U\nMimeType=x-scheme-handler/myapp;application/geo+json;\nTerminal=false\n',
        );
        // A menu shows it under the categories app({ category }) gives.
        expect(desktopEntry({ label: 'My Demo', command: 'demo', hasIcon: false, categories: 'Audio;AudioVideo' })).toBe(
            '[Desktop Entry]\nType=Application\nName=My Demo\nExec=demo\nCategories=Audio;AudioVideo;\nTerminal=false\n',
        );
    });

});

describe("the file types an installer registers", () => {
    const types = [
        { name: 'Geo "JSON" & <maps> $HOME', extensions: ['geojson', 'geo'], mimeTypes: ['application/geo+json'], role: 'editor', contentTypes: [] },
        { name: 'Track', extensions: ['trk'], mimeTypes: [], role: 'viewer', contentTypes: [] },
    ];

    test("tell a Linux system of each type's extensions, under one of the app's MIME types where the type gives none", () => {
        const linux = linuxFileTypes('demo-app', types);
        expect(linux.map(({ mimeTypes }) => mimeTypes)).toEqual([['application/geo+json'], ['application/x-demo-app-trk']]);
        expect(mimePackage(linux)).toBe([
            '<?xml version="1.0" encoding="UTF-8"?>',
            '<mime-info xmlns="http://www.freedesktop.org/standards/shared-mime-info">',
            '  <mime-type type="application/geo+json">',
            '    <comment>Geo "JSON" &amp; &lt;maps&gt; $HOME</comment>',
            '    <glob pattern="*.geojson"/>',
            '    <glob pattern="*.geo"/>',
            '  </mime-type>',
            '  <mime-type type="application/x-demo-app-trk">',
            '    <comment>Track</comment>',
            '    <glob pattern="*.trk"/>',
            '  </mime-type>',
            '</mime-info>', '',
        ].join('\n'));
    });

    test("give a Windows setup program each extension with its type's name, quoted as its script takes it", () => {
        expect(fileTypesMacro(types)).toBe([
            '!macro CROSSBIND_FILE_TYPES DO',
            '  !insertmacro ${DO} "geojson" "Geo $\\"JSON$\\" & <maps> $$HOME"',
            '  !insertmacro ${DO} "geo" "Geo $\\"JSON$\\" & <maps> $$HOME"',
            '  !insertmacro ${DO} "trk" "Track"',
            '!macroend', '',
        ].join('\n'));
    });
});

describe("a Windows setup program", () => {
    test("names package.json's author as the publisher the apps Settings lists show, by name alone", async () => {
        expect(publisherOf('Ada Lovelace <ada@example.com> (https://example.com)')).toBe('Ada Lovelace');
        expect(publisherOf('Ada Lovelace (https://example.com)')).toBe('Ada Lovelace');
        expect(publisherOf({ name: 'Ada Lovelace', email: 'ada@example.com' })).toBe('Ada Lovelace');
        expect(publisherOf('<ada@example.com>')).toBeNull();
        expect(publisherOf(undefined)).toBeNull();
    });
});

const installers = platform => packagersFor([app(), ...app().extensions], ['app'], platform).packagers;
const forApp = (platform, name) => installers(platform).find(item => item.name === name).packager;
const project = { name: 'Demo_App' };
const product = {
    id: 'org.example.demo', name: 'My Demo', executable: 'demo', version: '1.2.0-beta.3',
    author: 'Ada "A" $Lovelace <ada@example.com>', urlSchemes: ['myapp'],
    fileTypes: [{ name: 'Track', extensions: ['trk'], mimeTypes: [] }],
    depends: ['libsecret-1-0'],
};

const roots = [];
function fixture() {
    const work = upath.normalize(fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-installer-')));
    roots.push(work);
    const file = work + '/in/demo.app';
    fs.mkdirSync(file, { recursive: true });
    fs.writeFileSync(file + '/demo', 'binary');
    return { work, file, project, product, arch: 'x64', name: 'demo-x64', run: vi.fn(), settings: {} };
}
afterEach(() => {
    vi.useRealTimers();
    for (const root of roots.splice(0)) fs.rmSync(root, { recursive: true, force: true });
});

test.each([
    ['linux', ['deb', 'tar-gz']],
    ['windows', ['nsis', 'zip']],
    ['macos', ['dmg']],
])('the app brings its own installers on %s', (platform, names) => {
    expect(installers(platform).map(item => item.name).sort()).toEqual(names);
});

test('the packagers reject unsupported names before running a tool', () => {
    expect(() => forApp('linux', 'deb').check({ project: { name: 'x' } })).toThrow('Debian package name');
    expect(() => forApp('windows', 'nsis').check({ product: { name: 'demo?' } })).toThrow('shortcut');
});

test.skipIf(process.platform === 'win32')('Debian keeps the executable, desktop file, MIME types and native dependencies', () => {
    const context = fixture();
    const root = context.work + '/' + context.name;
    context.run.mockImplementation(command => {
        expect(command).toEqual(['dpkg-deb', '--build', '--root-owner-group', root, root + '.deb']);
        expect(fs.readlinkSync(root + '/usr/bin/demo-app')).toBe('../lib/demo-app/demo');
        expect(fs.readFileSync(root + '/usr/lib/demo-app/demo', 'utf8')).toBe('binary');
        expect(fs.readFileSync(root + '/usr/share/applications/demo-app.desktop', 'utf8')).toContain('x-scheme-handler/myapp');
        expect(fs.readFileSync(root + '/usr/share/mime/packages/demo-app.xml', 'utf8')).toContain('*.trk');
        expect(fs.readFileSync(root + '/DEBIAN/control', 'utf8')).toContain('libsecret-1-0');
    });
    expect(forApp('linux', 'deb').make(context)).toEqual([root + '.deb']);
    expect(context.run).toHaveBeenCalledOnce();
    expect(fs.existsSync(root)).toBe(false);
});

test('tar omits AppleDouble and extended attributes', () => {
    const context = fixture();
    const [archive] = forApp('linux', 'tar-gz').make(context);
    expect(context.run).toHaveBeenCalledWith(['tar', '--no-xattrs', '-czf', archive, '-C', expect.any(String), 'demo.app'],
        { image: null, env: { COPYFILE_DISABLE: '1' } });
});

test('zip starts from an empty archive and has one top-level directory', () => {
    const context = fixture();
    const archive = context.work + '/' + context.name + '.zip';
    fs.writeFileSync(archive, 'old');
    expect(forApp('windows', 'zip').make(context)).toEqual([archive]);
    expect(fs.existsSync(archive)).toBe(false);
    const [[command, options]] = context.run.mock.calls;
    expect(command).toEqual(['zip', '-q', '-r', '-X', archive, 'demo.app']);
    expect(upath.normalize(options.in)).toBe(context.work + '/in');
});

test('NSIS quotes the publisher and registers the schemes and file types', () => {
    const context = fixture();
    const [setup] = forApp('windows', 'nsis').make(context);
    const [[command]] = context.run.mock.calls;
    expect(command).toContain('-DOUTFILE=' + setup);
    expect(command).toContain('-DPUBLISHER=Ada $\\"A$\\" $$Lovelace');
    const macro = key => fs.readFileSync(command.find(arg => arg.startsWith(key)).slice(key.length), 'utf8');
    expect(macro('-DSCHEMES=')).toContain('myapp');
    expect(macro('-DFILETYPES=')).toContain('trk');
    expect(command.some(arg => arg.startsWith('-DSIGNER='))).toBe(false);
});

describe.skipIf(process.platform === 'win32')('a disk image', () => {
    test('keeps its Applications link, retries a busy device and cleans up the temporary folder', async () => {
        vi.useFakeTimers();
        const context = fixture();
        let folder;
        context.run.mockImplementationOnce(() => { throw new Error('Resource busy'); }).mockImplementation(command => {
            folder = command[command.indexOf('-srcfolder') + 1];
            expect(fs.readlinkSync(folder + '/Applications')).toBe('/Applications');
            expect(fs.readFileSync(folder + '/demo.app/demo', 'utf8')).toBe('binary');
        });
        const done = forApp('macos', 'dmg').make(context);
        await vi.runAllTimersAsync();
        expect(await done).toEqual([context.work + '/demo-x64.dmg']);
        expect(context.run).toHaveBeenCalledTimes(2);
        expect(fs.existsSync(folder)).toBe(false);
    });

    test('a different error stops immediately', async () => {
        const context = fixture();
        context.run.mockImplementation(() => { throw new Error('no space'); });
        await expect(forApp('macos', 'dmg').make(context)).rejects.toThrow('no space');
        expect(context.run).toHaveBeenCalledOnce();
    });
});
