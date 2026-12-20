// In some browsers an endless loop in an app holds the whole page, and the page opened again would run it again before
// its person could mend it. A mark is kept from the moment an app is started until it answers, so one whose mark is
// still there is left alone until it is asked for.
const PREFIX = 'crossbind.cloud.runs.';

const attempt = (run, otherwise) => {
    try {
        return run();
    } catch {
        return otherwise;
    }
};

export const holds = (storage) => ({
    start: (project) => attempt(() => storage.setItem(PREFIX + project, '1')),
    end: (project) => attempt(() => storage.removeItem(PREFIX + project)),
    has: (project) => attempt(() => storage.getItem(PREFIX + project) !== null, false),
});
