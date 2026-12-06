// The instance, as the host has it, or as an app's crossbind.config.js lists it to keep a desktop app to one instance,
// or to let each launch run: extensions: [instance({ single: true })].
export default function instance(options = {}) {
    return {
        name: 'instance',
        contract: 11,
        root: import.meta.dirname,
        fromApp(api) {
            if (!['macos', 'linux', 'windows'].includes(api.platform)) return null;
            const unknown = Object.keys(options).filter((key) => key !== 'single');
            if (unknown.length > 0) throw new Error(`crossbind: instance() takes single; ${unknown.join(', ')} is none of it.`);
            // Windows and Linux start the app again for a link or a file; macOS hands them to the app that runs.
            const startsAgain = api.platform !== 'macos' && (api.app.urlSchemes.length > 0 || api.app.fileTypes.length > 0);
            const singleInstance = options.single ?? startsAgain;
            if (typeof singleInstance !== 'boolean') {
                throw new Error(`crossbind: instance's single ${JSON.stringify(singleInstance)} is no boolean: list instance({ single: true }) to keep a desktop app to one instance, or instance({ single: false }) to let each launch run.`);
            }
            // The app's id names the instance.
            return singleInstance ? { id: api.app.id } : null;
        },
        app: {
            sources: ['native/instance.cpp'],
            macos: { sources: ['native/posix.cpp'] },
            linux: { sources: ['native/posix.cpp'] },
            windows: { sources: ['native/windows.cpp'] },
        },
    };
}
