// What a preview cannot run, which crossbind app preview finds before the tool starts, each stopping it by its name; and
// what belongs to the app's identity, which it names and runs.

// The extensions the crossbind app carries beside crossbind's own, which the protocol's number fixes.
export const CARRIED_EXTENSIONS = ['clipboard', 'preview'];
const WEB_EXTENSIONS = ['clipboard', 'preview', 'native-ui'];
const PLATFORMS = ['macos', 'ios', 'linux', 'windows', 'android'];
// What of an extension's app part is native code, or the app's own build, which the crossbind app has instead.
const NATIVE_PARTS = ['sources', 'java', 'libraries', 'frameworks', 'plist', 'entitlements', 'targets', 'manifest', 'packages'];

const isGiven = (value) => value !== undefined && value !== null && value !== false
    && (typeof value !== 'object' || Object.keys(value).length > 0);
const hasNativeParts = ({ gives: { 'app:part': app = {} } = {} }) => isGiven(app.sources)
    || PLATFORMS.some((platform) => NATIVE_PARTS.some((part) => isGiven(app[platform]?.[part])));

function extensionBlockers({ extensions = [] }, carried) {
    return extensions.filter((extension) => extension.by !== 'app' && hasNativeParts(extension) && !carried.includes(extension.name))
        .map(({ name }) => carried === WEB_EXTENSIONS
            ? `crossbind: --web cannot simulate the native extension ${name}. Run crossbind app dev.`
            : `crossbind: the extension ${name} has native code, which the crossbind app does not carry: crossbind app dev runs it.`);
}

function dependencyBlockers({ unavailable = [] }) {
    return unavailable.map(names => {
        return `crossbind: crossbind app preview runs the project's web build, and ${names.join(' and ')} ${names.length > 1 ? 'have' : 'has'} no WebAssembly build: install its wasm package, or run crossbind app dev.`;
    });
}

// Each blocker of the project, in the order a developer mends them; target is the web build's of its dev server.
export function previewBlockers(config, target, carried = CARRIED_EXTENSIONS) {
    if (!target) return ["crossbind: the preview needs a browser build of the project's page."];
    const blockers = [];
    if (target.runtime === 'mt') blockers.push("crossbind: a preview runs single-threaded WebAssembly. Use threading: 'st' or run crossbind app dev.");
    return [...blockers, ...extensionBlockers(config, carried), ...dependencyBlockers(config)];
}

export const webPreviewBlockers = native => previewBlockers(native, native.target, WEB_EXTENSIONS);

// What the crossbind app's identity stands in for in a preview: none of it stops one.
export function identityLine({ app = {} }) {
    const items = [
        isGiven(app.urlSchemes) && `app({ urlSchemes }) (links of ${app.urlSchemes.join(', ')} open nothing of this project)`,
        isGiven(app.links) && `app({ links }) (${app.links.join(', ')} open nothing of this project)`,
        isGiven(app.name) && 'app({ name })',
        isGiven(app.icon) && 'app({ icon })',
    ].filter(Boolean);
    return items.length > 0 ? `in a preview these are the crossbind app's: ${items.join(', ')}` : null;
}
