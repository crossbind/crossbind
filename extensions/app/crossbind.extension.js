// The app host, which makes a project an app on macOS, Linux, Windows, iOS and Android: its page runs in the system's
// webview and its bindings natively in Hermes. Its options are the app's settings, as app({ id }) gives its bundle id.
// crossbind asks it for crossbind app's commands, an app's build and page, and the preview. Its role's modules take
// crossbind's own, so they load once crossbind's state has, not with the config.
export default function app(options) {
    if (options !== undefined && (options === null || typeof options !== 'object' || Array.isArray(options))) {
        throw new Error("crossbind: app() takes an object of the app's settings, as app({ id: 'com.example.demo' }) does.");
    }
    return {
        name: 'app',
        contract: 12,
        root: import.meta.dirname,
        host: async () => (await import('./src/host.js')).default,
        doctor: async () => (await import('./src/actions/appDoctor.js')).default(),
        ...(options === undefined ? {} : { options }),
    };
}
