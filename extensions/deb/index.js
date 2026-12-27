import fs from 'node:fs';
import path from 'node:path';
import { iconPng } from 'crossbind/kit';

const DEBIAN_ARCH = { x64: 'amd64', arm64: 'arm64' };
// What a Linux app runs on: WebKitGTK 4.1 from its 2.40 release, and the GTK its window is.
const DEBIAN_DEPENDS = 'libwebkit2gtk-4.1-0 (>= 2.40), libgtk-3-0';

// A Debian package's name: the project's, in lower case, with a hyphen for each underscore and from its first letter
// or digit.
export function debianName(name) {
    const debian = name.toLowerCase().replaceAll('_', '-').replace(/^[^a-z0-9]+/, '');
    if (!/^[a-z0-9][a-z0-9+.-]+$/.test(debian)) {
        throw new Error(`crossbind: general.name ${JSON.stringify(name)} makes no Debian package name, which is two or more lowercase letters, digits, +, . and -, starting with a letter or digit. Change general.name in crossbind.config.js.`);
    }
    return debian;
}

// A Debian version sorts the pre-releases of a release before it, as semver does: 1.0.0-beta.1 is 1.0.0~beta.1.
export const debianVersion = (version) => version.replace('-', '~');

// package.json's author as Debian names a maintainer, by name and email address. A string's URL goes, from its first
// parenthesis to its last, found in one pass, as a regular expression would backtrack over many of them.
export function maintainer(author) {
    if (typeof author === 'string') {
        const open = author.indexOf('(');
        const close = author.lastIndexOf(')');
        return (open >= 0 && close > open ? author.slice(0, open) + author.slice(close + 1) : author).trim() || null;
    }
    if (!author?.name) return null;
    return author.email ? `${author.name} <${author.email}>` : author.name;
}

// The control file of a Linux app's package, which depends on WebKitGTK and GTK and the packages its extensions name.
// dpkg warns of a package without a maintainer in every command it runs afterwards, so without package.json's author the
// app's name stands for one.
export function debianControl({ name, version, arch, author, description, label, depends = [] }) {
    return [
        `Package: ${name}`,
        `Version: ${debianVersion(version)}`,
        `Architecture: ${DEBIAN_ARCH[arch]}`,
        `Maintainer: ${maintainer(author) ?? label}`,
        `Depends: ${[DEBIAN_DEPENDS, ...depends].join(', ')}`,
        `Description: ${(description || label).replace(/\s+/g, ' ').trim()}`,
        '',
    ].join('\n');
}

// The desktop entry a Linux menu shows an app by. GTK names the app's window after the command that started it, and
// GNOME on Wayland shows the icon of the entry whose file has that name.
// A link of one of its schemes opens it with the link as its argument, %u, and files of its MIME types with each one's
// path or file: URL, %U, which take the link as well. A menu shows it under its categories.
export function desktopEntry({ label, command, hasIcon, icon = command, urlSchemes = [], mimeTypes = [], categories = null }) {
    const handled = [...urlSchemes.map((scheme) => `x-scheme-handler/${scheme}`), ...new Set(mimeTypes)];
    const field = mimeTypes.length > 0 ? ' %U' : (urlSchemes.length > 0 ? ' %u' : '');
    return [
        '[Desktop Entry]', 'Type=Application', `Name=${label}`, `Exec=${command}${field}`, ...(hasIcon ? [`Icon=${icon}`] : []),
        ...(handled.length > 0 ? [`MimeType=${handled.map((type) => `${type};`).join('')}`] : []),
        ...(categories ? [`Categories=${categories};`] : []), 'Terminal=false', '',
    ].join('\n');
}

// The file types of a Linux app, each with its MIME types: its own, else one of the app's for its extensions.
export const linuxFileTypes = (name, fileTypes) => fileTypes.map((type) => ({
    ...type, mimeTypes: type.mimeTypes.length > 0 ? type.mimeTypes : [`application/x-${name}-${type.extensions[0]}`],
}));

// The shared MIME package of a Linux app's file types, which tells the system of their names' extensions, as Debian's
// shared-mime-info reads it from /usr/share/mime/packages once a package puts it there.
export function mimePackage(fileTypes) {
    const escaped = (text) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
    return [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<mime-info xmlns="http://www.freedesktop.org/standards/shared-mime-info">',
        ...fileTypes.flatMap(({ name, extensions, mimeTypes }) => mimeTypes.flatMap((mime) => [
            `  <mime-type type="${mime}">`,
            `    <comment>${escaped(name)}</comment>`,
            ...extensions.map((ending) => `    <glob pattern="*.${ending}"/>`),
            '  </mime-type>',
        ])),
        '</mime-info>', '',
    ].join('\n');
}

// crossbind's installer of a Linux app: a Debian package, which dpkg-deb builds in the linux image, with the app in
// /usr/lib/<name>, its command in /usr/bin, and the desktop entry and icon a menu shows it by. The package's name stops
// a build that could not make it before anything compiles.
export default function deb() {
    return {
        name: 'deb',
        contract: 13,
        root: import.meta.dirname,
        options: {},
        packager: {
            from: { linux: 'app' },
            makes: 'deb',
            check({ project }) {
                debianName(project.name);
            },
            make({ file: app, arch, name: fileName, project, product, work, run }) {
                const name = debianName(project.name);
                const label = product.name;
                const root = path.join(work, fileName);
                const dir = (relative) => {
                    fs.mkdirSync(`${root}/${relative}`, { recursive: true });
                    return `${root}/${relative}`;
                };
                fs.rmSync(root, { recursive: true, force: true });
                // What it packages is gone once the package is made, or could not be.
                try {
                    fs.cpSync(app, `${dir('usr/lib')}/${name}`, { recursive: true, verbatimSymlinks: true });
                    fs.symlinkSync(`../lib/${name}/${product.executable}`, `${dir('usr/bin')}/${name}`);
                    const hasIcon = Boolean(product.icon);
                    if (hasIcon) fs.writeFileSync(`${dir('usr/share/icons/hicolor/512x512/apps')}/${name}.png`, iconPng(product.icon, 512));
                    const fileTypes = linuxFileTypes(name, product.fileTypes ?? []);
                    fs.writeFileSync(`${dir('usr/share/applications')}/${name}.desktop`, desktopEntry({
                        label, command: name, hasIcon, urlSchemes: product.urlSchemes, mimeTypes: fileTypes.flatMap(({ mimeTypes }) => mimeTypes),
                        categories: product.category,
                    }));
                    if (fileTypes.length > 0) fs.writeFileSync(`${dir('usr/share/mime/packages')}/${name}.xml`, mimePackage(fileTypes));
                    const { author, description, version, depends } = product;
                    fs.writeFileSync(`${dir('DEBIAN')}/control`, debianControl({ name, version, arch, author, description, label, depends }));
                    run(['dpkg-deb', '--build', '--root-owner-group', root, `${work}/${fileName}.deb`]);
                } finally {
                    fs.rmSync(root, { recursive: true, force: true });
                }
                return [`${work}/${fileName}.deb`];
            },
        },
    };
}
