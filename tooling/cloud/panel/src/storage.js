// Storage may throw when the property is read, before the first getItem.
function storage(name) {
    try {
        return window[name];
    } catch {
        return null;
    }
}

export const local = () => storage('localStorage');
export const session = () => storage('sessionStorage');

const WORKSPACE = 'crossbind.cloud.workspace';
export const keptWorkspace = () => {
    try {
        return local().getItem(WORKSPACE);
    } catch {
        return null;
    }
};
export const keepWorkspace = (id) => {
    try {
        local().setItem(WORKSPACE, id);
    } catch {
        // A browser that refuses storage opens the first workspace next time.
    }
};
