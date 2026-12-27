import fs from 'node:fs';
import { iconPng } from 'crossbind/kit';
import { desktopEntry } from '@crossbind/extension-deb';
import { snapYaml, summaryOf } from './src/yaml.js';

export { snapYaml };

const LONGEST = Object.freeze({ name: 40, title: 40, summary: 128, version: 32 });
// The Debian packages of extensions' libraries that the GNOME runtime snap has.
const IN_RUNTIME = new Set(['libcairo2', 'libgdk-pixbuf-2.0-0', 'libgtk-3-0', 'libsecret-1-0', 'libwebkit2gtk-4.1-0', 'libzstd1']);
// As the Snap Store packs a snap again to compare the two, in the order its own command has.
const PACKING = Object.freeze(['-noappend', '-comp', 'xz', '-no-fragments', '-no-progress', '-all-root', '-no-xattrs']);

export const snapIcon = (icon, size = 512) => iconPng(icon, size);

// A snap's name: the project's, in lower case, with a hyphen for each run of hyphens, underscores and dots.
export function snapName(name) {
    const snap = name.toLowerCase().replace(/[-_.]+/g, '-').replace(/^-|-$/g, '');
    if (!/^(?=.*[a-z])[a-z0-9]+(-[a-z0-9]+)*$/.test(snap) || snap.length < 2 || snap.length > LONGEST.name) {
        throw new Error(`crossbind: the name ${JSON.stringify(name)} makes no snap name, which is 2 to ${LONGEST.name} lowercase letters, digits and single hyphens, with a letter among them. Change name in crossbind.config.js.`);
    }
    return snap;
}

function plugsGiven(options) {
    const unknown = Object.keys(options).find((key) => key !== 'plugs');
    if (unknown) throw new Error(`crossbind: snap() takes no ${unknown}: it takes plugs alone.`);
    const { plugs = [] } = options;
    if (!Array.isArray(plugs)) throw new Error("crossbind: snap({ plugs }) is a list of snapd's interfaces, as ['camera'].");
    const wrong = plugs.find((plug) => typeof plug !== 'string' || !/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(plug));
    if (wrong !== undefined) throw new Error(`crossbind: snap({ plugs }) names ${JSON.stringify(wrong)}, which is no snapd interface, as 'camera' is.`);
    return plugs;
}

// What snapd or the Snap Store would refuse of the finished snap, before anything compiles.
function check({ project, product, warn }) {
    snapName(project.name);
    const texts = [
        [product.name, LONGEST.title, "the app's name"],
        [product.version, LONGEST.version, "package.json's version"],
        [summaryOf(product), LONGEST.summary, "package.json's description"],
    ];
    for (const [text, longest, what] of texts) {
        if (text.length > longest) throw new Error(`crossbind: a snap takes ${longest} characters of ${what} at most, and it has ${text.length}: shorten it.`);
    }
    const missing = (product.depends ?? []).filter((depend) => !IN_RUNTIME.has(depend.split(' ')[0]));
    if (missing.length > 0) {
        warn(`crossbind: the snap brings no ${missing.join(', ')}, which the app's extensions need: check that the app starts from it.`);
    }
}

function writeSnap(root, { file, arch, project, product }, plugs) {
    const name = snapName(project.name);
    const hasIcon = Boolean(product.icon);
    for (const folder of ['meta/gui', 'meta/hooks', 'gnome-platform', 'gpu-2404', 'data-dir/themes', 'data-dir/icons', 'data-dir/sounds']) {
        fs.mkdirSync(`${root}/${folder}`, { recursive: true });
    }
    fs.cpSync(file, `${root}/app`, { recursive: true, verbatimSymlinks: true });
    fs.writeFileSync(`${root}/meta/snap.yaml`, `${JSON.stringify(snapYaml({ name, arch, product, plugs }), null, 2)}\n`);
    if (hasIcon) fs.writeFileSync(`${root}/meta/gui/icon.png`, snapIcon(product.icon));
    fs.writeFileSync(`${root}/meta/gui/${name}.desktop`, desktopEntry({
        label: product.name, command: name, hasIcon, icon: '${SNAP}/meta/gui/icon.png', urlSchemes: product.urlSchemes, categories: product.category,
        // snapd registers no file type of the app's own, so the entry names those the system knows.
        mimeTypes: (product.fileTypes ?? []).flatMap(({ mimeTypes }) => mimeTypes),
    }));
    for (const [script, target] of [['launch.sh', 'launch'], ['configure.sh', 'meta/hooks/configure']]) {
        fs.copyFileSync(`${import.meta.dirname}/src/${script}`, `${root}/${target}`);
        fs.chmodSync(`${root}/${target}`, 0o755);
    }
}

// The packager of a Linux app as a snap, which mksquashfs packs in the linux image.
export default function snap(options = {}) {
    const plugs = plugsGiven(options);
    return {
        name: 'snap',
        contract: 13,
        root: import.meta.dirname,
        options: {},
        packager: {
            from: { linux: 'app' },
            makes: 'snap',
            check,
            make(context) {
                const root = `${context.work}/${context.name}`;
                fs.rmSync(root, { recursive: true, force: true });
                try {
                    writeSnap(root, context, plugs);
                    context.run(['mksquashfs', root, `${root}.snap`, ...PACKING]);
                } finally {
                    fs.rmSync(root, { recursive: true, force: true });
                }
                return [`${root}.snap`];
            },
        },
    };
}
