const ARCHITECTURES = Object.freeze({
    x64: { name: 'amd64', triplet: 'x86_64-linux-gnu' },
    arm64: { name: 'arm64', triplet: 'aarch64-linux-gnu' },
});
const GNOME = 'gnome-46-2404';
const RUNTIME = '$SNAP/gnome-platform';
const GPU = '$SNAP/gpu-2404';

// What every app gets, each connected without asking. GLib asks a portal for the proxy, which refuses a snap without
// network-status: native requests then fail with the network plug connected. network-bind lets native code wait for a
// sign-in's answer on this machine, and home reaches the user's downloads.
const PLUGS = Object.freeze([
    'desktop', 'desktop-legacy', 'gsettings', 'opengl', 'wayland', 'x11', 'network', 'network-status', 'network-bind', 'home', 'audio-playback',
]);

const content = (target, provider) => ({ interface: 'content', target, 'default-provider': provider });
const oneLine = (text) => text.replace(/\s+/g, ' ').trim();
const isSpdx = (license) => /^[\w.+() -]+$/.test(license) && !/^UNLICENSED$|^SEE LICENSE|LicenseRef-/.test(license);

export const summaryOf = ({ description, name }) => oneLine(description || name);

// A semver prerelease, with its build metadata left out, which may hold a hyphen too.
const isPrerelease = (version) => version.split('+')[0].includes('-');

// meta/snap.yaml, as JSON, which YAML holds: the app on the GNOME runtime snap, which brings WebKitGTK and GTK, and the
// graphics drivers' snap.
export function snapYaml({ name, arch, product, plugs }) {
    const { name: architecture, triplet } = ARCHITECTURES[arch];
    const { license, version } = product;
    const bind = (folder) => ({ bind: `${RUNTIME}${folder}` });
    return {
        name,
        title: product.name,
        version,
        summary: summaryOf(product),
        description: summaryOf(product),
        ...(license && isSpdx(license) && { license }),
        base: 'core24',
        architectures: [architecture],
        assumes: ['command-chain', 'snapd2.43'],
        confinement: 'strict',
        grade: isPrerelease(version) ? 'devel' : 'stable',
        environment: { SNAP_DESKTOP_RUNTIME: RUNTIME, GTK_USE_PORTAL: '1' },
        apps: {
            [name]: { command: `app/${product.executable}`, 'command-chain': ['launch'], plugs: [...new Set([...PLUGS, ...plugs])] },
        },
        hooks: { configure: { plugs: ['desktop'] } },
        plugs: {
            desktop: { 'mount-host-font-cache': false },
            [GNOME]: content(RUNTIME, GNOME),
            'gpu-2404': content(GPU, 'mesa-2404'),
            'gtk-3-themes': content('$SNAP/data-dir/themes', 'gtk-common-themes'),
            'icon-themes': content('$SNAP/data-dir/icons', 'gtk-common-themes'),
            'sound-themes': content('$SNAP/data-dir/sounds', 'gtk-common-themes'),
        },
        layout: {
            [`/usr/lib/${triplet}/webkit2gtk-4.1`]: bind(`/usr/lib/${triplet}/webkit2gtk-4.1`),
            [`/usr/lib/${triplet}/libproxy`]: bind(`/usr/lib/${triplet}/libproxy`),
            '/usr/share/xml/iso-codes': bind('/usr/share/xml/iso-codes'),
            '/usr/share/libdrm': { bind: `${GPU}/libdrm` },
            '/usr/share/drirc.d': { symlink: `${GPU}/drirc.d` },
            '/usr/share/X11/XErrorDB': { symlink: `${GPU}/X11/XErrorDB` },
        },
    };
}
