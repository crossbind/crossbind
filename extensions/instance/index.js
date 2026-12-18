const asksForOne = (options) => {
    const unknown = Object.keys(options).filter((key) => key !== 'single');
    if (unknown.length > 0) throw new Error(`crossbind: instance() takes single; ${unknown.join(', ')} is none of it.`);
    const { single = true } = options;
    if (typeof single !== 'boolean') {
        throw new Error(`crossbind: instance's single ${JSON.stringify(single)} is no boolean: list instance() to keep a desktop app to one instance, or instance({ single: false }) to let each launch run.`);
    }
    return single;
};

// One instance of a desktop app: as the app has it where a link or a file starts it again, or as its crossbind.config.js
// lists it, instance() for one in any case and instance({ single: false }) for none.
export default function instance(options = {}) {
    return {
        name: 'instance',
        contract: 13,
        root: import.meta.dirname,
        ...(asksForOne(options) ? {
            gives: {
                'app:part': {
                    // The app's id names the instance.
                    options: ({ app }) => ({ id: app.id }),
                    macos: { sources: ['native/instance.cpp', 'native/posix.cpp'] },
                    linux: { sources: ['native/instance.cpp', 'native/posix.cpp'] },
                    windows: { sources: ['native/instance.cpp', 'native/windows.cpp'] },
                },
            },
        } : {}),
    };
}
